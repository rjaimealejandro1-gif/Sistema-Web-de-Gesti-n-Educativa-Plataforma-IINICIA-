'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { IntegrationOrbit } from './IntegrationOrbit';

export function IntegrationSection() {
  return (
    <section id="ecosistema" className="py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-8">
        
        {/* Left Column: Text & CTA */}
        <div className="mx-auto flex max-w-lg flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.16em] text-slate-800 bg-slate-100 px-3.5 py-1 rounded-full border border-slate-300">
            <Cpu className="w-3.5 h-3.5 text-slate-700" />
            Experiencia Estudiantil
          </span>

          <h2 className="text-balance text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl text-slate-900 font-display">
            Todo tu aprendizaje.
            <br />
            <span className="text-slate-700">En un solo lugar.</span>
          </h2>

          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
            Accede a tus clases, materiales de estudio, seguimiento docente, calificaciones y certificados oficiales desde una sola plataforma intuitiva.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <Link
              href="/admisiones"
              className="eps-btn eps-btn-primary px-6 py-3.5 text-sm font-bold gap-2 rounded-xl"
            >
              <span>Conocer Admisiones</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/cursos"
              className="eps-btn eps-btn-secondary px-6 py-3.5 text-sm font-bold rounded-xl"
            >
              Explorar Programas
            </Link>
          </div>
        </div>

        {/* Right Column: Orbit Component */}
        <div className="w-full">
          <IntegrationOrbit />
        </div>

      </div>
    </section>
  );
}
