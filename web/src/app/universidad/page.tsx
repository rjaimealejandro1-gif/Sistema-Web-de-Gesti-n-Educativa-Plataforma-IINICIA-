'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  School,
  Globe2,
  Lightbulb,
  Target,
  Compass,
  FileCheck2,
  ExternalLink,
  Library,
  Briefcase
} from 'lucide-react';
import { CampusVideoSection } from '@/components/CampusVideoSection';

export default function UniversidadPage() {
  const autoridades = [
    {
      nombre: 'Dra. Elena Santillán Rivas',
      cargo: 'Rectora Institucional',
      grado: 'Doctorado en Innovación Educativa (UNAM) • Posdoctorado en LMS (Univ. de Barcelona)',
      bio: 'Especialista en transformación digital universitaria con más de 22 años liderando programas académicos de posgrado en México y Latinoamérica.',
      area: 'Rectoría y Gobernanza'
    },
    {
      nombre: 'Mtro. Roberto Calderón V.',
      cargo: 'Vicerrector Académico',
      grado: 'Maestría en Ciencias Computacionales e Inteligencia Artificial (ITESM)',
      bio: 'Arquitecto de los planes de estudio por competencias y coordinador del enlace tecnológico entre IINICIA y el ecosistema Moodle LMS.',
      area: 'Desarrollo Curricular'
    },
    {
      nombre: 'Dra. Marcela Godínez Flores',
      cargo: 'Directora de Posgrados y Diplomados',
      grado: 'Doctora en Administración y Políticas Públicas • Certificada PMP & Scrum Master',
      bio: 'Líder en vinculación empresarial y diseño de programas ejecutivos orientados a la empleabilidad inmediata en el mercado internacional.',
      area: 'Educación Continua'
    },
    {
      nombre: 'Dr. Fernando Morales Peña',
      cargo: 'Director de Investigación e Innovación',
      grado: 'Doctor en Pedagogía Digital y Tecnologías Emergentes (Univ. de Salamanca)',
      bio: 'Investigador líder en analítica de aprendizaje (*learning analytics*) y adaptación pedagógica en plataformas virtuales de alta disponibilidad.',
      area: 'Investigación & Calidad'
    }
  ];

  const pilares = [
    {
      icon: Target,
      titulo: 'Misión Institucional',
      desc: 'Formar profesionistas, investigadores y líderes con competencias globales a través de un ecosistema digital innovador, accesible y de alta exigencia académica que transforme vidas y organizaciones.',
      color: 'border-blue-500 bg-blue-50/50'
    },
    {
      icon: Compass,
      titulo: 'Visión 2030',
      desc: 'Ser la institución universitaria digital de referencia en Iberoamérica por la excelencia de sus programas, la solidez de sus modelos pedagógicos y el impacto medible de sus egresados en la industria.',
      color: 'border-emerald-500 bg-emerald-50/50'
    },
    {
      icon: Lightbulb,
      titulo: 'Modelo Pedagógico',
      desc: 'Educación basada en proyectos prácticos, resolución de problemas reales, acompañamiento tutorial personalizado y evaluación formativa continua soportada por Moodle 4.x LMS.',
      color: 'border-orange-500 bg-orange-50/50'
    }
  ];

  const valores = [
    { titulo: 'Rigor y Calidad Académica', desc: 'Planes actualizados con las demandas del sector tecnológico e industrial actual.' },
    { titulo: 'Innovación Tecnológica', desc: 'Plataforma con arquitectura moderna, disponibilidad 99.9% y credenciales QR inmutables.' },
    { titulo: 'Ética y Responsabilidad Social', desc: 'Compromiso genuino con el desarrollo sostenible, la equidad y el acceso a la educación.' },
    { titulo: 'Enfoque en Empleabilidad', desc: 'Diseño curricular alineado a las certificaciones y competencias más valoradas por empresas multinacionales.' }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-[#0067FF] selection:text-white">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F1F4F8] via-white to-[#F1F4F8] border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-300 text-xs font-black uppercase tracking-wider text-[#0067FF] shadow-xs">
              <School className="w-4 h-4 text-[#0067FF]" />
              <span>Conoce a Nuestra Comunidad Universitaria</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 font-display tracking-tight leading-[1.1]">
              Educación superior digital para los desafíos del <span className="text-[#0067FF]">mundo real</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
              El <strong>Instituto Internacional de Innovación y Ciencias Aplicadas (IINICIA)</strong> nació con la convicción de derribar barreras geográficas y ofrecer formación universitaria, diplomados y maestrías de estándar internacional con acreditación oficial.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-4 text-xs font-bold">
              <Link
                href="/admisiones"
                className="px-6 py-3.5 rounded-full bg-[#0067FF] hover:bg-[#0052CC] text-white shadow-md shadow-[#0067FF]/20 transition-all flex items-center gap-2 hover:scale-102 uppercase tracking-wider"
              >
                <span>Convocatoria de Admisiones 2026</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cursos"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-300 transition-all hover:border-slate-400 uppercase tracking-wider"
              >
                Explorar Oferta Académica
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS TICKER ================= */}
      <section className="py-10 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-black text-[#0067FF] font-display">12,000+</span>
              <p className="text-xs sm:text-sm text-slate-300 font-bold">Egresados en 14 Países</p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-display">98.4%</span>
              <p className="text-xs sm:text-sm text-slate-300 font-bold">Índice de Titulación</p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-black text-amber-400 font-display">100%</span>
              <p className="text-xs sm:text-sm text-slate-300 font-bold">Docentes con Posgrado</p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-black text-sky-400 font-display">24/7</span>
              <p className="text-xs sm:text-sm text-slate-300 font-bold">Disponibilidad Moodle LMS</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VIDEO INSTITUCIONAL ================= */}
      <CampusVideoSection />

      {/* ================= MISIÓN, VISIÓN Y MODELO ================= */}
      <section className="py-20 bg-[#F1F4F8] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
              Pilares Fundamentales
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-display">
              Nuestra Filosofía y Enfoque Pedagógico
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Diseñamos programas que combinan la rigurosidad académica con la flexibilidad necesaria para profesionistas en activo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pilares.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border-2 border-slate-200 hover:border-[#0067FF] rounded-3xl p-8 space-y-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 ${p.color}`}>
                    <Icon className="w-7 h-7 text-slate-900" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 font-display">{p.titulo}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CLAUSTRO DOCENTE Y AUTORIDADES ================= */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
                Liderazgo de Excelencia
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-display">
                Autoridades y Claustro Académico
              </h2>
              <p className="text-slate-600 text-base">
                Conoce a las personalidades que encabezan la visión académica y garantizan la calidad de cada programa en IINICIA.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200">
              <Award className="w-4 h-4 text-amber-500" />
              <span>100% de Profesores Certificados</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {autoridades.map((aut, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-4 hover:bg-white hover:border-[#0067FF] hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#0067FF] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                      {aut.area}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 font-display mt-2">
                      {aut.nombre}
                    </h3>
                    <p className="text-xs font-bold text-slate-600">{aut.cargo}</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#0067FF]/10 text-[#0067FF] flex items-center justify-center font-bold text-base shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <p className="text-xs font-mono font-semibold text-slate-500 mb-2">
                    {aut.grado}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {aut.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VALORES Y COMPROMISO ================= */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
              Compromiso Ético
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-display">
              Nuestros Valores Institucionales
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Principios que guían cada decisión docente, administrativa y tecnológica de IINICIA.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valores.map((val, idx) => (
              <div
                key={idx}
                className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 space-y-3 hover:border-slate-500 transition-all"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0067FF] text-white flex items-center justify-center font-black text-xs">
                  {idx + 1}
                </div>
                <h4 className="text-base font-bold text-white font-display">{val.titulo}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="py-20 bg-gradient-to-r from-[#002B7A] via-[#0043A8] to-[#0067FF] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider backdrop-blur-md">
            Admisiones Abiertas
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-balance">
            Construye tu futuro profesional con nosotros
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Inicia tu solicitud de ingreso hoy mismo y accede a nuestro campus virtual inteligente impulsado por Moodle LMS.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              href="/admisiones"
              className="px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-[#002B7A] font-black text-xs sm:text-sm shadow-xl transition-all hover:scale-105 uppercase tracking-wider"
            >
              Iniciar Solicitud de Admisión
            </Link>
            <Link
              href="/contacto"
              className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 font-bold text-xs sm:text-sm transition-all uppercase tracking-wider"
            >
              Contactar a un Asesor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
