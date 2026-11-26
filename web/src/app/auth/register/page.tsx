'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth-context';
import { submitAdmissionApplicationApi } from '@/lib/api';
import {
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Loader2,
  RefreshCw,
  FileText,
  UploadCloud,
  AlertCircle,
  Check,
  FileCheck2,
} from 'lucide-react';

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setAuthenticatedSession } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [provider, setProvider] = useState<'email_otp' | 'google'>('email_otp');

  // Paso 1: Datos de cuenta
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);

  // Paso 2: Código OTP de Supabase (6 dígitos)
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpSentInfo, setOtpSentInfo] = useState('');

  // Paso 3: Documento PDF (Promedio de universidad o Credencial)
  const [documentType, setDocumentType] = useState<'promedio_universidad' | 'credencial_vigente'>('promedio_universidad');
  const [pdfFileName, setPdfFileName] = useState('');
  const [pdfSizeKb, setPdfSizeKb] = useState(0);
  const [pdfBase64, setPdfBase64] = useState('');

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Si el usuario viene redirigido desde Google OAuth (/auth/callback), saltar al paso 3 (subida de PDF)
  useEffect(() => {
    const paramStep = searchParams.get('step');
    const paramEmail = searchParams.get('email');
    const paramName = searchParams.get('name');
    const paramProvider = searchParams.get('provider');

    if (paramStep === 'document' && paramEmail) {
      setEmail(paramEmail);
      if (paramName) setFullName(paramName);
      if (paramProvider === 'google') setProvider('google');
      setStep(3);
    }
  }, [searchParams]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => setResendCooldown((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleGoogleSignIn = async () => {
    setError('');
    setIsLoading(true);
    try {
      const redirectTo = `${window.location.origin}/auth/callback`;
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: { access_type: 'offline', prompt: 'consent' },
        },
      });
      if (oauthErr) throw oauthErr;
    } catch (err: any) {
      setError(
        err.message ||
          'No se pudo iniciar sesión con Google en este momento. Intenta con tu correo electrónico.'
      );
      setIsLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError('Por favor completa tu nombre, correo electrónico y contraseña.');
      return;
    }
    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres (ej. Alumno123!).');
      return;
    }
    if (!acceptTerms) {
      setError('Debes aceptar el Aviso de Privacidad y Reglamento Institucional.');
      return;
    }

    setIsLoading(true);
    try {
      // Envío de código OTP real mediante Supabase Auth
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: email.trim().toLowerCase(),
        options: {
          shouldCreateUser: true,
          data: {
            full_name: fullName.trim(),
            name: fullName.trim(),
            phone: phone.trim(),
            role: 'aspirante',
          },
        },
      });

      if (otpError) {
        throw otpError;
      }

      setOtpSentInfo(`Hemos enviado un código de verificación de 6 dígitos a ${email.trim().toLowerCase()}.`);
      setResendCooldown(60);
      setStep(2);
      setTimeout(() => otpRefs.current[0]?.focus(), 120);
    } catch (err: any) {
      setError(
        `No pudimos enviar el código de verificación al correo (${err.message || 'error temporal'}). Intenta nuevamente.`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const updated = [...otpDigits];
    updated[index] = clean;
    setOtpDigits(updated);
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const updated = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) updated[i] = pasted[i];
    setOtpDigits(updated);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const code = otpDigits.join('');
    if (code.length !== 6) {
      setError('Ingresa los 6 dígitos del código enviado a tu correo.');
      return;
    }

    setIsLoading(true);
    try {
      // 1. Verificar código OTP con Supabase (type: 'email')
      let verifyRes = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: code,
        type: 'email',
      });

      // Fallback si Supabase lo clasificó como 'signup'
      if (verifyRes.error) {
        verifyRes = await supabase.auth.verifyOtp({
          email: email.trim().toLowerCase(),
          token: code,
          type: 'signup',
        });
      }

      if (verifyRes.error) {
        throw new Error(verifyRes.error.message || 'Código OTP inválido o expirado.');
      }

      // Identidad verificada -> avanzar al Paso 3 (Subida de PDF)
      setStep(3);
    } catch (err: any) {
      setError(err.message || 'El código ingresado es incorrecto o ya expiró.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setError('');
    setIsLoading(true);
    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: email.trim().toLowerCase(),
        options: { shouldCreateUser: true },
      });
      if (otpError) throw otpError;
      setResendCooldown(60);
      setOtpSentInfo(`Nuevo código enviado a ${email.trim().toLowerCase()}. Revisa tu bandeja o spam.`);
    } catch (err: any) {
      setError(err.message || 'No se pudo reenviar el código.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePdfSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Solo se permiten documentos en formato PDF (.pdf).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('El documento PDF supera el límite de 5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPdfBase64(result);
      setPdfFileName(file.name);
      setPdfSizeKb(Math.max(1, Math.round(file.size / 1024)));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!pdfBase64) {
      setError('Debes subir tu documento en formato PDF (Promedio de universidad o Credencial) para evaluar tu candidatura.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await submitAdmissionApplicationApi({
        full_name: fullName.trim() || email.split('@')[0],
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password: password || 'Alumno123!',
        document_type: documentType,
        program_name: 'Selección habilitada tras aprobación del Administrador',
        pdf_base64: pdfBase64,
        pdf_filename: pdfFileName,
        provider,
      });

      await setAuthenticatedSession(
        {
          id: String(res.user.id),
          email: res.user.email,
          full_name: res.user.full_name,
          role: 'aspirante',
          phone: res.user.phone,
          created_at: new Date().toISOString(),
        },
        res.token
      );

      router.push('/dashboard/aspirante');
    } catch (err: any) {
      setError(err.message || 'No se pudo enviar tu solicitud de admisión.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Encabezado */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center bg-[#070F26] px-6 py-3 rounded-2xl shadow-lg">
            <Image
              src="/logo/logo.png"
              alt="IINICIA"
              width={150}
              height={40}
              className="h-9 w-auto object-contain"
              priority
            />
          </div>
          <h1 className="text-3xl font-black text-slate-900 font-display tracking-tight">
            Registro y Evaluación de Candidatos
          </h1>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Verifica tu identidad con Google o mediante un código a tu correo y adjunta tu documento académico en PDF para evaluación.
          </p>
        </div>

        {/* Stepper de 3 Pasos */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="grid grid-cols-3 gap-2">
            {[
              { n: 1, label: '1. Cuenta / Google' },
              { n: 2, label: '2. Código Email' },
              { n: 3, label: '3. Documento PDF' },
            ].map((item) => {
              const done = step > item.n;
              const current = step === item.n;
              return (
                <div
                  key={item.n}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                    current
                      ? 'bg-[#070F26] text-white shadow-sm'
                      : done
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-50 text-slate-400'
                  }`}
                >
                  {done ? <Check className="w-4 h-4 shrink-0" /> : null}
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tarjeta Principal */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl p-6 sm:p-10 space-y-6">
          {error && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* ================= PASO 1 ================= */}
          {step === 1 && (
            <div className="space-y-6">
              {/* Botón de Google OAuth con Supabase */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl border-2 border-slate-200 hover:border-blue-500 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm flex items-center justify-center gap-3 transition-all shadow-xs disabled:opacity-60"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                </svg>
                <span>Continuar con Google</span>
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-200" />
                <span className="shrink-0 mx-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  o regístrate con tu correo electrónico
                </span>
                <div className="flex-grow border-t border-slate-200" />
              </div>

              <form onSubmit={handleSendOtp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Nombre Completo</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ej. María Fernanda López"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Teléfono</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+52 55 1234 5678"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Correo Electrónico</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu.correo@universidad.edu.mx"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Contraseña para tu cuenta y Moodle (mín. 8 caracteres)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Ej. MiClave2026!"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span>
                    Acepto el Aviso de Privacidad y autorizo la verificación de mi documento académico por el Comité de Admisiones IINICIA.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-[#070F26] hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-60"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>Enviar Código de Verificación por Correo</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* ================= PASO 2: OTP SUPABASE ================= */}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl font-black text-slate-900 font-display">
                  Verifica tu Correo Electrónico
                </h2>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  {otpSentInfo || `Ingresa el código de 6 dígitos enviado a ${email}.`}
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3" onPaste={handleOtpPaste}>
                {otpDigits.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      otpRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !otpDigits[i] && i > 0) {
                        otpRefs.current[i - 1]?.focus();
                      }
                    }}
                    className="w-11 h-14 sm:w-13 sm:h-16 text-center text-2xl font-black text-slate-900 border-2 border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 rounded-xl outline-none transition-all"
                  />
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs flex items-center gap-1.5 hover:bg-slate-50"
                >
                  <ArrowLeft className="w-4 h-4" /> Cambiar correo
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-8 py-3 rounded-xl bg-[#070F26] hover:bg-blue-700 text-white font-bold text-sm flex items-center gap-2 shadow-lg disabled:opacity-60"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>Verificar Identidad y Continuar</span>
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  disabled={resendCooldown > 0 || isLoading}
                  onClick={handleResendOtp}
                  className="text-xs font-bold text-blue-700 hover:underline disabled:text-slate-400 inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {resendCooldown > 0
                    ? `Reenviar código en ${resendCooldown}s`
                    : '¿No recibiste el correo? Reenviar código OTP'}
                </button>
              </div>
            </form>
          )}

          {/* ================= PASO 3: SUBIDA DE PDF PARA ADMIN ================= */}
          {step === 3 && (
            <form onSubmit={handleSubmitApplication} className="space-y-6">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  Identidad verificada correctamente ({email}). Ahora sube tu comprobante en PDF para que el Administrador apruebe tu alta en Moodle.
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  1. Selecciona el tipo de documento que adjuntarás
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDocumentType('promedio_universidad')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      documentType === 'promedio_universidad'
                        ? 'border-blue-600 bg-blue-50/70'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-sm font-black text-slate-900">Promedio de Universidad</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Kardex, historial académico o constancia de promedio oficial en PDF.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocumentType('credencial_vigente')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      documentType === 'credencial_vigente'
                        ? 'border-blue-600 bg-blue-50/70'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-sm font-black text-slate-900">Credencial Universitaria</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Credencial de estudiante vigente o identificación oficial en PDF.
                    </p>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  2. Sube tu archivo en formato PDF (Máximo 5 MB)
                </label>
                <label className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl cursor-pointer bg-slate-50 hover:bg-blue-50/30 transition-all p-6 text-center">
                  {pdfFileName ? (
                    <div className="space-y-2">
                      <FileCheck2 className="w-10 h-10 text-emerald-600 mx-auto" />
                      <p className="text-sm font-bold text-slate-900">{pdfFileName}</p>
                      <p className="text-xs text-emerald-700 font-semibold">
                        Archivo PDF válido ({pdfSizeKb} KB) — Clic para cambiar
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <UploadCloud className="w-10 h-10 text-blue-600 mx-auto" />
                      <p className="text-sm font-bold text-slate-800">
                        Haz clic para seleccionar tu documento PDF
                      </p>
                      <p className="text-xs text-slate-500">
                        Solo archivos en formato PDF (máx. 5 MB)
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handlePdfSelect}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">¿Qué sucede después?</strong> Nuestro equipo de admisiones revisará tu documento. En cuanto seas aprobado, activaremos tu acceso al Aula Virtual y podrás elegir tus cursos.
                </span>
              </div>

              <button
                type="submit"
                disabled={isLoading || !pdfBase64}
                className="w-full py-3.5 rounded-xl bg-[#070F26] hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Enviar Documento a Revisión del Administrador</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-slate-500">
          ¿Ya tienes una cuenta aprobada?{' '}
          <Link href="/auth/login" className="font-bold text-blue-700 hover:underline">
            Iniciar Sesión Institucional
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-500 text-sm">Cargando registro...</div>}>
      <RegisterFormContent />
    </Suspense>
  );
}
