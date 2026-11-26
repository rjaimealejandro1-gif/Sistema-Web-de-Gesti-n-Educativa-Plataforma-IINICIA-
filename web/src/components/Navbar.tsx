'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  LayoutDashboard,
  LogOut,
  LogIn,
  Menu,
  X,
  UserPlus,
  ChevronDown,
  BookOpen,
  Award,
  Layers,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, role, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ofertaDropdownOpen, setOfertaDropdownOpen] = useState(false);

  const getDashboardPath = () => {
    switch (role) {
      case 'administrador':
        return '/dashboard/admin';
      case 'coordinador':
        return '/dashboard/coordinador';
      case 'profesor':
        return '/dashboard/profesor';
      case 'estudiante':
        return '/dashboard/estudiante';
      case 'aspirante':
        return '/dashboard/aspirante';
      default:
        return '/dashboard/estudiante';
    }
  };

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/universidad', label: 'Universidad' },
    {
      label: 'Oferta Académica',
      isDropdown: true,
      items: [
        {
          href: '/cursos',
          label: 'Catálogo de Cursos',
          desc: 'Formación continua y especializaciones',
          icon: BookOpen,
        },
        {
          href: '/diplomados',
          label: 'Diplomados Ejecutivos',
          desc: 'Alta dirección, IA y ciberseguridad',
          icon: Layers,
        },
        {
          href: '/certificaciones',
          label: 'Certificaciones Oficiales',
          desc: 'Acreditaciones con validez institucional',
          icon: Award,
        },
      ],
    },
    { href: '/admisiones', label: 'Admisiones' },
    { href: '/noticias', label: 'Noticias' },
    { href: '/contacto', label: 'Contacto' },
  ];

  const moodleUrl = process.env.NEXT_PUBLIC_MOODLE_URL || 'http://localhost:8080';

  return (
    <header className="sticky top-0 z-50 bg-[#060D21]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(2,6,23,0.45)] text-white">
      {/* Línea sutil de acento institucional superior */}
      <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          {/* Logo Oficial IINICIA (Intacto, nítido y sin saltos) */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative flex items-center shrink-0 transition-transform duration-200 group-hover:scale-[1.02]">
              <Image
                src="/logo/logo.png"
                alt="IINICIA - Instituto de Innovación y Ciencias Aplicadas"
                width={165}
                height={44}
                className="h-10 w-auto object-contain drop-shadow-[0_2px_10px_rgba(56,189,248,0.22)]"
                priority
              />
            </div>
            <div className="hidden 2xl:flex flex-col pl-3 border-l border-white/15 shrink-0">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white whitespace-nowrap leading-tight">
                Campus Digital
              </span>
              <span className="text-[10px] font-medium text-cyan-300/80 whitespace-nowrap leading-tight">
                Educación Digital
              </span>
            </div>
          </Link>

          {/* Navegación Desktop — Estrictamente en una sola línea (whitespace-nowrap) */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-full px-2 py-1.5 shrink-0">
            {navLinks.map((link) => {
              if (link.isDropdown && link.items) {
                const isAnyActive = link.items.some((sub) => pathname === sub.href);
                return (
                  <div
                    key={link.label}
                    className="relative shrink-0"
                    onMouseEnter={() => setOfertaDropdownOpen(true)}
                    onMouseLeave={() => setOfertaDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold tracking-tight whitespace-nowrap transition-all flex items-center gap-1 ${
                        isAnyActive || ofertaDropdownOpen
                          ? 'bg-blue-600/25 text-white border border-blue-400/30'
                          : 'text-slate-200/90 hover:text-white hover:bg-white/10 border border-transparent'
                      }`}
                    >
                      <span className="whitespace-nowrap">{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                          ofertaDropdownOpen ? 'rotate-180 text-cyan-300' : 'text-slate-400'
                        }`}
                      />
                    </button>

                    {ofertaDropdownOpen && (
                      <div className="absolute top-full left-0 pt-2.5 w-80 z-50">
                        <div className="bg-[#091433]/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 p-2 space-y-1">
                          {link.items.map((subItem) => {
                            const Icon = subItem.icon;
                            const active = pathname === subItem.href;
                            return (
                              <Link
                                key={subItem.href}
                                href={subItem.href}
                                onClick={() => setOfertaDropdownOpen(false)}
                                className={`flex items-start gap-3 p-3 rounded-xl transition-all ${
                                  active
                                    ? 'bg-blue-600/25 text-white border border-blue-400/30'
                                    : 'text-slate-200 hover:bg-white/[0.07]'
                                }`}
                              >
                                <div className="p-2 rounded-lg bg-blue-500/15 text-cyan-300 shrink-0">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-white whitespace-nowrap">
                                    {subItem.label}
                                  </p>
                                  <p className="text-[11px] text-slate-400 leading-snug mt-0.5">
                                    {subItem.desc}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href!}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-all ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/40'
                      : 'text-slate-200/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Acciones Derecha — Una sola línea limpia */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {user ? (
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/api/moodle/launch"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-cyan-200 hover:text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-all"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span>Aula Virtual</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <Link
                  href={getDashboardPath()}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
                  <span>Mi Panel</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  title="Cerrar sesión segura"
                  className="p-2 rounded-full bg-white/[0.06] hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/40 text-slate-300 hover:text-rose-300 transition-all shrink-0"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/auth/login"
                  className="px-3.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/10 text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-all"
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>Ingresar</span>
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all"
                >
                  <UserPlus className="w-3.5 h-3.5 shrink-0" />
                  <span>Postularme</span>
                </Link>
              </div>
            )}
          </div>

          {/* Botón Menú Móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0"
            aria-label="Abrir menú de navegación"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#071029] border-t border-white/10 px-4 py-5 space-y-3 shadow-2xl">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Inicio
            </Link>
            <Link
              href="/universidad"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Universidad
            </Link>
            <Link
              href="/cursos"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Catálogo de Cursos
            </Link>
            <Link
              href="/diplomados"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Diplomados Ejecutivos
            </Link>
            <Link
              href="/certificaciones"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Certificaciones Moodle
            </Link>
            <Link
              href="/admisiones"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Admisiones
            </Link>
            <Link
              href="/noticias"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Noticias
            </Link>
            <Link
              href="/contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-100 hover:bg-white/10"
            >
              Contacto
            </Link>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            {user ? (
              <>
                <a
                  href="/api/moodle/launch"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-white/10 text-cyan-200 font-bold text-xs flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Ir al Aula Virtual</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href={getDashboardPath()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-600 text-white font-bold text-xs text-center"
                >
                  Ir a Mi Panel ({user.full_name})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-500/20 text-rose-300 font-bold text-xs"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/auth/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl border border-white/20 text-white font-bold text-xs text-center"
                >
                  Ingresar
                </Link>
                <Link
                  href="/auth/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs text-center"
                >
                  Postularme
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
