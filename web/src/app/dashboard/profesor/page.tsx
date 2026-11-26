'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';
import { RoleBadge } from '@/components/RoleBadge';
import {
  BookOpen,
  ExternalLink,
  Info,
  ClipboardCheck,
  Users,
  GraduationCap,
} from 'lucide-react';

export default function TeacherDashboardPage() {
  const { user, courses, getMoodleLaunchUrl } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-[#070F26] text-white border border-slate-800 p-8 rounded-3xl shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <RoleBadge role="profesor" />
              <span className="text-xs text-cyan-300 font-mono">Resumen Docente Sincronizado</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-display">
              Panel Informativo del Docente
            </h1>
            <p className="text-slate-300 text-sm">
              Bienvenido(a), <strong className="text-white">{user?.full_name}</strong>. Visualiza tus asignaturas asignadas y accede directamente al calificador oficial del Aula Virtual.
            </p>
          </div>
          <a
            href={getMoodleLaunchUrl()}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-lg"
          >
            <span>Evaluar y Calificar en Moodle</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <p>
          <strong>Política de Evaluación Institucional:</strong> Esta vista ofrece el resumen general de tus grupos. La revisión de entregas, asignación de calificaciones y retroalimentación académica se realizan directamente en el <strong>Aula Virtual</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700">
                  {course.code}
                </span>
                <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> Cupo: {course.capacity}
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900">{course.title}</h3>
              <p className="text-xs text-slate-500 line-clamp-2">{course.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 inline-flex items-center gap-1">
                <GraduationCap className="w-4 h-4 text-blue-600" /> Moodle #{course.moodle_course_id}
              </span>
              <a
                href={getMoodleLaunchUrl(course.moodle_course_id)}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#070F26] hover:bg-blue-700 text-white font-bold text-xs inline-flex items-center gap-1.5 transition-all"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Calificar en Moodle</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
