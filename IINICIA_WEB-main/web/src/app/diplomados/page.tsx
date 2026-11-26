'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { CourseCard } from '@/components/CourseCard';
import { PodaSearchBar } from '@/components/PodaSearchBar';
import { BookOpen, Sparkles, GraduationCap, CheckCircle2, Search, ArrowRight, Clock, ShieldCheck } from 'lucide-react';

export default function DiplomadosPage() {
  const { courses } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter diplomados
  const dipCourses = courses.filter(c =>
    c.category === 'Diplomado' ||
    c.title.toLowerCase().includes('diplomado') ||
    c.code.toLowerCase().includes('dip')
  );

  const filteredDips = dipCourses.filter(c =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#F1F4F8] min-h-screen text-slate-800">
      
      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/" className="text-xs text-slate-500 hover:text-[#0067FF] font-medium">
              Inicio
            </Link>
            <span className="text-xs text-slate-400">/</span>
            <span className="text-xs text-[#0067FF] font-bold">Diplomados</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#0067FF] text-xs font-bold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5" /> Alta Especialización Universitaria
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-display">
                Diplomados en Línea
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Programas curriculares de 100 a 160 horas diseñados para profesionistas que buscan liderazgo, dominio técnico e innovación educativa sin descuidar sus actividades laborales.
              </p>
            </div>

            {/* Quick stats box */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 shrink-0">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0067FF] flex items-center justify-center shrink-0 border border-blue-200">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="text-center">
                <span className="text-xl font-black text-[#0067FF] block">100-160h</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase">Duración</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="text-center">
                <span className="text-xl font-black text-[#FF7A00] block">SEP</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase">Validez Oficial</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="text-center">
                <span className="text-xl font-black text-slate-900 block">Flex</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase">Ritmo Propio</span>
              </div>
            </div>
          </div>

          {/* Search bar with Lakshay Uiverse style in blue & gray */}
          <div className="pt-2 max-w-lg">
            <PodaSearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Buscar por diplomado, tema o docente..."
              buttonText="BUSCAR"
            />
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">
            Diplomados con Convocatoria Abierta ({filteredDips.length})
          </h2>
          <Link href="/cursos" className="text-xs text-[#0067FF] font-bold hover:underline flex items-center gap-1">
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {filteredDips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDips.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-4">
            <GraduationCap className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">
              No se encontraron diplomados con el término ingresado
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Intenta cambiar los términos de búsqueda o explora nuestras maestrías y certificaciones.
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="px-5 py-2 rounded-full bg-[#0067FF] text-white text-xs font-bold"
            >
              Restablecer búsqueda
            </button>
          </div>
        )}

        {/* Info Grid */}
        <div className="pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-[#0067FF]/10 text-[#0067FF] flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Modalidad Asíncrona</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Estudia a tu propio ritmo desde cualquier dispositivo las 24 horas del día en el Aula Virtual Moodle.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#FF7A00] flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Diploma con Valor Curricular</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Acreditación respaldada institucionalmente por la Universidad IINICIA con horas lectivas y créditos oficiales.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Proyectos Prácticos</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Aplica los conocimientos adquiridos en casos reales de tu área laboral y recibe retroalimentación experta.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
