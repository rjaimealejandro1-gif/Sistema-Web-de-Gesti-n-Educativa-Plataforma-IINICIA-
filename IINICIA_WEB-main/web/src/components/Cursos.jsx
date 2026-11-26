'use client';

import { useEffect, useState } from "react";
import { getCursos } from "@/lib/api";
import { School, ExternalLink } from "lucide-react";

export default function Cursos() {
  const [cursos, setCursos] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCursos()
      .then(setCursos)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="p-6 bg-[#060B1E] border border-slate-800 rounded-2xl text-slate-300 text-sm">
        <p className="font-bold text-white">Consulta de Catálogo Académico</p>
        <p className="text-xs text-slate-400 mt-1">Los programas se están sincronizando con la plataforma institucional.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#0A1128] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#0052CC]/20 border border-[#0052CC]/40 text-[#0284C7] flex items-center justify-center font-bold">
            <School className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-black text-[#00C853] uppercase tracking-wider block">
              Oferta Educativa Vigente
            </span>
            <h2 className="text-xl font-black text-white">Programas y Cursos Oficiales</h2>
          </div>
        </div>
      </div>

      {cursos.length === 0 ? (
        <div className="text-center py-8 text-slate-400 text-xs flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Cargando oferta académica...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cursos.map((curso) => (
            <div
              key={curso.id}
              className="bg-[#060B1E] border border-slate-800 hover:border-[#0052CC] p-6 rounded-2xl space-y-4 transition-colors shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-xs font-bold text-[#0284C7]">
                    Código: {curso.shortname || "WEB-101"}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0052CC]/20 text-[#0284C7] font-bold text-[10px] border border-[#0052CC]/40 uppercase tracking-wider">
                    Certificación Oficial
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">{curso.fullname}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {curso.summary ? curso.summary.replace(/<[^>]*>?/gm, '') : "Programa académico especializado en desarrollo profesional e innovación digital."}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Modalidad 100% Online</span>
                <a
                  href={`/api/moodle/launch?courseId=${curso.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-[#0052CC] hover:bg-[#003B99] text-white font-extrabold text-[11px] inline-flex items-center gap-1.5 shadow-md uppercase tracking-wider transition-all hover:scale-105"
                >
                  <span>Ver en Aula Virtual</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
