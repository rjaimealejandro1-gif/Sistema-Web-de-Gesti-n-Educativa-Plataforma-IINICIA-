'use client';

import React, { useState } from 'react';
import {
  Database,
  Cloud,
  Video,
  Code2,
  QrCode,
  KeyRound,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

interface TechNode {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  positionClass: string;
  status: string;
}

export function IntegrationOrbit() {
  const [activeNode, setActiveNode] = useState<TechNode | null>(null);

  const nodes: TechNode[] = [
    {
      id: 'expediente',
      name: 'Expediente Digital',
      category: 'Historial y Calificaciones',
      icon: <Database className="w-5 h-5 text-emerald-500" />,
      positionClass: 'top-2 left-1/2 -translate-x-1/2',
      status: 'Actualización en Tiempo Real',
    },
    {
      id: 'recursos',
      name: 'Biblioteca Digital',
      category: 'Materiales y Entregas',
      icon: <Cloud className="w-5 h-5 text-blue-500" />,
      positionClass: 'top-1/4 right-3',
      status: 'Acceso 24/7 desde cualquier lugar',
    },
    {
      id: 'clases',
      name: 'Sesiones en Vivo',
      category: 'Aulas Interactivas',
      icon: <Video className="w-5 h-5 text-indigo-500" />,
      positionClass: 'bottom-1/4 right-3',
      status: 'Acompañamiento Docente',
    },
    {
      id: 'seguimiento',
      name: 'Tutoría Académica',
      category: 'Avance Personalizado',
      icon: <Code2 className="w-5 h-5 text-[#FF7A00]" />,
      positionClass: 'bottom-2 left-1/2 -translate-x-1/2',
      status: 'Seguimiento de Rendimiento',
    },
    {
      id: 'qr',
      name: 'Certificación QR',
      category: 'Acreditación Oficial',
      icon: <QrCode className="w-5 h-5 text-amber-500" />,
      positionClass: 'bottom-1/4 left-3',
      status: 'Validez Institucional Verificable',
    },
    {
      id: 'acceso',
      name: 'Acceso Unificado',
      category: 'Tu Cuenta Universitaria',
      icon: <KeyRound className="w-5 h-5 text-cyan-500" />,
      positionClass: 'top-1/4 left-3',
      status: 'Portal y Aula Virtual Integrados',
    },
  ];

  return (
    <div className="relative w-full max-w-[500px] h-[480px] sm:h-[520px] mx-auto flex items-center justify-center">
      {/* Outer subtle orbit ring */}
      <div className="absolute w-[380px] h-[380px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-slate-300 pointer-events-none" />

      {/* Middle rotating orbit ring */}
      <div className="absolute w-[280px] h-[280px] sm:w-[330px] sm:h-[330px] rounded-full border border-dashed border-slate-300 orbit-ring pointer-events-none" />

      {/* Central Core: Campus IINICIA */}
      <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-white border-2 border-slate-200 shadow-xl flex flex-col items-center justify-center p-3 text-center transition-transform hover:scale-105 group">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#070F26] font-black text-xl mb-1 shadow-inner">
          I
        </div>
        <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
          IINICIA
        </span>
        <span className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5 mt-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Campus Activo
        </span>
      </div>

      {/* Orbiting Tech Nodes */}
      {nodes.map(node => (
        <div
          key={node.id}
          onMouseEnter={() => setActiveNode(node)}
          onMouseLeave={() => setActiveNode(null)}
          className={`absolute ${node.positionClass} z-20 group cursor-pointer transition-transform hover:scale-110`}
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white border border-slate-200 shadow-md flex items-center justify-center transition-all group-hover:border-[#0067FF] group-hover:shadow-[#0067FF]/20">
            {node.icon}
          </div>

          {/* Label under node */}
          <span className="block text-center mt-1 text-[10px] font-bold text-slate-600 whitespace-nowrap bg-white px-2 py-0.5 rounded-full border border-slate-200 shadow-xs">
            {node.name.split(' ')[0]}
          </span>
        </div>
      ))}

      {/* Active Node Info Panel (floating below core) */}
      <div className="absolute -bottom-4 z-30 w-full max-w-xs bg-white border border-slate-200 rounded-2xl p-3 shadow-lg text-center transition-all">
        {activeNode ? (
          <div>
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-900">
              <CheckCircle className="w-3.5 h-3.5 text-[#0067FF]" />
              <span>{activeNode.name}</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">{activeNode.status}</p>
          </div>
        ) : (
          <p className="text-[11px] text-slate-500 font-medium">
            Pasa el cursor por las herramientas para ver la sincronización en vivo
          </p>
        )}
      </div>
    </div>
  );
}
