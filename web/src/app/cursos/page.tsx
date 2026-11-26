'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { CourseCard } from '@/components/CourseCard';
import { PodaSearchBar } from '@/components/PodaSearchBar';
import { Search, Filter, BookOpen, Sparkles, Layers } from 'lucide-react';

function CoursesContent() {
  const { courses } = useAuth();
  const searchParams = useSearchParams();
  
  const initialCat = searchParams.get('cat') || 'Todos';
  const initialQuery = searchParams.get('q') || '';

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedLevel, setSelectedLevel] = useState<string>('Todos');

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) {
      // Map possible plural/singular
      if (cat.toLowerCase().includes('cert')) setSelectedCategory('Certificaciones');
      else if (cat.toLowerCase().includes('dip')) setSelectedCategory('Diplomado');
      else if (cat.toLowerCase().includes('maes')) setSelectedCategory('Maestría');
      else setSelectedCategory(cat);
    }
    const q = searchParams.get('q');
    if (q) setSearchTerm(q);
  }, [searchParams]);

  const categories = ['Todos', 'Diplomado', 'Maestría', 'Certificaciones', 'Capacitación Empresarial', 'Curso Corto'];
  const levels = ['Todos', 'Básico', 'Intermedio', 'Avanzado', 'Especializado'];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesCategory = false;
    if (selectedCategory === 'Todos') {
      matchesCategory = true;
    } else if (selectedCategory === 'Certificaciones') {
      matchesCategory = c.category === 'Certificaciones' || c.title.toLowerCase().includes('certificación') || c.code.toLowerCase().includes('cert');
    } else if (selectedCategory === 'Diplomado') {
      matchesCategory = c.category === 'Diplomado' || c.title.toLowerCase().includes('diplomado') || c.code.toLowerCase().includes('dip');
    } else {
      matchesCategory = c.category === selectedCategory;
    }

    const matchesLevel = selectedLevel === 'Todos' || c.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="bg-white border border-slate-200/90 p-8 rounded-3xl space-y-4 shadow-sm transition-colors relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-100 text-[#0067FF] text-xs font-bold border border-blue-200 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" /> Catálogo Académico Oficial
              </span>
              <span className="text-xs text-slate-500 font-semibold">• Sincronizado con Moodle 4.x</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display">
              Oferta de Cursos, Diplomados y Certificaciones
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed">
              Explora diplomados, maestrías y certificaciones especializadas. Sincronización instantánea con el Aula Virtual Moodle al momento de quedar inscrito.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-3 bg-slate-50 border border-slate-200 p-3 rounded-2xl shrink-0 shadow-2xs">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0067FF] border border-blue-200 flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-slate-900 block leading-tight">Asesoría Académica</span>
              <span className="text-[11px] text-slate-500">¿Dudas? Escríbenos</span>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6">
            <PodaSearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Buscar por nombre, código o tema..."
              buttonText="BUSCAR"
            />
          </div>

          <div className="lg:col-span-3 flex items-center gap-2 bg-white border border-slate-300 rounded-2xl px-3 py-1 shadow-sm">
            <Filter className="w-4 h-4 text-[#0067FF] shrink-0" />
            <span className="text-xs font-bold text-slate-500">Categoría:</span>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-800 outline-none w-full py-2 cursor-pointer"
            >
              {categories.map(c => (
                <option key={c} value={c} className="bg-white text-slate-900">
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3 flex items-center gap-2 bg-white border border-slate-300 rounded-2xl px-3 py-1 shadow-sm">
            <Layers className="w-4 h-4 text-[#FF7A00] shrink-0" />
            <span className="text-xs font-bold text-slate-500">Nivel:</span>
            <select
              value={selectedLevel}
              onChange={e => setSelectedLevel(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-800 outline-none w-full py-2 cursor-pointer"
            >
              {levels.map(l => (
                <option key={l} value={l} className="bg-white text-slate-900">
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-2">
        <span>Mostrando {filteredCourses.length} programa(s) encontrado(s) en <strong>{selectedCategory}</strong></span>
        {(searchTerm || selectedCategory !== 'Todos' || selectedLevel !== 'Todos') && (
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('Todos');
              setSelectedLevel('Todos');
            }}
            className="text-[#0067FF] hover:underline font-bold"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-200/90 rounded-3xl p-8 space-y-4 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-800 font-display">No se encontraron cursos con los filtros seleccionados</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Intenta cambiar los términos de búsqueda o restablecer la categoría seleccionada para ver el catálogo completo.
          </p>
        </div>
      )}
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#0067FF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <CoursesContent />
    </Suspense>
  );
}
