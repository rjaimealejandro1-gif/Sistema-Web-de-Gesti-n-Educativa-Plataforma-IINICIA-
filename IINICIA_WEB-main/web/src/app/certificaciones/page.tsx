'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { CourseCard } from '@/components/CourseCard';
import { PodaSearchBar } from '@/components/PodaSearchBar';
import { Award, Sparkles, ShieldCheck, CheckCircle2, Search, BookOpen, ExternalLink, ArrowRight } from 'lucide-react';

export default function CertificacionesPage() {
  const { courses } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter certifications
  const certCourses = courses.filter(c =>
    c.category === 'Certificaciones' ||
    c.title.toLowerCase().includes('certificación') ||
    c.code.toLowerCase().includes('cert')
  );

  const filteredCerts = certCourses.filter(c =>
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
            <span className="text-xs text-[#0067FF] font-bold">Certificaciones</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#FF7A00] text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" /> Acreditación Universitaria
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-display">
                Certificaciones Profesionales
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Valida tus competencias ante el mercado laboral con certificaciones emitidas por el Instituto de Innovación y Ciencias Aplicadas (IINICIA) y sincronizadas con Moodle 4.x.
              </p>
            </div>

            {/* Quick stats box */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 shrink-0">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-[#FF7A00] flex items-center justify-center shrink-0 border border-orange-200">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-center">
                <span className="text-xl font-black text-[#0067FF] block">100%</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase">En Línea</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="text-center">
                <span className="text-xl font-black text-[#FF7A00] block">Oficial</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase">SEP/IINICIA</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="text-center">
                <span className="text-xl font-black text-emerald-600 block">24/7</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase">Aula Moodle</span>
              </div>
            </div>
          </div>

          {/* Search bar with Lakshay Uiverse style in blue & gray */}
          <div className="pt-2 max-w-lg">
            <PodaSearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Buscar por especialidad o código de certificación..."
              buttonText="BUSCAR"
            />
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">
            Programas de Certificación Vigentes ({filteredCerts.length})
          </h2>
          <Link href="/cursos" className="text-xs text-[#0067FF] font-bold hover:underline flex items-center gap-1">
            <span>Ver todo el catálogo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {filteredCerts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCerts.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-4">
            <Award className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">
              No se encontraron certificaciones con el término ingresado
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Intenta cambiar los términos de búsqueda o explora nuestros diplomados y maestrías.
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="px-5 py-2 rounded-full bg-[#0067FF] text-white text-xs font-bold"
            >
              Restablecer búsqueda
            </button>
          </div>
        )}

        {/* Benefits Strip */}
        <div className="pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-[#0067FF]/10 text-[#0067FF] flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Credenciales Verificables</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cada certificación incluye un código QR único y badge digital verificable por empleadores en tiempo real.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#FF7A00] flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Integración Moodle 4.x</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Accede a tus evaluaciones, foros de debate y recursos multimedia de manera fluida con tu cuenta institucional.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Docentes Titulares</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Acompañamiento personalizado y retroalimentación docente en cada una de las actividades del programa.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
