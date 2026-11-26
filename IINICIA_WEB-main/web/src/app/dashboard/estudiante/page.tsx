'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { RoleBadge } from '@/components/RoleBadge';
import { getAcademicSummaryApi, AcademicSummaryDTO } from '@/lib/api';
import {
  GraduationCap,
  BookOpen,
  ExternalLink,
  Award,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ClipboardList,
  Info,
  PlusCircle,
  Loader2,
  Trash2,
  KeyRound,
  ShieldCheck,
  Check,
  Copy,
} from 'lucide-react';

function formatUnixDate(unixSeconds: number): string {
  if (!unixSeconds) return 'Sin fecha límite';
  try {
    return new Date(unixSeconds * 1000).toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Fecha por definir';
  }
}

export default function StudentDashboardPage() {
  const { user, courses, enrollments, enrollInCourse, unenrollFromCourse, getMoodleLaunchUrl } = useAuth();
  const [summary, setSummary] = useState<AcademicSummaryDTO | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [enrollMsg, setEnrollMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [enrollingId, setEnrollingId] = useState<string | null>(null);
  const [copiedPassword, setCopiedPassword] = useState(false);

  useEffect(() => {
    async function loadSummary() {
      if (!user?.id) return;
      setLoadingSummary(true);
      const data = await getAcademicSummaryApi(user.id);
      setSummary(data);
      setLoadingSummary(false);
    }
    loadSummary();
  }, [user?.id, enrollments.length]);

  const enrolledIds = new Set(enrollments.map((e) => e.course_id));
  const availableCourses = courses.filter((c) => !enrolledIds.has(c.id));

  const handleEnroll = async (courseId: string) => {
    setEnrollingId(courseId);
    setEnrollMsg(null);
    const res = await enrollInCourse(courseId);
    setEnrollMsg({ type: res.success ? 'ok' : 'err', text: res.message });
    setEnrollingId(null);
  };

  const handleUnenroll = async (courseId: string) => {
    setEnrollingId(courseId);
    setEnrollMsg(null);
    const res = await unenrollFromCourse(courseId);
    setEnrollMsg({ type: res.success ? 'ok' : 'err', text: res.message });
    setEnrollingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Encabezado Ejecutivo */}
      <div className="bg-[#070F26] text-white border border-slate-800 p-8 rounded-3xl shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-cyan-300 border border-blue-500/30 shrink-0 flex items-center justify-center font-black text-xl font-display">
              {user?.full_name
                ? user.full_name
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')
                : 'ES'}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <RoleBadge role="estudiante" />
                <span className="text-xs text-cyan-300 font-mono font-bold">
                  Matrícula: #{user?.id}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-display">
                Resumen Académico del Estudiante
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
                Bienvenido(a), <strong className="text-white">{user?.full_name}</strong>. Consulta aquí tus calificaciones, tareas pendientes y avance general sincronizado con tu Aula Virtual.
              </p>
            </div>
          </div>

          <a
            href={getMoodleLaunchUrl()}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg inline-flex items-center gap-2 transition-all"
          >
            <span>Entrar al Aula Virtual</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Tarjeta de Acceso Seguro y Credenciales de Respaldo */}
      <div className="bg-gradient-to-r from-[#09153a] via-[#0d1e4c] to-[#0a1433] border border-blue-500/30 rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Acceso Único Vinculado (Sin Contraseña)</span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-white font-display">
            Acceso Directo al Aula Virtual
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Tu cuenta está autenticada. Haz clic en el botón para ingresar directamente a tus cursos sin tener que escribir una segunda contraseña.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-300">
            <span className="bg-white/10 px-2.5 py-1 rounded-lg font-mono">
              Usuario institucional: <strong className="text-cyan-300">{user?.username || (user?.email ? user.email.split('@')[0] : 'estudiante')}</strong>
            </span>
            <span className="bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-lg text-emerald-300 font-semibold inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Enlace cifrado de un solo uso</span>
            </span>
          </div>
        </div>

        <a
          href="/api/moodle/launch"
          target="_blank"
          rel="noreferrer"
          className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-blue-500/25 inline-flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] shrink-0"
        >
          <span>Acceder sin contraseña</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Aviso explícito de Solo Lectura */}
      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Modo Resumen Informativo:</strong> En esta página puedes consultar todo lo que has entregado, tus calificaciones y tus actividades pendientes.{' '}
          <strong>La subida de archivos, exámenes, foros y evaluaciones se realizan exclusivamente dentro del Aula Virtual</strong> mediante los enlaces directos de cada actividad.
        </p>
      </div>

      {/* KPIs Académicos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>Materias Activas</span>
            <BookOpen className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-black text-slate-900">{enrollments.length}</p>
          <p className="text-xs text-emerald-600 font-semibold">Sincronizadas con Aula Virtual</p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>Promedio General</span>
            <Award className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl font-black text-slate-900">
            {loadingSummary ? '...' : `${summary?.promedio_general ?? 0}/100`}
          </p>
          <p className="text-xs text-slate-500">Calificaciones oficiales del ciclo</p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>Tareas Pendientes</span>
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-3xl font-black text-amber-600">
            {loadingSummary ? '...' : summary?.total_tareas_pendientes ?? 0}
          </p>
          <p className="text-xs text-slate-500">Por entregar en Aula Virtual</p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>Actividades Completadas</span>
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-black text-slate-900">
            {loadingSummary ? '...' : summary?.total_tareas_entregadas ?? 0}
          </p>
          <p className="text-xs text-emerald-600 font-semibold">Registradas en el Aula Virtual</p>
        </div>
      </div>

      {/* BLOQUE 1: TAREAS PENDIENTES Y ENTREGADAS (SOLO RESUMEN) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-200 pb-4">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 font-display">
            <ClipboardList className="w-5 h-5 text-amber-500" />
            Tareas Pendientes y Próximas Entregas
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Solo consulta • Entrega directa en el Aula Virtual
          </span>
        </div>

        {loadingSummary ? (
          <div className="py-8 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Sincronizando actividades...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(summary?.tareas || []).map((tarea) => (
              <div
                key={tarea.id}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-4 hover:border-blue-300 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                      {tarea.course_code}
                    </span>
                    {tarea.status === 'entregada' || tarea.status === 'calificada' ? (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Entregada
                      </span>
                    ) : tarea.status === 'vencida' ? (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 inline-flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Vencida
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Pendiente
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-black text-slate-900 leading-snug">{tarea.name}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{tarea.intro || tarea.course_name}</p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 font-semibold">
                    Límite: {formatUnixDate(tarea.duedate)}
                  </span>
                  <a
                    href={`/api/moodle/launch?courseId=${tarea.course_id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1"
                  >
                    <span>{tarea.status === 'pendiente' ? 'Entregar en Aula Virtual' : 'Ver en Aula Virtual'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BLOQUE 2: CALIFICACIONES OFICIALES (SOLO RESUMEN) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-200 pb-4">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 font-display">
            <Award className="w-5 h-5 text-emerald-600" />
            Boleta de Calificaciones Oficiales
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Solo lectura • Evaluadas por docentes en el Aula Virtual
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Actividad / Evaluación</th>
                <th className="py-3 px-4">Materia</th>
                <th className="py-3 px-4">Calificación</th>
                <th className="py-3 px-4">Retroalimentación Docente</th>
                <th className="py-3 px-4 text-right">Aula Virtual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(summary?.calificaciones || []).map((cal) => (
                <tr key={cal.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{cal.item_name}</td>
                  <td className="py-3.5 px-4 text-slate-600">
                    <span className="font-mono text-[10px] font-bold text-blue-700 mr-1.5">
                      {cal.course_code}
                    </span>
                    {cal.course_name}
                  </td>
                  <td className="py-3.5 px-4">
                    {cal.grade !== null ? (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-black">
                        {cal.grade} / {cal.grade_max}
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 font-semibold">
                        Sin calificar
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">
                    {cal.feedback || '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <a
                      href={`/api/moodle/launch?courseId=${cal.course_id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 hover:underline font-bold inline-flex items-center gap-1"
                    >
                      <span>Ver</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* BLOQUE 3: MIS CURSOS INSCRITOS */}
      <div className="space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2 font-display">
            <GraduationCap className="w-6 h-6 text-blue-600" />
            Mis Cursos Inscritos
          </h2>
        </div>

        {enrollMsg && (
          <div
            className={`p-4 rounded-2xl text-xs font-bold border ${
              enrollMsg.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {enrollMsg.text}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((enr) => {
            if (!enr.course) return null;
            return (
            <div
              key={enr.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-44 w-full bg-slate-900">
                <Image
                  src={enr.course.image_url}
                  alt={enr.course.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#070F26]/90 text-cyan-300 text-[10px] font-mono font-bold">
                  {enr.course.code}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-base font-black text-slate-900 leading-snug">
                    {enr.course.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{enr.course.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500">Avance en el curso</span>
                    <span className="text-blue-700">{enr.progress_percentage || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full"
                      style={{ width: `${enr.progress_percentage || 0}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={getMoodleLaunchUrl(enr.course.moodle_course_id)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#070F26] hover:bg-blue-700 text-white font-bold text-xs text-center inline-flex items-center justify-center gap-1.5 transition-all"
                    >
                      <span>Ir al Aula Virtual</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      disabled={enrollingId === enr.course_id}
                      onClick={() => handleUnenroll(enr.course_id)}
                      title="Dar de baja este curso"
                      className="p-2.5 rounded-xl border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* BLOQUE 4: ELEGIR E INSCRIBIRSE EN CURSOS DISPONIBLES */}
      {availableCourses.length > 0 && (
        <div className="space-y-5 pt-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2 font-display">
              <PlusCircle className="w-6 h-6 text-emerald-600" />
              Cursos Disponibles para Inscripción
            </h2>
            <span className="text-xs text-slate-500 font-semibold">
              Selecciona el curso que deseas tomar
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative h-40 w-full bg-slate-900">
                  <Image
                    src={course.image_url}
                    alt={course.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#070F26]/90 text-white text-[10px] font-mono font-bold">
                    {course.code}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-black text-slate-900">{course.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{course.description}</p>
                  </div>
                  <button
                    type="button"
                    disabled={enrollingId === course.id}
                    onClick={() => handleEnroll(course.id)}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs inline-flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {enrollingId === course.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <PlusCircle className="w-4 h-4" />
                    )}
                    <span>Inscribirme en esta materia</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
