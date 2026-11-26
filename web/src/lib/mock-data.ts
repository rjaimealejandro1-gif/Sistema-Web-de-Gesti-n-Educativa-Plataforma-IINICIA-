import { Course, UserProfile, Enrollment, AspiranteApplication } from '@/types';

// Cursos iniciales basados exclusivamente en los datos reales del servidor Moodle LMS
export const INITIAL_COURSES: Course[] = [
  {
    id: 'moodle-c2',
    code: 'WEB-101',
    title: 'Desarrollo Web Full Stack',
    description: 'Curso oficial de Desarrollo Web Full Stack con Node.js, React, Express y Moodle REST API.',
    category: 'Capacitación Empresarial',
    level: 'Intermedio',
    instructor_name: 'Dr. Roberto Mendoza',
    instructor_id: 'u-prof-1',
    image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60',
    duration_hours: 120,
    start_date: '2026-11-01',
    end_date: '2027-02-15',
    capacity: 50,
    moodle_course_id: 2,
    status: 'activo',
    price: 0,
    is_featured: true,
  }
];

export const DEMO_USERS: Record<string, UserProfile> = {
  carlos: {
    id: '3',
    email: 'carlos@test.com',
    full_name: 'Carlos Prueba',
    role: 'estudiante',
    phone: '+52 55 1234 5678',
    document_type: 'CURP',
    document_id: 'CARP990520HDFRR08',
    created_at: '2026-10-01T10:00:00Z'
  },
  admin: {
    id: '2',
    email: 'admin@iinicia.org',
    full_name: 'Administrador Moodle',
    role: 'administrador',
    phone: '+52 55 9999 8888',
    document_type: 'RFC',
    document_id: 'ADM850312XX1',
    created_at: '2026-01-10T10:00:00Z'
  },
  coordinador: {
    id: 'u-coord',
    email: 'coordinacion@iinicia.org',
    full_name: 'Mtr. Carlos Gutiérrez (Coordinación)',
    role: 'coordinador',
    phone: '+52 55 8765 4321',
    created_at: '2026-02-15T11:30:00Z'
  },
  profesor: {
    id: 'u-prof-1',
    email: 'profesor@iinicia.org',
    full_name: 'Dr. Roberto Mendoza (Docente)',
    role: 'profesor',
    phone: '+52 55 4433 2211',
    created_at: '2026-03-01T09:15:00Z'
  },
  aspirante: {
    id: 'u-aspirante',
    email: 'aspirante@gmail.com',
    full_name: 'Juan Pablo Martínez (Aspirante)',
    role: 'aspirante',
    phone: '+52 55 1122 3344',
    created_at: '2026-10-01T16:45:00Z'
  }
};

export const INITIAL_ENROLLMENTS: Enrollment[] = [
  {
    id: 'enr-1',
    user_id: '3',
    course_id: 'moodle-c2',
    course: INITIAL_COURSES[0],
    status: 'inscrito',
    grade: 95,
    progress_percentage: 45,
    enrolled_at: '2026-10-05T10:00:00Z',
    moodle_synced: true,
  }
];

export const INITIAL_APPLICATIONS: AspiranteApplication[] = [
  {
    id: 'app-1',
    user_id: 'u-aspirante',
    program_name: 'Desarrollo Web Full Stack (ID: 2)',
    status: 'en_revision',
    documents: {
      id_card: true,
      diploma: true,
      photo: false,
    },
    notes: 'Documentación oficial recibida. En espera de validación para matrícula Moodle.',
    created_at: '2026-10-02T15:30:00Z'
  }
];
