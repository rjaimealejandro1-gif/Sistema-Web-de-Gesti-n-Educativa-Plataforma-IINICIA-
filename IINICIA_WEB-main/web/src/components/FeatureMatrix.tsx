'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  GraduationCap,
  ShieldCheck,
  FolderPlus,
  Sparkles,
  ArrowUpRight,
  Laptop,
  CheckCircle2
} from 'lucide-react';

export function FeatureMatrix() {
  const features = [
    {
      icon: <Laptop className="w-6 h-6 text-slate-800" />,
      tag: 'Aula Virtual',
      title: 'Campus Digital Interactivo',
      description: 'Acceso unificado con 1 solo clic. Sin contraseñas duplicadas, con foros, cuestionarios dinámicos y calificaciones en tiempo real.',
      points: ['Single Sign-On Automático', 'Sincronización de Calificaciones', 'App Móvil Compatible']
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-slate-800" />,
      tag: 'Validez Legal',
      title: 'Titulaciones con Verificación QR',
      description: 'Cada certificado y diploma incluye un hash criptográfico verificable por empleadores e instituciones en cualquier parte del mundo.',
      points: ['Validación Inmutable', 'Insignias Digitales OpenBadges', 'Formato PDF de Alta Resolución']
    },
    {
      icon: <FolderPlus className="w-6 h-6 text-slate-800" />,
      tag: 'Entrega Segura',
      title: 'Buzón Digital por Curso',
      description: 'Entrega tareas, proyectos modulares y tesis directamente dentro del aula virtual con respaldo automático en almacenamiento cloud.',
      points: ['Soporte para PDF, DOCX, ZIP', 'Comprobante de Entrega Digital', 'Sin Límite de Intentos']
    },
    {
      icon: <Sparkles className="w-6 h-6 text-slate-800" />,
      tag: 'Tecnología Predictiva',
      title: 'Acompañamiento y Tutoría Activa',
      description: 'Docentes especialistas y modelos analíticos que detectan dudas a tiempo para garantizar tu titulación exitosa sin rezagos.',
      points: ['Retroalimentación Continua', 'Sesiones Síncronas Grabadas', 'Tasa de Titulación del 98.4%']
    }
  ];

  return (
    <section className="py-20 bg-slate-100 border-y border-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider border border-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" /> Innovación Académica
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-display">
            Diseñado para la excelencia educativa.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Combinamos una infraestructura tecnológica moderna con el respaldo de una comunidad académica internacional.
          </p>
        </div>

        {/* Feature Cards Grid with Interactive Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="tiago-glow-card flex flex-col justify-between group hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-[#0067FF]/15 transition-all duration-300"
            >
              <div className="tiago-glow-inner p-6 flex flex-col justify-between bg-white h-full space-y-6 border border-transparent group-hover:border-[#0067FF]/30 transition-colors duration-300">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-300 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#0067FF] group-hover:border-[#0067FF] group-hover:text-white shadow-2xs transition-all duration-300">
                    <div className="group-hover:text-white transition-colors duration-300">
                      {item.icon}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#0067FF] transition-colors duration-300">
                      {item.tag}
                    </span>
                    <h3 className="text-lg font-black text-slate-900 mt-1 group-hover:text-[#0067FF] transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  {item.points.map((p, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-600 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-800 group-hover:text-[#0067FF] shrink-0 transition-colors duration-300" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeatureMatrix;
