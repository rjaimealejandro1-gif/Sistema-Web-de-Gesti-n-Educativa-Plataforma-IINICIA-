'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Award,
  CheckCircle2,
  BookOpen,
  QrCode,
  ShieldCheck,
  ExternalLink,
  Flame,
  Sparkles
} from 'lucide-react';
import { AnimatedButton } from './AnimatedButton';

interface CardSceneProps {
  onOpenModal?: (tab: 'moodle' | 'buzon', title: string) => void;
}

export function CardScene({ onOpenModal }: CardSceneProps) {
  return (
    <div className="relative w-full max-w-xl mx-auto lg:max-w-none lg:h-[580px] flex items-center justify-center pt-8 lg:pt-0">
      {/* Main Container with subtle 3D perspective */}
      <div className="relative w-full max-w-[500px] space-y-5">
        
        {/* Floating Card 1: Official University Diploma / Certificate with Official Logo */}
        <div className="animate-float-slow bg-white border border-slate-300 rounded-3xl p-5 shadow-lg shadow-slate-900/5 relative z-20 transition-all hover:shadow-xl hover:border-slate-400">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-slate-300 bg-white p-1 shadow-xs shrink-0 flex items-center justify-center">
                <Image
                  src="/logo/logo.jpg"
                  alt="Sello Oficial IINICIA"
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                    Acreditación Oficial
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-[#FF7A00]">
                    <Flame className="w-3 h-3 fill-current" />
                    Validez QR
                  </span>
                </div>
                <h4 className="text-base font-black text-slate-900 mt-1">
                  Certificado de Grado IINICIA
                </h4>
              </div>
            </div>

            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shadow-2xs">
              <QrCode className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
            <span className="font-mono text-[11px] text-slate-500 font-bold">
              ID: IINICIA-2026-VERIFIED
            </span>
            <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Aprobado con Mención
            </span>
          </div>
        </div>

        {/* Floating Card 2: Live Active Master Course (Tiagoadag Gray Glow Wrapper) */}
        <div className="tiago-glow-card animate-float-delayed z-10">
          <div className="tiago-glow-inner p-6 bg-white space-y-4">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="font-mono text-xs font-black text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-300">
                DIP-IA-01 • Moodle #101
              </span>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                ● Aula Activa 2026
              </span>
            </div>

            <h3 className="text-lg font-black text-slate-900 leading-snug">
              Diplomado en Inteligencia Artificial Aplicada a la Educación
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Evaluación formativa, tutorías personalizadas y seguimiento académico continuo en tu Aula Virtual.
            </p>

            {/* Progress bar in elegant gray tones */}
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium">Progreso del Módulo 3</span>
                <span className="font-black text-slate-900">85% completado</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                <div className="bg-gradient-to-r from-slate-700 to-slate-900 h-full rounded-full transition-all duration-1000" style={{ width: '85%' }} />
              </div>
            </div>

            {/* Interactive buttons */}
            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-800 text-xs border border-slate-300">
                  CV
                </div>
                <div>
                  <span className="font-bold text-slate-900 block leading-tight">Dra. C. Valdés</span>
                  <span className="text-[10px] text-slate-500">Docente Titular</span>
                </div>
              </div>

              <button
                onClick={() => onOpenModal?.('moodle', 'Diplomado en Inteligencia Artificial Aplicada')}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Aula Moodle</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
