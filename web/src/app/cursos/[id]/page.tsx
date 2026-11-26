'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  Users,
  Clock,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  FileCheck2,
  Layers,
  Flame,
  Star,
  Check,
  UserCheck
} from 'lucide-react';
import { MoodleLauncherModal } from '@/components/MoodleLauncherModal';

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { courses, user, enrollInCourse, enrollments, getMoodleLaunchUrl } = useAuth();
  
  const courseId = params?.id ? (params.id as string) : '1';
  const course = courses.find(c => c.id === courseId || c.code.toLowerCase() === courseId.toLowerCase()) || courses[0];

  const [enrolling, setEnrolling] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showMoodleModal, setShowMoodleModal] = useState(false);

  const isEnrolled = enrollments.some(e => e.course_id === course?.id && e.user_id === user?.id);

  const handleEnroll = async () => {
    if (!course) return;
    setEnrolling(true);
    setFeedback(null);
    const res = await enrollInCourse(course.id);
    setEnrolling(false);
    setFeedback({
      type: res.success ? 'success' : 'error',
      text: res.message
    });
  };

  const temario = [
    {
      modulo: 'Módulo 1: Fundamentos y Arquitectura del Sistema',
      duracion: '3 Semanas • 30 Horas',
      temas: [
        'Introducción al ecosistema y estándares internacionales de la industria',
        'Principios de diseño, escalabilidad y patrones arquitectónicos modernos',
        'Configuración del entorno de laboratorio e integración con Moodle LMS'
      ]
    },
    {
      modulo: 'Módulo 2: Desarrollo Práctico y Metodología Aplicada',
      duracion: '4 Semanas • 40 Horas',
      temas: [
        'Implementación de soluciones técnicas paso a paso con casos reales',
        'Buenas prácticas de seguridad, validación de datos y auditoría',
        'Desarrollo de entregables e hitos evaluativos con retroalimentación síncrona'
      ]
    },
    {
      modulo: 'Módulo 3: Optimización, Seguridad y Despliegue',
      duracion: '3 Semanas • 30 Horas',
      temas: [
        'Estrategias de rendimiento, monitoreo de métricas y alta disponibilidad',
        'Contenerización con Docker y automatización de procesos de entrega',
        'Pruebas de estrés y mitigación de vulnerabilidades conocidas'
      ]
    },
    {
      modulo: 'Módulo 4: Proyecto Integrador Final y Titulación',
      duracion: '2 Semanas • 20 Horas',
      temas: [
        'Defensa del proyecto aplicado ante el sínodo evaluador institucional',
        'Auditoría de cumplimiento de estándares de calidad IINICIA',
        'Emisión de certificado oficial con código QR y registro en blockchain'
      ]
    }
  ];

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Programa no encontrado</h2>
        <Link href="/cursos" className="text-[#0067FF] font-bold text-sm">Volver al catálogo de cursos</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-[#0067FF] selection:text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Link */}
        <div>
          <Link
            href="/cursos"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#0067FF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Catálogo de Programas</span>
          </Link>
        </div>

        {/* ================= HERO HEADER ================= */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#002B7A] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-5 relative z-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#0067FF] text-white text-[10px] font-black uppercase tracking-wider">
                {course.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-slate-200 text-[10px] font-mono font-bold border border-white/20">
                Clave: {course.code}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Acreditación Moodle 4.5
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-tight">
              {course.title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {course.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800 text-xs">
              <div>
                <p className="text-slate-400 font-medium">Duración:</p>
                <p className="text-white font-bold">{course.duration_hours} Horas</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Modalidad:</p>
                <p className="text-white font-bold">100% En Línea (Moodle)</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Catedrático Titular:</p>
                <p className="text-white font-bold">{course.instructor_name}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Certificación:</p>
                <p className="text-emerald-400 font-bold">Oficial con QR</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start">
          
          {/* Left Column: Syllabus & Competencies */}
          <div className="space-y-10">
            {/* Competencias */}
            <div className="bg-[#F1F4F8] border border-slate-200 rounded-3xl p-8 space-y-4">
              <h2 className="text-xl font-black text-slate-900 font-display flex items-center gap-2">
                <Award className="w-5 h-5 text-[#0067FF]" />
                <span>Competencias Profesionales que Adquirirás</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                {[
                  'Dominio de arquitecturas y herramientas de vanguardia recomendadas por la industria.',
                  'Capacidad de diseñar, implementar y auditar soluciones escalables y seguras.',
                  'Resolución de casos de estudio reales con metodología ágil y entrega continua.',
                  'Manejo avanzado del campus virtual Moodle LMS y herramientas colaborativas.'
                ].map((comp, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-white p-3 rounded-xl border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Malla Curricular / Temario Oficial */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
                    Plan de Estudios Oficial
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 font-display">
                    Estructura Curricular y Módulos
                  </h2>
                </div>
                <span className="text-xs font-bold text-slate-500 font-mono">
                  4 Módulos • 120 Horas
                </span>
              </div>

              <div className="space-y-4">
                {temario.map((mod, idx) => (
                  <div
                    key={idx}
                    className="bg-white border-2 border-slate-200 rounded-2xl p-6 space-y-3 hover:border-slate-400 transition-all shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <h3 className="text-base font-black text-slate-900 font-display">
                        {mod.modulo}
                      </h3>
                      <span className="text-[11px] font-bold text-slate-500 font-mono bg-slate-100 px-2.5 py-1 rounded-lg">
                        {mod.duracion}
                      </span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-600">
                      {mod.temas.map((tema, tIdx) => (
                        <li key={tIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0067FF]" />
                          <span>{tema}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Enrollment Card (Floating Sticky) */}
          <div className="sticky top-28 bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2 pb-4 border-b border-slate-200">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Inscripciones Abiertas 2026
              </span>
              <h3 className="text-xl font-black text-slate-900 font-display">
                Matrícula del Programa
              </h3>
              <p className="text-xs text-slate-500">
                Acceso inmediato al aula digital y materiales de estudio.
              </p>
            </div>

            {/* Feedback Message */}
            {feedback && (
              <div className={`p-4 rounded-xl text-xs font-bold ${
                feedback.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}>
                {feedback.text}
              </div>
            )}

            {/* CTAs */}
            <div className="space-y-3">
              {isEnrolled ? (
                <button
                  onClick={() => setShowMoodleModal(true)}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Entrar al Aula Moodle</span>
                </button>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="w-full py-3.5 rounded-xl bg-[#0067FF] hover:bg-[#0052CC] text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-[#0067FF]/20 disabled:opacity-50"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>{enrolling ? 'Procesando Matrícula...' : 'Inscribirme al Programa'}</span>
                </button>
              )}

              <button
                onClick={() => setShowMoodleModal(true)}
                className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-slate-300"
              >
                <ExternalLink className="w-4 h-4 text-slate-600" />
                <span>Vista Previa en Moodle LMS</span>
              </button>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-slate-200 text-[11px] text-slate-600">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Diploma digital con código QR institucional</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Acceso 24/7 a grabaciones y recursos Moodle</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Tutorías síncronas con el docente titular</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contacto"
                className="text-xs text-center block text-[#0067FF] font-bold hover:underline"
              >
                ¿Dudas sobre convalidaciones? Consulta a un asesor
              </Link>
            </div>
          </div>

        </div>

      </div>

      {/* Moodle Launcher Modal */}
      {showMoodleModal && (
        <MoodleLauncherModal
          isOpen={showMoodleModal}
          onClose={() => setShowMoodleModal(false)}
          courseTitle={course.title}
          moodleCourseId={course.moodle_course_id || 2}
          initialTab="moodle"
        />
      )}
    </div>
  );
}
