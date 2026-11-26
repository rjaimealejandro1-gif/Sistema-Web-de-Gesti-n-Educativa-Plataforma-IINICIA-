'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { ShieldCheck, Mail, Phone, MapPin, Globe, GraduationCap, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { user } = useAuth();
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Col 1 & 2: Branding */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <div className="relative h-12 w-48 flex items-center">
                <Image
                  src="/logo/logo.png"
                  alt="IINICIA - Instituto de Innovación y Ciencias Aplicadas"
                  width={180}
                  height={48}
                  className="h-11 w-auto object-contain brightness-110"
                />
              </div>
            </Link>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              <strong>IINICIA</strong> — Instituto Internacional de Innovación y Ciencias Aplicadas. Ecosistema universitario digital con titulaciones oficiales, diplomados ejecutivos y aula virtual integrada.
            </p>
            
            <div className="flex items-center gap-2.5 text-[11px] text-slate-300 bg-slate-900 p-3 rounded-2xl border border-slate-800 max-w-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Campus Digital Operativo y Disponible 24/7</span>
            </div>
          </div>

          {/* Col 3: Portal Links */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Navegación Institucional
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/universidad" className="hover:text-white transition-colors">Universidad IINICIA</Link></li>
              <li><Link href="/cursos" className="hover:text-white transition-colors">Catálogo de Cursos</Link></li>
              <li><Link href="/diplomados" className="hover:text-white transition-colors">Diplomados Ejecutivos</Link></li>
              <li><Link href="/certificaciones" className="hover:text-white transition-colors">Certificaciones Oficiales</Link></li>
              <li><Link href="/admisiones" className="hover:text-white transition-colors">Proceso de Admisiones</Link></li>
              <li><Link href="/noticias" className="hover:text-white transition-colors">Gaceta y Noticias</Link></li>
              {user && (
                <li>
                  <a
                    href={process.env.NEXT_PUBLIC_MOODLE_URL || 'http://localhost:8080'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 hover:text-amber-300 font-bold transition-colors flex items-center gap-1"
                  >
                    <span>Aula Virtual</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Col 4: Roles & Permisos */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Portales por Rol
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/dashboard/estudiante" className="hover:text-sky-400 transition-colors">Portal Estudiantil</Link></li>
              <li><Link href="/dashboard/profesor" className="hover:text-emerald-400 transition-colors">Portal Docente</Link></li>
              <li><Link href="/dashboard/coordinador" className="hover:text-blue-400 transition-colors">Coordinación Académica</Link></li>
              <li><Link href="/dashboard/admin" className="hover:text-purple-400 transition-colors">Administración del Sistema</Link></li>
              <li><Link href="/dashboard/aspirante" className="hover:text-amber-400 transition-colors">Seguimiento de Aspirante</Link></li>
            </ul>
          </div>

          {/* Col 5: Contacto */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Canales Oficiales
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0067FF] shrink-0" />
                <span className="text-slate-300">contacto@iinicia.org</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-300">+52 (55) 8000-IINICIA</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">Campus Digital Central • Red Universitaria Internacional</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} IINICIA - Instituto de Innovación y Ciencias Aplicadas. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Servidores Seguros SSL 256-bit
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Globe className="w-4 h-4 text-[#0067FF]" /> Validez QR Institucional
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
