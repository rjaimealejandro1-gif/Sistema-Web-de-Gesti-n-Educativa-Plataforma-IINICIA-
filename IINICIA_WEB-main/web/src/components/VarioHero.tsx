'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  Search,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Flame,
  QrCode,
  Users,
  Compass,
  FileCheck2
} from 'lucide-react';

interface VarioHeroProps {
  onOpenModal?: (tab: 'moodle' | 'buzon', title: string) => void;
}

export function VarioHero({ onOpenModal }: VarioHeroProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/cursos?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/cursos');
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#070F26] via-[#0B1536] to-slate-900 text-white pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-slate-800">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#0067FF]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[350px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">
          
          {/* Columna Izquierda: Información Institucional y Búsqueda */}
          <div className="space-y-6">
            
            {/* Badge de Acreditación Oficial */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-slate-700/80 text-xs font-black uppercase tracking-wider text-slate-200 backdrop-blur-md shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Convocatoria de Admisiones 2026 Abierta</span>
              <span className="text-slate-500">•</span>
              <span className="text-[#0067FF] font-bold">Modalidad 100% en Línea</span>
            </div>

            {/* Titular Principal Institucional */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-[1.08]">
              Formación universitaria <span className="text-[#0067FF]">digital de excelencia</span> para el futuro laboral
            </h1>

            {/* Subtítulo */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
              El <strong>Instituto de Innovación y Ciencias Aplicadas (IINICIA)</strong> ofrece carreras, diplomados ejecutivos y certificaciones de alta especialización, con acompañamiento docente personalizado y verificación de grado mediante código QR inmutable.
            </p>

            {/* Buscador de Carreras y Programas */}
            <form onSubmit={handleSearch} className="max-w-xl pt-2">
              <div className="flex items-center bg-slate-950/80 border-2 border-slate-700 focus-within:border-[#0067FF] rounded-2xl p-2 shadow-xl backdrop-blur-md transition-all">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Buscar licenciatura, diplomado en IA, ciberseguridad..."
                  className="w-full bg-transparent border-0 px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-400 outline-none font-medium"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#0067FF] hover:bg-[#0052CC] text-white font-black text-xs uppercase tracking-wider shrink-0 transition-all shadow-md shadow-[#0067FF]/30 hover:scale-102"
                >
                  Explorar
                </button>
              </div>

              {/* Categorías Rápidas */}
              <div className="flex flex-wrap items-center gap-2 pt-3 text-xs text-slate-400">
                <span className="font-bold uppercase tracking-wider text-[11px] text-slate-400">Áreas:</span>
                <Link
                  href="/diplomados"
                  className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-slate-700 text-[11px] font-semibold transition-colors"
                >
                  Inteligencia Artificial
                </Link>
                <Link
                  href="/certificaciones"
                  className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-slate-700 text-[11px] font-semibold transition-colors"
                >
                  Ciberseguridad Cloud
                </Link>
                <Link
                  href="/admisiones"
                  className="px-3 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[11px] font-bold transition-colors"
                >
                  Simulador de Becas
                </Link>
              </div>
            </form>

            {/* Fila de Estadísticas y Acreditación */}
            <div className="pt-6 border-t border-slate-800 grid grid-cols-3 gap-4 max-w-xl text-center sm:text-left">
              <div>
                <span className="text-2xl sm:text-3xl font-black font-display text-white">12,000+</span>
                <p className="text-xs text-slate-400 font-medium">Egresados Titulados</p>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black font-display text-emerald-400">98.4%</span>
                <p className="text-xs text-slate-400 font-medium">Aprobación Académica</p>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black font-display text-amber-400">100%</span>
                <p className="text-xs text-slate-400 font-medium">Docentes con Posgrado</p>
              </div>
            </div>

          </div>

          {/* Columna Derecha: Tarjeta Institucional de Grado y Acceso Directo */}
          <div className="space-y-4">
            <div className="bg-slate-950/90 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-slate-700 flex items-center justify-center p-1 shrink-0">
                    <Image
                      src="/logo/logo.png"
                      alt="IINICIA"
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#0067FF] bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/30">
                      Certificación Oficial
                    </span>
                    <h3 className="text-base font-black text-white font-display mt-1">
                      Acreditación Universitaria IINICIA
                    </h3>
                  </div>
                </div>

                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
                  <QrCode className="w-5 h-5 text-emerald-400" />
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Planes curriculares actualizados con demandas de la industria.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Aula Virtual activa 24/7 desde cualquier dispositivo.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Código QR verificable por empleadores a nivel internacional.</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/admisiones"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#0067FF] hover:bg-[#0052CC] text-white font-black text-xs text-center uppercase tracking-wider transition-all shadow-md shadow-[#0067FF]/25"
                >
                  Solicitar Admisión 2026
                </Link>
                {user && (
                  <a
                    href={process.env.NEXT_PUBLIC_MOODLE_URL || 'http://localhost:8080'}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <GraduationCap className="w-4 h-4 text-amber-400" />
                    <span>Aula Virtual</span>
                  </a>
                )}
              </div>
            </div>

            {/* Respaldo Institucional */}
            <div className="p-4 rounded-2xl bg-white/5 border border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#0067FF]" />
                <span>Ecosistema Universitario Verificado</span>
              </span>
              <span className="font-mono text-emerald-400 font-bold">CAMPUS ACTIVO</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
