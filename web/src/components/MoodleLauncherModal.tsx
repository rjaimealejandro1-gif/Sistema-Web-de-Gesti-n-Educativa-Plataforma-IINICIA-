'use client';

import React, { useState } from 'react';
import { ExternalLink, X, CheckCircle, Shield, BookOpen } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

interface MoodleLauncherModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle?: string;
  moodleCourseId?: number;
  initialTab?: 'moodle' | 'buzon';
}

export const MoodleLauncherModal: React.FC<MoodleLauncherModalProps> = ({
  isOpen,
  onClose,
  courseTitle = 'Aula Virtual IINICIA',
  moodleCourseId,
  initialTab = 'moodle',
}) => {
  const { user, getMoodleLaunchUrl } = useAuth();
  const [redirecting, setRedirecting] = useState(false);

  if (!isOpen) return null;

  const launchUrl = getMoodleLaunchUrl(moodleCourseId);

  const handleLaunch = () => {
    setRedirecting(true);
    setTimeout(() => {
      window.open(launchUrl, '_blank');
      setRedirecting(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0A1128] border border-slate-800 rounded-3xl max-w-md w-full p-6 text-white shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-xl hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#0052CC]/20 border border-[#0052CC]/40 flex items-center justify-center text-[#0284C7] font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-black text-[#00C853] uppercase tracking-wider block">
              Campus Virtual Oficial
            </span>
            <h3 className="text-lg font-black text-white">Ingreso a tu Aula Virtual</h3>
          </div>
        </div>

        <div className="bg-[#060B1E] rounded-2xl p-4 mb-5 border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Estudiante:</span>
            <span className="font-bold text-white">{user?.full_name || 'Estudiante IINICIA'}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Programa Destino:</span>
            <span className="font-bold text-[#0284C7] truncate max-w-[200px]" title={courseTitle}>
              {courseTitle}
            </span>
          </div>
        </div>

        <div className="space-y-2.5 text-xs text-slate-300 mb-6">
          <div className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#00C853] shrink-0 mt-0.5" />
            <span>Acceso seguro directo sin reingresar contraseña.</span>
          </div>
          <div className="flex items-start gap-2">
            <Shield className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
            <span>Sincronización en tiempo real de tareas, actividades y calificaciones.</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 font-bold text-xs transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleLaunch}
            disabled={redirecting}
            className="flex-1 py-3 px-4 rounded-full bg-[#0052CC] hover:bg-[#003B99] text-white font-extrabold flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#0052CC]/30 text-xs disabled:opacity-50 uppercase tracking-wider"
          >
            {redirecting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Ingresando...</span>
              </>
            ) : (
              <>
                <span>Entrar a Clase</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
