'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { syncSupabaseUserApi, setApiAuthToken } from '@/lib/api';
import { Loader2, ShieldCheck, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function AuthCallbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'error'>('loading');
  const [message, setMessage] = useState('Verificando tu cuenta de Google...');

  useEffect(() => {
    async function handleOAuthCallback() {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error || !session?.user?.email) {
          throw new Error(error?.message || 'No se pudo completar el inicio de sesión con Google.');
        }

        const supaUser = session.user;
        const email = supaUser.email!;
        const fullName =
          supaUser.user_metadata?.full_name ||
          supaUser.user_metadata?.name ||
          email.split('@')[0];

        setMessage('Sincronizando expediente institucional...');
        const synced = await syncSupabaseUserApi({
          email,
          full_name: fullName,
          provider: 'google',
          supabase_id: supaUser.id,
          access_token: session.access_token,
        });

        // Establecer cookie segura HttpOnly en Next.js
        setApiAuthToken(synced.token);
        await fetch('/api/auth/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user: synced.user, token: synced.token }),
        });

        // Si ya está aprobado en Moodle, va al dashboard de estudiante
        if (synced.user.role === 'estudiante') {
          window.location.href = '/dashboard/estudiante';
          return;
        }
        if (synced.user.role === 'administrador') {
          window.location.href = '/dashboard/admin';
          return;
        }

        // Si ya subió su PDF y está en revisión, va a su panel de aspirante
        if (synced.application) {
          window.location.href = '/dashboard/aspirante';
          return;
        }

        // Si es nuevo usuario de Google sin documento PDF aún, lo llevamos directo al paso 3 (subida de PDF)
        router.replace(
          `/auth/register?step=document&email=${encodeURIComponent(email)}&name=${encodeURIComponent(fullName)}&provider=google`
        );
      } catch (err: any) {
        setStatus('error');
        setMessage(err.message || 'Ocurrió un error al autenticar con Google.');
      }
    }

    handleOAuthCallback();
  }, [router]);

  return (
    <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-xl text-center space-y-5">
        {status === 'loading' ? (
          <>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <h1 className="text-xl font-black text-slate-900 font-display">
              Autenticación Segura IINICIA
            </h1>
            <p className="text-sm text-slate-600">{message}</p>
            <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full font-semibold">
              <ShieldCheck className="w-4 h-4" /> Acceso seguro verificado
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-black text-slate-900 font-display">
              No se pudo completar el acceso
            </h1>
            <p className="text-sm text-red-600">{message}</p>
            <Link
              href="/auth/register"
              className="inline-block px-6 py-3 rounded-xl bg-[#070F26] text-white font-bold text-sm hover:bg-blue-700 transition-colors"
            >
              Volver al Registro
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
