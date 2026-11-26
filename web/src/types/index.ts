export type UserRole =
  | 'administrador'
  | 'coordinador'
  | 'profesor'
  | 'estudiante'
  | 'aspirante';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  username?: string;
  avatar_url?: string;
  phone?: string;
  document_type?: string;
  document_id?: string;
  institution_branch?: string;
  created_at: string;
  updated_at?: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  description: string;
  category: string; // e.g. 'Diplomado', 'Maestría', 'Curso Corto', 'Capacitación Empresarial'
  level: string; // 'Básico', 'Intermedio', 'Avanzado', 'Especializado'
  instructor_name: string;
  instructor_id?: string;
  image_url: string;
  duration_hours: number;
  start_date: string;
  end_date: string;
  capacity: number;
  moodle_course_id?: number;
  status: 'activo' | 'borrador' | 'finalizado';
  price: number;
  is_featured?: boolean;
}

export type EnrollmentStatus =
  | 'aspirante'
  | 'preinscrito'
  | 'inscrito'
  | 'completado'
  | 'cancelado';

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  course?: Course;
  status: EnrollmentStatus;
  grade?: number;
  progress_percentage?: number;
  enrolled_at: string;
  moodle_synced?: boolean;
}

export interface AspiranteApplication {
  id: string;
  user_id: string;
  program_name: string;
  status: 'pendiente' | 'documentos_recibidos' | 'en_revision' | 'admitido' | 'rechazado';
  documents: {
    id_card?: boolean;
    diploma?: boolean;
    photo?: boolean;
  };
  notes?: string;
  created_at: string;
}

export interface MoodleSession {
  moodleUrl: string;
  token?: string;
  courseUrl?: string;
}
