'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from './supabase';
import { UserProfile, UserRole, Course, Enrollment, AspiranteApplication } from '@/types';
import { INITIAL_COURSES, INITIAL_ENROLLMENTS, INITIAL_APPLICATIONS } from './mock-data';
import {
  getCursos,
  loginMoodleUser,
  enrollMoodleCourse,
  unenrollMoodleCourse,
  getMoodleUserCourses,
  registerMoodleUser,
  createMoodleCourseApi,
  setApiAuthToken,
  getMyAdmissionApplicationApi,
  AdmissionRecordDTO,
} from './api';
import { assignUniqueCourseImages, getSingleCourseImage } from './course-images';

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  loading: boolean;
  courses: Course[];
  enrollments: Enrollment[];
  applications: AspiranteApplication[];
  myAdmission: AdmissionRecordDTO | null;
  loginWithEmail: (emailOrUsername: string, password?: string) => Promise<boolean>;
  setAuthenticatedSession: (userProfile: UserProfile, jwtToken: string) => Promise<void>;
  refreshMyAdmissionStatus: () => Promise<void>;
  registerUser: (fullName: string, email: string, role: UserRole, phone?: string) => Promise<boolean>;
  logout: () => Promise<void>;
  switchDemoRole: (newRole: UserRole) => void;
  enrollInCourse: (courseId: string) => Promise<{ success: boolean; message: string }>;
  unenrollFromCourse: (courseId: string) => Promise<{ success: boolean; message: string }>;
  updateApplicationStatus: (appId: string, status: AspiranteApplication['status'], notes?: string) => void;
  addCourse: (course: Omit<Course, 'id'>) => Promise<void>;
  getMoodleLaunchUrl: (courseId?: number) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function persistServerSession(userProfile: UserProfile, token: string | null) {
  setApiAuthToken(token);
  await fetch('/api/auth/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user: userProfile, token }),
  });
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState<UserProfile | null>(null);
  const [role, setRole] = useState<UserRole>('aspirante');
  const [loading, setLoading] = useState<boolean>(true);
  const [courses, setCourses] = useState<Course[]>(() => assignUniqueCourseImages(INITIAL_COURSES));
  const [enrollments, setEnrollments] = useState<Enrollment[]>(INITIAL_ENROLLMENTS);
  const [applications, setApplications] = useState<AspiranteApplication[]>(INITIAL_APPLICATIONS);
  const [myAdmission, setMyAdmission] = useState<AdmissionRecordDTO | null>(null);

  const loadUserEnrollments = useCallback(async (userId: string) => {
    try {
      const userMoodleCourses = await getMoodleUserCourses(userId);
      if (userMoodleCourses && Array.isArray(userMoodleCourses) && userMoodleCourses.length > 0) {
        const mappedWithImages = assignUniqueCourseImages(
          userMoodleCourses.map((mc: any) => ({
            id: `moodle-c${mc.id}`,
            code: mc.shortname || `IIN-${mc.id}`,
            title: mc.fullname,
            description: mc.summary
              ? mc.summary.replace(/<[^>]*>?/gm, '')
              : 'Curso oficial en Moodle LMS 4.5',
            category: mc.shortname?.includes('DIA')
              ? 'Diplomado'
              : mc.shortname?.includes('CPC')
                ? 'Certificación'
                : 'Licenciatura',
            level: 'Intermedio' as const,
            instructor_name: 'Docente Titular IINICIA',
            duration_hours: 120,
            start_date: '2026-11-01',
            end_date: '2027-02-15',
            capacity: 50,
            moodle_course_id: mc.id,
            status: 'activo' as const,
            price: 0,
          }))
        );

        const userEnrs: Enrollment[] = mappedWithImages.map((courseObj) => ({
          id: `enr-moodle-${courseObj.moodle_course_id}`,
          user_id: String(userId),
          course_id: courseObj.id,
          course: courseObj,
          status: 'inscrito',
          progress_percentage: 45,
          enrolled_at: new Date().toISOString(),
          moodle_synced: true,
        }));

        setEnrollments(userEnrs);
      }
    } catch (e) {
      console.warn('Moodle user courses check:', e);
    }
  }, []);

  const refreshMyAdmissionStatus = useCallback(async () => {
    try {
      const data = await getMyAdmissionApplicationApi();
      if (data?.application) {
        setMyAdmission(data.application);
      }
      // Si el administrador ya aprobó al aspirante, actualizar su rol a estudiante y emitir cookie nueva
      if (data?.upgraded_user && data?.token) {
        const upgraded: UserProfile = {
          id: String(data.upgraded_user.id),
          email: data.upgraded_user.email,
          full_name: data.upgraded_user.full_name,
          role: 'estudiante',
          phone: data.upgraded_user.phone,
          created_at: new Date().toISOString(),
        };
        setUser(upgraded);
        setRole('estudiante');
        await persistServerSession(upgraded, data.token);
      }
    } catch (e) {
      console.warn('Admission status check:', e);
    }
  }, []);

  // 1. Restaurar sesión de forma segura desde Cookie HttpOnly (NO localStorage)
  useEffect(() => {
    async function initAuth() {
      try {
        // Limpiar cualquier sesión heredada insegura de localStorage
        if (typeof window !== 'undefined') {
          localStorage.removeItem('iinicia_user_session');
        }

        const res = await fetch('/api/auth/session', { cache: 'no-store' });
        const data = await res.json();

        if (data?.authenticated && data?.user) {
          const restoredUser = data.user as UserProfile;
          setApiAuthToken(data.token || null);
          setUser(restoredUser);
          setRole(restoredUser.role);

          if (restoredUser.role === 'aspirante') {
            await refreshMyAdmissionStatus();
          } else {
            await loadUserEnrollments(restoredUser.id);
          }
        }
      } catch (e) {
        console.warn('Session restore check:', e);
      } finally {
        setLoading(false);
      }
    }

    initAuth();
  }, [loadUserEnrollments, refreshMyAdmissionStatus]);

  // 2. Cargar catálogo de cursos desde Backend/Moodle con imágenes 100% únicas
  useEffect(() => {
    async function loadMoodleData() {
      try {
        const moodleCursos = await getCursos();
        if (moodleCursos && Array.isArray(moodleCursos) && moodleCursos.length > 0) {
          const rawMapped: Course[] = moodleCursos.map((mc: any) => ({
            id: `moodle-c${mc.id}`,
            code: mc.shortname || `IIN-${mc.id}`,
            title: mc.fullname,
            description: mc.summary
              ? mc.summary.replace(/<[^>]*>?/gm, '')
              : 'Programa oficial alojado en la plataforma de aprendizaje IINICIA.',
            category: mc.shortname?.includes('DIA') || mc.shortname?.includes('DIP')
              ? 'Diplomado'
              : mc.shortname?.includes('CPC')
                ? 'Certificación'
                : 'Licenciatura',
            level: mc.shortname?.includes('CPC') ? 'Avanzado' : 'Intermedio',
            instructor_name:
              mc.id === 2
                ? 'Dr. Roberto Mendoza'
                : mc.id === 3
                  ? 'Dra. Elena Vázquez'
                  : 'Mtro. Alejandro Ruiz',
            image_url: '',
            duration_hours: mc.id === 2 ? 160 : 120,
            start_date: '2026-11-01',
            end_date: '2027-02-15',
            capacity: 50,
            moodle_course_id: mc.id,
            status: 'activo',
            price: mc.id === 2 ? 0 : 350,
            is_featured: true,
          }));

          setCourses(assignUniqueCourseImages(rawMapped));
        }
      } catch (e) {
        console.warn('Could not fetch Moodle courses at startup:', e);
      }
    }

    loadMoodleData();
  }, []);

  // 3. Guardia cliente complementaria al Middleware de Next.js
  useEffect(() => {
    if (!loading && !user && pathname.startsWith('/dashboard')) {
      router.replace('/auth/login');
    }
  }, [user, loading, pathname, router]);

  const setAuthenticatedSession = async (userProfile: UserProfile, jwtToken: string) => {
    setUser(userProfile);
    setRole(userProfile.role);
    await persistServerSession(userProfile, jwtToken);
    if (userProfile.role === 'aspirante') {
      await refreshMyAdmissionStatus();
    } else {
      await loadUserEnrollments(userProfile.id);
    }
  };

  const loginWithEmail = async (emailOrUsername: string, password?: string): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await loginMoodleUser(emailOrUsername, password || '');
      if (res && res.user && res.token) {
        const uProfile: UserProfile = {
          id: String(res.user.id),
          email: res.user.email || `${emailOrUsername}@iinicia.org`,
          full_name: res.user.full_name || emailOrUsername,
          role: (res.user.role as UserRole) || 'estudiante',
          avatar_url: res.user.avatar_url,
          phone: res.user.phone,
          created_at: new Date().toISOString(),
        };

        await setAuthenticatedSession(uProfile, res.token);
        setLoading(false);
        return true;
      }
      setLoading(false);
      return false;
    } catch (e) {
      console.warn('Login failed:', e);
      setLoading(false);
      return false;
    }
  };

  const registerUser = async (fullName: string, email: string, _newRole: UserRole, phone?: string): Promise<boolean> => {
    setLoading(true);
    try {
      await registerMoodleUser({
        full_name: fullName,
        email,
        role: 'aspirante',
        password: 'Alumno123!',
      });
    } catch {
      // Manejado ahora por el flujo oficial de admisión con PDF
    }
    const newUser: UserProfile = {
      id: `u-${Date.now()}`,
      email,
      full_name: fullName,
      role: 'aspirante',
      phone,
      created_at: new Date().toISOString(),
    };
    setUser(newUser);
    setRole('aspirante');
    setLoading(false);
    return true;
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error(e);
    }
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
    } catch (e) {
      console.error(e);
    }
    setApiAuthToken(null);
    setUser(null);
    setRole('aspirante');
    setMyAdmission(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('iinicia_user_session');
      sessionStorage.clear();
    }
    router.replace('/auth/login');
  };

  // Deshabilitado por seguridad (evita escalamiento de privilegios en el cliente)
  const switchDemoRole = (_newRole: UserRole) => {
    console.warn('El cambio directo de rol en cliente está deshabilitado por política de seguridad RBAC.');
  };

  const enrollInCourse = async (courseId: string): Promise<{ success: boolean; message: string }> => {
    if (!user) {
      return { success: false, message: 'Debes iniciar sesión para inscribirte en un curso.' };
    }

    if (user.role === 'aspirante') {
      return {
        success: false,
        message: 'Tu documento PDF aún está en revisión por el Administrador. Cuando seas aprobado podrás elegir tus cursos.',
      };
    }

    const course = courses.find((c) => c.id === courseId);
    if (!course) return { success: false, message: 'Curso no encontrado.' };

    const existing = enrollments.find((e) => e.course_id === courseId && e.user_id === user.id);
    if (existing) {
      return { success: false, message: `Ya estás inscrito en este programa.` };
    }

    if (course.moodle_course_id) {
      try {
        await enrollMoodleCourse(user.id, course.moodle_course_id);
      } catch (err: any) {
        return { success: false, message: err.message || 'Error al matricular en Moodle.' };
      }
    }

    const newEnr: Enrollment = {
      id: `enr-${Date.now()}`,
      user_id: user.id,
      course_id: courseId,
      course,
      status: 'inscrito',
      progress_percentage: 0,
      enrolled_at: new Date().toISOString(),
      moodle_synced: true,
    };

    setEnrollments((prev) => [newEnr, ...prev]);

    return {
      success: true,
      message: 'Inscripción completada y sincronizada con Moodle 4.5. Ya puedes ingresar al Aula Virtual.',
    };
  };

  const unenrollFromCourse = async (courseId: string): Promise<{ success: boolean; message: string }> => {
    if (!user) return { success: false, message: 'Debes iniciar sesión.' };
    const course = courses.find((c) => c.id === courseId);
    if (course?.moodle_course_id) {
      try {
        await unenrollMoodleCourse(user.id, course.moodle_course_id);
      } catch (err: any) {
        return { success: false, message: err.message || 'Error al dar de baja en Moodle.' };
      }
    }
    setEnrollments((prev) => prev.filter((e) => e.course_id !== courseId));
    return { success: true, message: 'Te has dado de baja del curso correctamente.' };
  };

  const updateApplicationStatus = (appId: string, status: AspiranteApplication['status'], notes?: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status, notes: notes || a.notes } : a))
    );
  };

  const addCourse = async (courseData: Omit<Course, 'id'>) => {
    let moodleId = courseData.moodle_course_id || Date.now();
    try {
      const res = await createMoodleCourseApi({
        title: courseData.title,
        code: courseData.code,
        description: courseData.description,
      });
      if (res && res.id) {
        moodleId = res.id;
      }
    } catch (err) {
      console.warn('Create course Moodle API check:', err);
    }

    const newCourse: Course = {
      ...courseData,
      id: `moodle-c${moodleId}`,
      moodle_course_id: moodleId,
      image_url: getSingleCourseImage(`${courseData.title} ${courseData.code}`, courses.length + 1),
    };
    setCourses((prev) => assignUniqueCourseImages([newCourse, ...prev]));
  };

  const getMoodleLaunchUrl = (moodleCourseId?: number) => {
    if (moodleCourseId) {
      return `/api/moodle/launch?courseId=${moodleCourseId}`;
    }
    return `/api/moodle/launch`;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        courses,
        enrollments,
        applications,
        myAdmission,
        loginWithEmail,
        setAuthenticatedSession,
        refreshMyAdmissionStatus,
        registerUser,
        logout,
        switchDemoRole,
        enrollInCourse,
        unenrollFromCourse,
        updateApplicationStatus,
        addCourse,
        getMoodleLaunchUrl,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
