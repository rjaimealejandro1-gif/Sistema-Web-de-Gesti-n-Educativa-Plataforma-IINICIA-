'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/lib/auth-context';
import { RoleBadge } from '@/components/RoleBadge';
import {
  getAdminAdmissionsApi,
  approveAdmissionApi,
  rejectAdmissionApi,
  fetchAdmissionPdfBlobUrl,
  AdmissionRecordDTO,
} from '@/lib/api';
import {
  ShieldCheck,
  Users,
  BookOpen,
  PlusCircle,
  Database,
  CheckCircle2,
  XCircle,
  ExternalLink,
  FileText,
  Clock,
  RefreshCw,
  Loader2,
  UserCheck,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { user, courses, addCourse, getMoodleLaunchUrl } = useAuth();

  const [admissions, setAdmissions] = useState<AdmissionRecordDTO[]>([]);
  const [loadingAdmissions, setLoadingAdmissions] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Create course modal state
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [category, setCategory] = useState('Diplomado');
  const [duration, setDuration] = useState(120);
  const [price, setPrice] = useState(350);
  const [moodleId, setMoodleId] = useState(5);
  const [description, setDescription] = useState('');

  const loadAdmissions = useCallback(async () => {
    setLoadingAdmissions(true);
    const list = await getAdminAdmissionsApi();
    setAdmissions(list);
    setLoadingAdmissions(false);
  }, []);

  useEffect(() => {
    loadAdmissions();
  }, [loadAdmissions]);

  const handleOpenPdf = async (id: string) => {
    try {
      const blobUrl = await fetchAdmissionPdfBlobUrl(id);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
    } catch (err: any) {
      setActionMsg({ type: 'err', text: err.message || 'No se pudo abrir el PDF.' });
    }
  };

  const handleApprove = async (app: AdmissionRecordDTO) => {
    setProcessingId(app.id);
    setActionMsg(null);
    try {
      const res = await approveAdmissionApi(
        app.id,
        'Documentación validada por el Administrador. Cuenta dada de alta automáticamente en Moodle 4.5.'
      );
      setActionMsg({
        type: 'ok',
        text: `✅ ${app.full_name} aprobado y dado de alta en Moodle (ID #${res.moodle_user?.id || 'sync'}). Ya puede elegir su curso.`,
      });
      await loadAdmissions();
    } catch (err: any) {
      setActionMsg({ type: 'err', text: err.message || 'Error al aprobar candidato.' });
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (app: AdmissionRecordDTO) => {
    setProcessingId(app.id);
    setActionMsg(null);
    try {
      await rejectAdmissionApi(
        app.id,
        'El documento PDF no cumple con los requisitos de promedio o credencial vigente.'
      );
      setActionMsg({ type: 'ok', text: `Solicitud de ${app.full_name} marcada como rechazada.` });
      await loadAdmissions();
    } catch (err: any) {
      setActionMsg({ type: 'err', text: err.message || 'Error al rechazar candidato.' });
    } finally {
      setProcessingId(null);
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !code) return;

    await addCourse({
      code,
      title,
      description: description || 'Curso oficial IINICIA con integración Moodle.',
      category,
      level: 'Intermedio',
      instructor_name: 'Docente IINICIA',
      image_url: '',
      duration_hours: Number(duration),
      start_date: '2026-11-01',
      end_date: '2027-02-15',
      capacity: 50,
      moodle_course_id: Number(moodleId),
      status: 'activo',
      price: Number(price),
      is_featured: true,
    });

    setShowAddCourseModal(false);
    setTitle('');
    setCode('');
    setDescription('');
  };

  const pendingCount = admissions.filter((a) => a.status === 'pendiente').length;
  const approvedCount = admissions.filter((a) => a.status === 'aprobado').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 bg-[#0A1128] min-h-screen text-slate-100">
      {/* Header */}
      <div className="bg-[#060B1E] border border-blue-500/30 p-8 rounded-3xl space-y-4 shadow-2xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <RoleBadge role="administrador" />
              <span className="text-xs text-blue-300 font-semibold">Dirección Académica</span>
            </div>
            <h1 className="text-3xl font-black text-white font-display">
              Consola de Administración Institucional
            </h1>
            <p className="text-slate-300 text-sm">
              Bienvenido, <strong className="text-white">{user?.full_name}</strong>. Evalúa documentos de candidatos para activar su ingreso al Aula Virtual y administra la oferta académica.
            </p>
          </div>

          <button
            onClick={() => setShowAddCourseModal(true)}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Crear Curso en Moodle</span>
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#060B1E] border border-slate-800 p-6 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
            <span>Candidatos Pendientes</span>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-3xl font-black text-amber-400">{pendingCount}</p>
          <p className="text-[11px] text-slate-400">Esperando validación de PDF</p>
        </div>

        <div className="bg-[#060B1E] border border-slate-800 p-6 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
            <span>Aprobados en Moodle</span>
            <UserCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-black text-emerald-400">{approvedCount}</p>
          <p className="text-[11px] text-slate-400">Alta automática completada</p>
        </div>

        <div className="bg-[#060B1E] border border-slate-800 p-6 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
            <span>Cursos Activos</span>
            <BookOpen className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-3xl font-black text-white">{courses.length}</p>
          <p className="text-[11px] text-slate-400">Disponibles en el Campus</p>
        </div>

        <div className="bg-[#060B1E] border border-slate-800 p-6 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
            <span>Estado del Campus</span>
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
          </div>
          <p className="text-2xl font-black text-cyan-400">Operativo</p>
          <p className="text-[11px] text-slate-400">Acceso institucional verificado</p>
        </div>
      </div>

      {/* SECCIÓN PRINCIPAL: EVALUACIÓN DE CANDIDATOS (PDF -> MOODLE) */}
      <div className="bg-[#060B1E] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2 font-display">
              <Users className="w-6 h-6 text-amber-400" />
              Evaluación de Candidatos y Documentos PDF
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Revisa el PDF (Promedio de universidad o Credencial) de cada aspirante. Al aprobarlo, se crea su cuenta automáticamente en el Aula Virtual.
            </p>
          </div>
          <button
            onClick={loadAdmissions}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingAdmissions ? 'animate-spin' : ''}`} />
            Actualizar lista
          </button>
        </div>

        {actionMsg && (
          <div
            className={`p-4 rounded-2xl text-xs font-bold border ${
              actionMsg.type === 'ok'
                ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300'
                : 'bg-rose-950/60 border-rose-700 text-rose-300'
            }`}
          >
            {actionMsg.text}
          </div>
        )}

        {loadingAdmissions ? (
          <div className="py-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" /> Cargando solicitudes de admisión...
          </div>
        ) : admissions.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-slate-800 rounded-2xl space-y-2">
            <FileText className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm font-bold text-slate-300">No hay solicitudes con PDF pendientes todavía</p>
            <p className="text-xs text-slate-500">
              Cuando un aspirante se registre y suba su Promedio o Credencial en PDF, aparecerá aquí para tu aprobación.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Candidato</th>
                  <th className="py-3 px-4">Documento PDF</th>
                  <th className="py-3 px-4">Estado</th>
                  <th className="py-3 px-4 text-right">Decisión del Administrador</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {admissions.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-4 px-4">
                      <p className="font-bold text-white text-sm">{app.full_name}</p>
                      <p className="text-slate-400">{app.email}</p>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                        Usuario: {app.username} • Vía: {app.provider}
                      </p>
                    </td>
                    <td className="py-4 px-4 space-y-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-950 text-blue-300 border border-blue-800 font-bold text-[10px]">
                        {app.document_type === 'credencial_vigente'
                          ? 'Credencial Universitaria'
                          : 'Promedio de Universidad'}
                      </span>
                      <div>
                        <button
                          onClick={() => handleOpenPdf(app.id)}
                          className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-bold underline"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Ver PDF ({app.pdf_size_kb} KB)</span>
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {app.status === 'pendiente' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-700 font-bold text-[11px]">
                          <Clock className="w-3 h-3" /> En Revisión
                        </span>
                      )}
                      {app.status === 'aprobado' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700 font-bold text-[11px]">
                          <CheckCircle2 className="w-3 h-3" /> Aprobado (Moodle #{app.moodle_user_id})
                        </span>
                      )}
                      {app.status === 'rechazado' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-700 font-bold text-[11px]">
                          <XCircle className="w-3 h-3" /> Rechazado
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right">
                      {app.status === 'pendiente' ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            disabled={processingId === app.id}
                            onClick={() => handleApprove(app)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] inline-flex items-center gap-1.5 shadow-md disabled:opacity-50"
                          >
                            {processingId === app.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            )}
                            <span>Aprobar y Alta Moodle</span>
                          </button>
                          <button
                            disabled={processingId === app.id}
                            onClick={() => handleReject(app)}
                            className="px-3.5 py-2 rounded-xl bg-rose-900/70 hover:bg-rose-800 text-rose-200 border border-rose-700 font-bold text-[11px] inline-flex items-center gap-1 disabled:opacity-50"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Rechazar</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-500 italic">Dictaminado</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Catálogo de Cursos Sincronizados */}
      <div className="bg-[#060B1E] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-400" />
            Programas Activos en el Campus
          </h2>
          <a
            href={getMoodleLaunchUrl()}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-cyan-400 hover:underline inline-flex items-center gap-1"
          >
            Ir al Panel Moodle Directo <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Código</th>
                <th className="py-3 px-4">Programa</th>
                <th className="py-3 px-4">ID Moodle</th>
                <th className="py-3 px-4">Categoría</th>
                <th className="py-3 px-4 text-right">Acción Moodle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-blue-300">{c.code}</td>
                  <td className="py-3 px-4 font-semibold text-white">{c.title}</td>
                  <td className="py-3 px-4 font-mono text-cyan-400 font-bold">#{c.moodle_course_id}</td>
                  <td className="py-3 px-4">{c.category}</td>
                  <td className="py-3 px-4 text-right">
                    <a
                      href={getMoodleLaunchUrl(c.moodle_course_id)}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white hover:bg-blue-500 text-[11px] font-bold inline-flex items-center gap-1 shadow-md"
                    >
                      <span>Abrir en Moodle</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE COURSE MODAL */}
      {showAddCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0A1128] border border-slate-800 rounded-3xl max-w-lg w-full p-6 text-white space-y-5 shadow-2xl">
            <h3 className="text-xl font-extrabold text-white">Crear Nuevo Curso en Moodle</h3>
            <form onSubmit={handleCreateCourse} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Código del Curso</label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="WEB-102"
                    className="w-full bg-[#060B1E] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Moodle Course ID</label>
                  <input
                    type="number"
                    required
                    value={moodleId}
                    onChange={(e) => setMoodleId(Number(e.target.value))}
                    className="w-full bg-[#060B1E] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Nombre del Programa</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Especialización en Ciencia de Datos"
                  className="w-full bg-[#060B1E] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Descripción</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-[#060B1E] border border-slate-800 rounded-xl p-2.5 text-white outline-none resize-none"
                />
              </div>
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddCourseModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold uppercase tracking-wider"
                >
                  Guardar Curso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
