const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

let activeJwtToken: string | null = null;

export function setApiAuthToken(token: string | null) {
  activeJwtToken = token;
}

export function getApiAuthToken(): string | null {
  return activeJwtToken;
}

function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...extra,
  };
  if (activeJwtToken) {
    headers["Authorization"] = `Bearer ${activeJwtToken}`;
  }
  return headers;
}

export interface MoodleCourseDTO {
  id: number;
  fullname: string;
  displayname?: string;
  shortname: string;
  summary: string;
  startdate?: number;
  enddate?: number;
  visible?: number;
}

export interface AdmissionRecordDTO {
  id: string;
  username: string;
  full_name: string;
  email: string;
  phone: string;
  document_type: "promedio_universidad" | "credencial_vigente";
  program_name: string;
  pdf_filename: string;
  pdf_size_kb: number;
  provider: string;
  status: "pendiente" | "aprobado" | "rechazado";
  admin_notes: string;
  moodle_user_id: number | null;
  created_at: string;
  reviewed_at: string | null;
}

export interface AcademicSummaryDTO {
  source: string;
  readonly_notice: string;
  promedio_general: number;
  total_cursos: number;
  total_tareas_pendientes: number;
  total_tareas_entregadas: number;
  calificaciones: Array<{
    id: string;
    course_id: number;
    course_name: string;
    course_code: string;
    item_name: string;
    grade: number | null;
    grade_max: number;
    percentage: number | null;
    feedback: string;
    status: "calificada" | "pendiente";
    moodle_url: string;
  }>;
  tareas: Array<{
    id: string;
    cmid: number;
    course_id: number;
    course_name: string;
    course_code: string;
    name: string;
    intro: string;
    duedate: number;
    status: "pendiente" | "entregada" | "vencida" | "calificada";
    moodle_url: string;
  }>;
}

export const getCursos = async (): Promise<MoodleCourseDTO[]> => {
  try {
    const res = await fetch(`${API_URL}/api/cursos`, { cache: "no-store" });
    if (!res.ok) throw new Error("Error al obtener cursos desde Moodle API");
    return await res.json();
  } catch (error) {
    console.warn("Error conectando con backend intermediario Moodle (3001):", error);
    return [
      {
        id: 2,
        fullname: "Licenciatura en Tecnologías de Información y Desarrollo de Software",
        displayname: "Licenciatura en Tecnologías de Información y Desarrollo de Software",
        shortname: "LTI-101",
        summary: "Formación profesional en arquitectura de software, desarrollo web moderno y gestión de sistemas.",
      },
      {
        id: 3,
        fullname: "Diplomado Ejecutivo en Inteligencia Artificial y Machine Learning",
        displayname: "Diplomado Ejecutivo en Inteligencia Artificial y Machine Learning",
        shortname: "DIA-201",
        summary: "Modelos predictivos, redes neuronales y ciencia de datos aplicada.",
      },
      {
        id: 4,
        fullname: "Certificación Profesional en Ciberseguridad y Auditoría Cloud",
        displayname: "Certificación Profesional en Ciberseguridad y Auditoría Cloud",
        shortname: "CPC-301",
        summary: "Seguridad ofensiva y defensiva, normativas ISO 27001 y arquitecturas cloud.",
      },
    ];
  }
};

export const loginMoodleUser = async (username: string, password?: string) => {
  const res = await fetch(`${API_URL}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Error al autenticar con Moodle");
  }
  return data;
};

export const syncSupabaseUserApi = async (payload: {
  email: string;
  full_name?: string;
  provider?: string;
  supabase_id?: string;
  access_token?: string;
}) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (payload.access_token) {
    headers["Authorization"] = `Bearer ${payload.access_token}`;
  }
  const res = await fetch(`${API_URL}/api/auth/supabase-sync`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al sincronizar sesión segura");
  return data;
};

export const submitAdmissionApplicationApi = async (payload: {
  full_name: string;
  email: string;
  phone?: string;
  password?: string;
  document_type: "promedio_universidad" | "credencial_vigente";
  program_name?: string;
  pdf_base64: string;
  pdf_filename: string;
  provider?: string;
}) => {
  const res = await fetch(`${API_URL}/api/admisiones/solicitudes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al enviar solicitud de admisión");
  return data;
};

export const getMyAdmissionApplicationApi = async () => {
  const res = await fetch(`${API_URL}/api/admisiones/mi-solicitud`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) return { application: null };
  return await res.json();
};

export const getAdminAdmissionsApi = async (): Promise<AdmissionRecordDTO[]> => {
  const res = await fetch(`${API_URL}/api/admisiones/solicitudes`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) return [];
  return await res.json();
};

export const approveAdmissionApi = async (id: string, notes?: string) => {
  const res = await fetch(`${API_URL}/api/admisiones/solicitudes/${id}/aprobar`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ notes }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al aprobar candidato");
  return data;
};

export const rejectAdmissionApi = async (id: string, notes?: string) => {
  const res = await fetch(`${API_URL}/api/admisiones/solicitudes/${id}/rechazar`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ notes }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al rechazar candidato");
  return data;
};

export const fetchAdmissionPdfBlobUrl = async (id: string): Promise<string> => {
  const res = await fetch(`${API_URL}/api/admisiones/solicitudes/${id}/pdf`, {
    headers: activeJwtToken ? { Authorization: `Bearer ${activeJwtToken}` } : {},
  });
  if (!res.ok) throw new Error("No se pudo abrir el documento PDF");
  const blob = await res.blob();
  return URL.createObjectURL(blob);
};

export const registerMoodleUser = async (userData: any) => {
  const res = await fetch(`${API_URL}/api/usuarios`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error("Error al vincular usuario en Moodle");
  return await res.json();
};

export const createMoodleCourseApi = async (courseData: any) => {
  const res = await fetch(`${API_URL}/api/cursos`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(courseData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al crear curso en Moodle");
  return data;
};

export const getMoodleUserCourses = async (userId: number | string) => {
  const res = await fetch(`${API_URL}/api/usuarios/${userId}/cursos`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Error al obtener cursos del usuario");
  return await res.json();
};

export const enrollMoodleCourse = async (userId: number | string, courseId: number | string) => {
  const res = await fetch(`${API_URL}/api/matricular`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ userId, courseId, roleId: 5 }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al matricular en Moodle");
  return data;
};

export const unenrollMoodleCourse = async (userId: number | string, courseId: number | string) => {
  const res = await fetch(`${API_URL}/api/desmatricular`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ userId, courseId }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al dar de baja en Moodle");
  return data;
};

export const getAcademicSummaryApi = async (userId: number | string): Promise<AcademicSummaryDTO | null> => {
  try {
    const res = await fetch(`${API_URL}/api/academico/resumen/${userId}`, {
      headers: authHeaders(),
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
};
