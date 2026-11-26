'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  Tag,
  ArrowRight,
  Search,
  Sparkles,
  BookOpen,
  Share2,
  Newspaper,
  ExternalLink,
  ChevronRight,
  BellRing,
  Award,
  Filter
} from 'lucide-react';

interface Noticia {
  id: number;
  slug: string;
  titulo: string;
  resumen: string;
  contenido: string[];
  categoria: 'Academia' | 'Tecnología e IA' | 'Convocatorias' | 'Eventos' | 'Institucional';
  fecha: string;
  tiempoLectura: string;
  autor: string;
  destacada?: boolean;
}

export default function NoticiasPage() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('Todas');
  const [busqueda, setBusqueda] = useState<string>('');
  const [articuloAbierto, setArticuloAbierto] = useState<Noticia | null>(null);

  const noticias: Noticia[] = [
    {
      id: 1,
      slug: 'acreditacion-moodle-4-5-lms-2026',
      titulo: 'IINICIA culmina la integración de Moodle 4.5 LMS como su nuevo núcleo académico digital',
      resumen: 'La universidad implementa una arquitectura desacoplada en React y backend BFF con sincronización automática de cohortes, SSO y credenciales QR.',
      contenido: [
        'En un paso histórico para la transformación digital universitaria, IINICIA formalizó el despliegue de su nueva infraestructura académica sobre Moodle 4.5 LTS.',
        'La solución, respaldada por contenedores Docker y orquestación con PostgreSQL 15, permite a los estudiantes navegar desde el nuevo portal en Next.js directamente hacia sus aulas virtuales sin necesidad de capturar credenciales adicionales.',
        'La Rectora Institucional destacó que este logro garantiza una experiencia de usuario sin fricciones, mayor seguridad con tokens administrativos protegidos en el servidor y una disponibilidad superior al 99.9% para la comunidad internacional.'
      ],
      categoria: 'Tecnología e IA',
      fecha: '20 de Noviembre, 2026',
      tiempoLectura: '4 min de lectura',
      autor: 'Dirección de Innovación Tecnológica',
      destacada: true
    },
    {
      id: 2,
      slug: 'convocatoria-becas-excelencia-2026',
      titulo: 'Publicada la Convocatoria de Becas de Excelencia y Apoyo a la Titulación 2026',
      resumen: 'Se abre el periodo de recepción de solicitudes para aspirantes con promedios sobresalientes y profesionistas en búsqueda de diplomados especializados.',
      contenido: [
        'El Comité de Becas de IINICIA anunció el inicio oficial de la Convocatoria 2026 para programas de diplomado, maestría y certificaciones técnicas.',
        'Las becas cubren desde el 25% hasta el 60% del costo total del programa para aspirantes que completen su expediente digital antes del cierre del ciclo.',
        'Los interesados pueden iniciar su registro desde el portal de Admisiones y cargar su documentación oficial para evaluación del comité escolar.'
      ],
      categoria: 'Convocatorias',
      fecha: '18 de Noviembre, 2026',
      tiempoLectura: '3 min de lectura',
      autor: 'Comité de Admisiones y Becas'
    },
    {
      id: 3,
      slug: 'webinar-inteligencia-artificial-aplicada',
      titulo: 'Webinar Internacional: Desafíos de la Inteligencia Artificial en la Industria Actual',
      resumen: 'Expertos internacionales de Silicon Valley y la UNAM debaten sobre machine learning ético, automatización y habilidades laborales clave para 2027.',
      contenido: [
        'Como parte de las actividades de extensión universitaria, IINICIA transmitirá en vivo el panel magistral sobre aplicaciones reales de inteligencia artificial generativa en empresas.',
        'La ponencia contará con la participación de investigadores invitados y catedráticos de nuestro Diplomado en Inteligencia Artificial y Ciencia de Datos.',
        'El acceso es libre para toda la comunidad universitaria previa inscripción en el portal.'
      ],
      categoria: 'Eventos',
      fecha: '15 de Noviembre, 2026',
      tiempoLectura: '2 min de lectura',
      autor: 'Vicerrectoría Académica'
    },
    {
      id: 4,
      slug: 'nuevo-diplomado-ciberseguridad-cloud',
      titulo: 'Lanzamiento del Diplomado en Ciberseguridad y Auditoría Cloud',
      resumen: 'Nuevo programa orientado a la defensa en profundidad, seguridad en nubes híbridas y cumplimiento normativo ISO 27001.',
      contenido: [
        'Ante la creciente demanda de especialistas en seguridad informática, IINICIA presenta su nuevo diplomado con laboratorios prácticos en entornos seguros.',
        'El programa incluye simulaciones de respuesta a incidentes, análisis forense digital y preparación para certificaciones internacionales líderes.',
        'Las clases se impartirán en modalidad ejecutiva 100% en línea a través del aula Moodle institucional.'
      ],
      categoria: 'Academia',
      fecha: '10 de Noviembre, 2026',
      tiempoLectura: '5 min de lectura',
      autor: 'Facultad de Ciencias Aplicadas'
    },
    {
      id: 5,
      slug: 'convenio-titulacion-red-iberoamericana',
      titulo: 'Firma de Alianza Estratégica con la Red Iberoamericana de Educación Virtual',
      resumen: 'El acuerdo facilitará la movilidad académica digital de estudiantes y el reconocimiento mutuo de créditos curriculares.',
      contenido: [
        'IINICIA celebró la firma de un convenio multilateral que permitirá a nuestros egresados convalidar módulos y participar en cátedras conjuntas con universidades socias.',
        'Este acuerdo refuerza el valor internacional de las credenciales digitales con código QR expedidas por nuestra institución.'
      ],
      categoria: 'Institucional',
      fecha: '05 de Noviembre, 2026',
      tiempoLectura: '3 min de lectura',
      autor: 'Dirección de Relaciones Interinstitucionales'
    }
  ];

  const categorias = ['Todas', 'Academia', 'Tecnología e IA', 'Convocatorias', 'Eventos', 'Institucional'];

  const noticiasFiltradas = noticias.filter(n => {
    const coincideCategoria = categoriaSeleccionada === 'Todas' || n.categoria === categoriaSeleccionada;
    const coincideBusqueda = busqueda.trim() === '' ||
      n.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      n.resumen.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  const noticiaDestacada = noticias.find(n => n.destacada) || noticias[0];

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-[#0067FF] selection:text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* ================= HEADER ================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0067FF] text-xs font-black uppercase tracking-wider border border-blue-200">
              <Newspaper className="w-3.5 h-3.5" />
              <span>Gaceta y Sala de Prensa Universitaria</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-display tracking-tight">
              Actualidad y Vida Universitaria
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Mantente informado con los últimos comunicados institucionales, avances tecnológicos, convocatorias y vida académica de IINICIA.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              placeholder="Buscar comunicados..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-medium outline-none focus:border-[#0067FF] transition-all"
            />
          </div>
        </div>

        {/* ================= NOTICIA DESTACADA ================= */}
        {noticiaDestacada && busqueda === '' && (
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#002B7A] text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 relative overflow-hidden group">
            <div className="max-w-3xl space-y-4 relative z-10">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#0067FF] text-white text-[10px] font-black uppercase tracking-wider">
                  {noticiaDestacada.categoria}
                </span>
                <span className="text-xs text-slate-300 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {noticiaDestacada.fecha}
                </span>
                <span className="text-xs text-slate-300 font-mono hidden sm:inline">
                  • {noticiaDestacada.tiempoLectura}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white leading-tight group-hover:text-sky-300 transition-colors">
                {noticiaDestacada.titulo}
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {noticiaDestacada.resumen}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setArticuloAbierto(noticiaDestacada)}
                  className="px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-[#002B7A] font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 hover:scale-105 shadow-md"
                >
                  <span>Leer Comunicado Oficial</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= CATEGORÍAS ================= */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categorias.map(cat => {
            const activo = categoriaSeleccionada === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategoriaSeleccionada(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activo
                    ? 'bg-[#0067FF] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ================= GRID DE NOTICIAS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {noticiasFiltradas.map(n => (
            <article
              key={n.id}
              className="bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm hover:shadow-xl hover:border-[#0067FF] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="font-black uppercase tracking-wider text-[#0067FF] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    {n.categoria}
                  </span>
                  <span className="font-mono">{n.tiempoLectura}</span>
                </div>

                <h3 className="text-lg font-black text-slate-900 font-display group-hover:text-[#0067FF] transition-colors line-clamp-2">
                  {n.titulo}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {n.resumen}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium">
                  {n.fecha}
                </span>

                <button
                  onClick={() => setArticuloAbierto(n)}
                  className="text-xs font-bold text-[#0067FF] group-hover:underline flex items-center gap-1"
                >
                  <span>Leer más</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* ================= MODAL LECTOR DE ARTÍCULO ================= */}
        {articuloAbierto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 p-8 space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-black uppercase text-[#0067FF] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    {articuloAbierto.categoria}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 font-display mt-2">
                    {articuloAbierto.titulo}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono mt-1">
                    Publicado el {articuloAbierto.fecha} • {articuloAbierto.autor}
                  </p>
                </div>

                <button
                  onClick={() => setArticuloAbierto(null)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
                {articuloAbierto.contenido.map((parrafo, idx) => (
                  <p key={idx}>{parrafo}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                <button
                  onClick={() => setArticuloAbierto(null)}
                  className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
                >
                  Cerrar
                </button>
                <Link
                  href="/admisiones"
                  className="px-6 py-2.5 rounded-xl bg-[#0067FF] hover:bg-[#0052CC] text-white text-xs font-bold flex items-center gap-2"
                >
                  <span>Conocer Más en Admisiones</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
