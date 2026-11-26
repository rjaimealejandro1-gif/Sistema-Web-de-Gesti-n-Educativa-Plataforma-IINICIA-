'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';
import { RoleBadge } from '@/components/RoleBadge';
import { UserCheck, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function CoordinatorDashboardPage() {
  const { user, applications, updateApplicationStatus } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 bg-[#0A1128] min-h-screen text-slate-100">
      {/* Header */}
      <div className="bg-[#060B1E] border border-blue-800/40 p-8 rounded-3xl space-y-4 shadow-2xl">
        <div className="flex items-center gap-2">
          <RoleBadge role="coordinador" />
          <span className="text-xs text-blue-300 font-mono">ID Coordinación: {user?.id}</span>
        </div>
        <h1 className="text-3xl font-black text-white">Coordinación de Admisiones y Matrícula</h1>
        <p className="text-slate-300 text-sm">Dictamen de solicitudes de admisión, aprobación de aspirantes y asignación de rol Estudiante en Moodle.</p>
      </div>

      {/* Applications List */}
      <div className="bg-[#060B1E] border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#0284C7]" /> Solicitudes de Ingreso Pendientes
          </h2>
          <span className="text-xs text-slate-400 font-mono">Total: {applications.length}</span>
        </div>

        <div className="space-y-4">
          {applications.map(app => (
            <div
              key={app.id}
              className="bg-[#0A1128] border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-[#0052CC]/50 transition-colors shadow-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-mono text-[#0284C7] font-bold">Folio: {app.id}</span>
                  <h3 className="text-base font-bold text-white">{app.program_name}</h3>
                  <p className="text-slate-400 mt-0.5">Fecha de registro: {new Date(app.created_at).toLocaleDateString()}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    app.status === 'admitido'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : app.status === 'rechazado'
                      ? 'bg-rose-950 text-rose-300 border border-rose-800'
                      : 'bg-amber-950 text-amber-300 border border-amber-800'
                  }`}>
                    {app.status === 'admitido' ? 'Aprobado & Matriculado' : app.status === 'rechazado' ? 'Rechazado' : 'Esperando Aprobación'}
                  </span>
                </div>
              </div>

              <div className="bg-[#060B1E] p-4 rounded-xl border border-slate-800 text-xs space-y-2">
                <p className="font-semibold text-white">Detalles del Aspirante:</p>
                <p className="text-slate-300">Solicitud registrada en la plataforma institucional IINICIA. Al aprobar la admisión, el sistema asignará automáticamente el rol de Estudiante en Moodle y lo matriculará en el curso correspondiente.</p>
                {app.notes && <p className="text-slate-400 italic pt-1">Nota: {app.notes}</p>}
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-end pt-2">
                <button
                  onClick={() => updateApplicationStatus(app.id, 'rechazado', 'Solicitud no procedente por políticas institucionales.')}
                  className="px-4 py-2.5 rounded-full bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 font-bold text-xs flex items-center gap-1.5"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Rechazar</span>
                </button>
                <button
                  onClick={() => updateApplicationStatus(app.id, 'admitido', 'Admisión aprobada. Asignado el rol de Estudiante en Moodle.')}
                  className="px-5 py-2.5 rounded-full bg-[#0052CC] hover:bg-[#003B99] text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-[#0052CC]/30 uppercase tracking-wider"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Aprobar Admisión & Asignar Rol Moodle</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
