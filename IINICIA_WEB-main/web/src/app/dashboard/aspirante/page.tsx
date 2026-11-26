'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { RoleBadge } from '@/components/RoleBadge';
import { fetchAdmissionPdfBlobUrl } from '@/lib/api';
import {
  Clock,
  CheckCircle2,
  XCircle,
  BookOpen,
  ShieldCheck,
  Sparkles,
  FileText,
  RefreshCw,
  ArrowRight,
  Lock,
} from 'lucide-react';

export default function AspiranteDashboardPage() {
  const router = useRouter();
  const { user, role, myAdmission, refreshMyAdmissionStatus } = useAuth();
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    refreshMyAdmissionStatus();
  }, [refreshMyAdmissionStatus]);

  useEffect(() => {
    if (role === 'estudiante') {
      router.replace('/dashboard/estudiante');
    }
  }, [role, router]);

  const handleCheckStatus = async () => {
    setChecking(true);
    await refreshMyAdmissionStatus();
    setChecking(false);
  };

  const handleViewMyPdf = async () => {
    if (!myAdmission?.id) return;
    try {
      const url = await fetchAdmissionPdfBlobUrl(myAdmission.id);
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      // ignore
    }
  };

  const status = myAdmission?.status || 'pendiente';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 min-h-screen">
      {/* Header */}
      <div className="bg-[#070F26] border border-slate-800 p-8 rounded-3xl space-y-4 shadow-xl text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <RoleBadge role="aspirante" />
              <span className="text-xs text-blue-300 font-mono">Folio: {myAdmission?.id || user?.id}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-display">
              Seguimiento de Candidatura Universitaria
            </h1>
            <p className="text-slate-300 text-sm">
              Bienvenido(a), <strong className="text-white">{user?.full_name}</strong>. Aquí puedes consultar el dictamen del Administrador sobre tu documento PDF.
            </p>
          </div>

          <button
            onClick={handleCheckStatus}
            disabled={checking}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
            <span>Verificar si ya fui aprobado</span>
          </button>
        </div>
      </div>

      {/* Estado de la solicitud */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Documento Enviado a Revisión
            </span>
            <h2 className="text-xl font-black text-slate-900">
              {myAdmission?.document_type === 'credencial_vigente'
                ? 'Credencial Universitaria Vigente (PDF)'
                : 'Promedio de Universidad / Kardex Oficial (PDF)'}
            </h2>
            {myAdmission?.pdf_filename && (
              <button
                onClick={handleViewMyPdf}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline pt-1"
              >
                <FileText className="w-4 h-4" />
                Ver archivo subido: {myAdmission.pdf_filename} ({myAdmission.pdf_size_kb} KB)
              </button>
            )}
          </div>

          {status === 'pendiente' && (
            <span className="px-4 py-2 rounded-full bg-amber-50 text-amber-800 font-bold text-xs border border-amber-200 inline-flex items-center gap-1.5 self-start">
              <Clock className="w-4 h-4 text-amber-600 animate-pulse" />
              En revisión por el Administrador
            </span>
          )}
          {status === 'aprobado' && (
            <span className="px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200 inline-flex items-center gap-1.5 self-start">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ¡Aprobado y cuenta activa en el Aula Virtual!
            </span>
          )}
          {status === 'rechazado' && (
            <span className="px-4 py-2 rounded-full bg-rose-50 text-rose-800 font-bold text-xs border border-rose-200 inline-flex items-center gap-1.5 self-start">
              <XCircle className="w-4 h-4 text-rose-600" />
              Solicitud Rechazada
            </span>
          )}
        </div>

        {/* 4 Pasos */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <p className="text-xs font-black text-slate-900">1. Identidad Verificada</p>
            <p className="text-[11px] text-emerald-700">Cuenta confirmada</p>
          </div>
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
            <FileText className="w-6 h-6 text-emerald-600" />
            <p className="text-xs font-black text-slate-900">2. PDF Recibido</p>
            <p className="text-[11px] text-emerald-700">Promedio o Credencial cargado</p>
          </div>
          <div
            className={`p-5 rounded-2xl border space-y-1.5 ${
              status === 'aprobado'
                ? 'bg-emerald-50 border-emerald-200'
                : status === 'rechazado'
                  ? 'bg-rose-50 border-rose-200'
                  : 'bg-amber-50 border-amber-300'
            }`}
          >
            <ShieldCheck
              className={`w-6 h-6 ${
                status === 'aprobado'
                  ? 'text-emerald-600'
                  : status === 'rechazado'
                    ? 'text-rose-600'
                    : 'text-amber-600'
              }`}
            />
            <p className="text-xs font-black text-slate-900">3. Aprobación de Admisión</p>
            <p className="text-[11px] text-slate-600">
              {status === 'aprobado'
                ? 'Cuenta activa en Aula Virtual'
                : status === 'rechazado'
                  ? 'No aprobado'
                  : 'Pendiente del Administrador'}
            </p>
          </div>
          <div
            className={`p-5 rounded-2xl border space-y-1.5 ${
              status === 'aprobado'
                ? 'bg-blue-50 border-blue-200'
                : 'bg-slate-50 border-slate-200 opacity-60'
            }`}
          >
            {status === 'aprobado' ? (
              <Sparkles className="w-6 h-6 text-blue-600" />
            ) : (
              <Lock className="w-6 h-6 text-slate-400" />
            )}
            <p className="text-xs font-black text-slate-900">4. Elegir tu Curso</p>
            <p className="text-[11px] text-slate-500">
              {status === 'aprobado' ? '¡Habilitado!' : 'Bloqueado hasta aprobación'}
            </p>
          </div>
        </div>

        {status === 'rechazado' && (
          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-2">
            <p className="font-bold">Motivo del Administrador:</p>
            <p>{myAdmission?.admin_notes || 'Por favor vuelve a subir un documento PDF legible y vigente.'}</p>
            <Link
              href={`/auth/register?step=document&email=${encodeURIComponent(user?.email || '')}&name=${encodeURIComponent(user?.full_name || '')}`}
              className="inline-flex items-center gap-1.5 font-bold text-rose-700 underline pt-1"
            >
              Subir un nuevo documento PDF <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500 max-w-xl">
            Una vez que el Administrador apruebe tu PDF, activaremos automáticamente tu acceso al <strong>Aula Virtual</strong> y podrás seleccionar los cursos que desees tomar.
          </p>
          <Link
            href="/cursos"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#070F26] hover:bg-blue-700 text-white font-bold text-xs transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>Ver Catálogo de Cursos</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
