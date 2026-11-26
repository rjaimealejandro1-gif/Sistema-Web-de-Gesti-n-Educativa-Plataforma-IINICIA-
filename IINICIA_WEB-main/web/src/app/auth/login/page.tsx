'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase';
import {
  LogIn,
  Mail,
  Lock,
  Sparkles,
  School,
  IdCard,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  KeyRound,
  ArrowRight,
  Info
} from 'lucide-react';

export default function LoginPage() {
  const { loginWithEmail, loading } = useAuth();
  const router = useRouter();

  const [identificador, setIdentificador] = useState('carlos.prueba');
  const [password, setPassword] = useState('Alumno123!');
  const [recordarSesion, setRecordarSesion] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [showDemoCredentials, setShowDemoCredentials] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identificador.trim()) {
      setErrorMsg('Ingresa tu matrícula o correo institucional.');
      return;
    }
    setErrorMsg('');
    const ok = await loginWithEmail(identificador.trim(), password);
    if (ok) {
      router.push('/dashboard');
    } else {
      setErrorMsg('Credenciales incorrectas o cuenta no autorizada.');
    }
  };

  const setCredencialRapida = (user: string, pass: string) => {
    setIdentificador(user);
    setPassword(pass);
  };

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch (err: any) {
      setErrorMsg(err.message || 'No se pudo iniciar sesión con Google en este momento.');
    }
  };

  return (
    <div className="min-h-[85vh] bg-slate-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-100">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 bg-slate-950 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden relative">
        
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#0067FF]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Columna Izquierda: Formulario de Login Institucional */}
        <div className="p-8 sm:p-10 space-y-6 relative z-10 flex flex-col justify-between">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo/logo.png"
                alt="IINICIA"
                width={160}
                height={45}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#0067FF] bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/30">
                Acceso Institucional
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-white font-display">
                Portal de Acceso Universitario
              </h1>
              <p className="text-xs text-slate-400">
                Ingresa con tu matrícula, usuario o correo para acceder a tus asignaturas y tu Aula Virtual.
              </p>
            </div>

            {errorMsg && (
              <div className="bg-rose-950/80 border border-rose-800 text-rose-300 p-3.5 rounded-xl text-xs font-semibold text-center">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs flex items-center justify-center gap-2.5 transition-all shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
              </svg>
              <span>Continuar con Google</span>
            </button>

            <div className="relative flex items-center py-0.5">
              <div className="flex-grow border-t border-slate-800" />
              <span className="shrink-0 mx-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                o matrícula institucional
              </span>
              <div className="flex-grow border-t border-slate-800" />
            </div>

            <form onSubmit={handleLogin} className="space-y-4 pt-1 text-xs">
              <div>
                <label className="block text-slate-300 font-bold uppercase tracking-wider mb-1.5">
                  Matrícula o Correo Institucional *
                </label>
                <div className="relative">
                  <IdCard className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={identificador}
                    onChange={e => setIdentificador(e.target.value)}
                    placeholder="carlos.prueba o admin"
                    className="w-full bg-slate-900 border border-slate-700 focus:border-[#0067FF] rounded-xl py-3 pl-10 pr-4 text-white text-xs font-medium placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-slate-300 font-bold uppercase tracking-wider">
                    Contraseña *
                  </label>
                  <Link href="/contacto" className="text-[11px] text-[#0067FF] hover:underline font-semibold">
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-900 border border-slate-700 focus:border-[#0067FF] rounded-xl py-3 pl-10 pr-4 text-white text-xs font-medium placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-400 text-xs">
                  <input
                    type="checkbox"
                    checked={recordarSesion}
                    onChange={e => setRecordarSesion(e.target.checked)}
                    className="accent-[#0067FF] rounded"
                  />
                  <span>Mantener sesión iniciada</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-[#0067FF] hover:bg-[#0052CC] text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#0067FF]/25 hover:scale-102 disabled:opacity-50"
              >
                <LogIn className="w-4 h-4" />
                <span>{loading ? 'Validando acceso...' : 'Acceder al Campus Digital'}</span>
              </button>
            </form>
          </div>

          <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
            ¿Nuevo estudiante o aspirante?{' '}
            <Link href="/auth/register" className="text-[#0067FF] font-bold hover:underline">
              Iniciar registro aquí
            </Link>
          </div>
        </div>

        {/* Columna Derecha: Panel de Información y Respaldo Institucional */}
        <div className="bg-slate-900/90 border-t lg:border-t-0 lg:border-l border-slate-800 p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#0067FF]/10 text-[#0067FF] flex items-center justify-center border border-[#0067FF]/30">
              <GraduationCap className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-white font-display">
                Ecosistema Académico Unificado
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tu cuenta institucional te da acceso directo y seguro tanto a tu panel estudiantil como a tu Aula Virtual.
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Autenticación centralizada sin contraseñas duplicadas.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Registro automático de asistencia y entregas de tareas.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Consulta de historial académico y boleta de calificaciones.</span>
              </div>
            </div>
          </div>

          {/* Selector Discreto de Cuentas de Evaluación */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <button
              type="button"
              onClick={() => setShowDemoCredentials(!showDemoCredentials)}
              className="w-full flex items-center justify-between text-[11px] font-bold text-slate-400 hover:text-slate-200"
            >
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#0067FF]" />
                <span>Credenciales Rápidas de Evaluación</span>
              </span>
              <span>{showDemoCredentials ? '▲' : '▼'}</span>
            </button>

            {showDemoCredentials && (
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-[10px]">
                <button
                  type="button"
                  onClick={() => setCredencialRapida('carlos.prueba', 'Alumno123!')}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-left border border-slate-700 text-slate-300 transition-colors"
                >
                  <p className="font-bold text-white">Estudiante Oficial</p>
                  <p className="text-slate-500 font-mono">carlos.prueba</p>
                </button>
                <button
                  type="button"
                  onClick={() => setCredencialRapida('admin', 'AdminPassword123!')}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-left border border-slate-700 text-slate-300 transition-colors"
                >
                  <p className="font-bold text-white">Administrador</p>
                  <p className="text-slate-500 font-mono">admin</p>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
