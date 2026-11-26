'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { VarioHero } from '@/components/VarioHero';
import { FeatureMatrix } from '@/components/FeatureMatrix';
import { CourseCard } from '@/components/CourseCard';
import { MoodleLauncherModal } from '@/components/MoodleLauncherModal';
import { CampusVideoSection } from '@/components/CampusVideoSection';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  Users,
  ArrowRight,
  ArrowUpRight,
  School,
  CheckCircle2,
  ExternalLink,
  Star,
  Check,
  Send,
  ShieldCheck,
  Search,
  Filter,
  Flame,
  ChevronRight,
  FileUp,
  Layers
} from 'lucide-react';

export default function HomePage() {
  const { courses, role, user, getMoodleLaunchUrl } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [filterSearch, setFilterSearch] = useState<string>('');

  // Course modal state
  const [modalCourse, setModalCourse] = useState<{
    isOpen: boolean;
    title: string;
    moodleId?: number;
    initialTab?: 'moodle' | 'buzon';
  }>({
    isOpen: false,
    title: '',
    moodleId: undefined,
    initialTab: 'moodle',
  });

  // Newsletter state
  const [emailSub, setEmailSub] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  const categories = ['Todos', 'Diplomado', 'Maestría', 'Certificaciones', 'Capacitación Empresarial', 'Curso Corto'];

  const filteredCourses = useMemo(() => {
    return courses.filter(c => {
      const matchesSearch = filterSearch.trim() === '' || 
        c.title.toLowerCase().includes(filterSearch.toLowerCase()) ||
        c.code.toLowerCase().includes(filterSearch.toLowerCase()) ||
        c.description.toLowerCase().includes(filterSearch.toLowerCase());

      if (!matchesSearch) return false;

      if (selectedCategory === 'Todos') return true;
      if (selectedCategory === 'Certificaciones') {
        return c.category === 'Certificaciones' || c.title.toLowerCase().includes('certificación') || c.code.toLowerCase().includes('cert');
      }
      if (selectedCategory === 'Diplomado') {
        return c.category === 'Diplomado' || c.title.toLowerCase().includes('diplomado') || c.code.toLowerCase().includes('dip');
      }
      return c.category === selectedCategory;
    });
  }, [courses, selectedCategory, filterSearch]);

  const handleOpenModal = (tab: 'moodle' | 'buzon', title: string) => {
    const course = courses.find(c => c.title.toLowerCase().includes(title.toLowerCase()));
    setModalCourse({
      isOpen: true,
      title,
      moodleId: course?.moodle_course_id || 101,
      initialTab: tab,
    });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub) {
      setSubSuccess(true);
      setEmailSub('');
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen font-sans selection:bg-[#0067FF] selection:text-white">

      {/* ================= HERO SECTION (VARIO HERO EXECUTIVE) ================= */}
      <VarioHero onOpenModal={handleOpenModal} />

      {/* ================= RECORRIDO Y VIDEO INSTITUCIONAL OFICIAL ================= */}
      <CampusVideoSection />

      {/* ================= DYNAMIC METRICS BAR (CLEAN SLATE & WHITE WITH HOVER ANIMATIONS) ================= */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-xs text-center space-y-1 hover:border-[#0067FF] hover:-translate-y-2 hover:shadow-xl hover:shadow-[#0067FF]/10 transition-all duration-300 group">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 group-hover:text-[#0067FF] transition-colors duration-300 font-display">12,000+</span>
              <p className="text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors">Egresados Titulados</p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-xs text-center space-y-1 hover:border-[#0067FF] hover:-translate-y-2 hover:shadow-xl hover:shadow-[#0067FF]/10 transition-all duration-300 group">
              <span className="text-3xl sm:text-4xl font-black text-[#0067FF] group-hover:scale-110 inline-block transition-transform duration-300 font-display">100%</span>
              <p className="text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors">Enlace Moodle 4.x Activo</p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-xs text-center space-y-1 hover:border-[#0067FF] hover:-translate-y-2 hover:shadow-xl hover:shadow-[#0067FF]/10 transition-all duration-300 group">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 group-hover:text-[#0067FF] transition-colors duration-300 font-display">99.4%</span>
              <p className="text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors">Satisfacción Estudiantil</p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-xs text-center space-y-1 hover:border-[#FF7A00] hover:-translate-y-2 hover:shadow-xl hover:shadow-[#FF7A00]/10 transition-all duration-300 group">
              <span className="text-3xl sm:text-4xl font-black text-[#FF7A00] group-hover:scale-110 inline-block transition-transform duration-300 font-display">24/7</span>
              <p className="text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors">Campus Digital y Soporte</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ALL COURSES & DYNAMIC CATALOG SECTION ================= */}
      <section id="cursos" className="py-20 bg-[#F1F4F8] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header & Filter Search Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0067FF]">
                  Oferta Académica 2026
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Moodle 4.x Sincronizado
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
                Explora diplomados, maestrías y certificaciones
              </h2>
              <p className="text-slate-800 text-base sm:text-lg leading-relaxed font-medium">
                Selecciona tu programa ideal. Todos cuentan con credenciales con código QR y enlace directo al aula Moodle.
              </p>
            </div>

            {/* Quick Live Filter Search */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  placeholder="Filtrar por nombre o clave..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-600 text-sm font-medium outline-none focus:border-[#0067FF] transition-all shadow-2xs"
                />
              </div>

              <Link
                href="/cursos"
                className="eps-btn eps-btn-primary px-5 py-2.5 text-xs font-bold shrink-0 uppercase tracking-wider"
              >
                Catálogo Completo
              </Link>
            </div>
          </div>

          {/* Category Filter Pills with dynamic active state */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => {
              const count = cat === 'Todos'
                ? courses.length
                : courses.filter(c => {
                    if (cat === 'Certificaciones') return c.category === 'Certificaciones' || c.title.toLowerCase().includes('cert');
                    if (cat === 'Diplomado') return c.category === 'Diplomado' || c.title.toLowerCase().includes('dip');
                    return c.category === cat;
                  }).length;

              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`eps-btn px-4 py-2 text-xs font-bold gap-2 whitespace-nowrap transition-all rounded-xl ${
                    isSelected
                      ? 'bg-[#0067FF] text-white shadow-sm'
                      : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-white/20 text-white font-mono'
                      : 'bg-slate-200 text-slate-700 font-mono font-bold'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Courses Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-3 shadow-xs">
              <Search className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">
                No se encontraron cursos con el criterio "{filterSearch}"
              </h3>
              <p className="text-sm text-slate-700 max-w-sm mx-auto font-medium">
                Prueba buscando por palabras clave generales como "IA", "gestión" o cambia de categoría.
              </p>
              <button
                onClick={() => { setSelectedCategory('Todos'); setFilterSearch(''); }}
                className="eps-btn eps-btn-secondary px-4 py-2 text-xs font-bold"
              >
                Restablecer Filtros
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ================= FEATURE COMPARISON MATRIX (EPS COMPONENT SYSTEM) ================= */}
      <FeatureMatrix />

      {/* ================= SOCIAL PROOF & TESTIMONIALS (CLEAN WHITE & SLATE) ================= */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00]">
              Testimonios Reales
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              La confianza de miles de estudiantes y docentes
            </h2>

            <div className="inline-flex items-center gap-3 bg-white px-6 py-2.5 rounded-full border border-slate-200 text-sm shadow-xs">
              <span className="text-2xl font-black text-slate-900 font-display">4.9</span>
              <div className="flex text-[#FF7A00]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FF7A00]" />
                ))}
              </div>
              <span className="text-sm text-slate-700 font-bold border-l border-slate-200 pl-3">
                <strong className="text-slate-950">Google Reviews</strong> +12,000 egresados
              </span>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'Dra. Claudia Valdés',
                role: 'Docente en Inteligencia Artificial',
                initials: 'CV',
                color: 'bg-blue-100 text-[#0067FF]',
                text: 'El enlace nativo entre el portal institucional y Moodle 4.x agiliza la revisión de trabajos y la publicación de calificaciones.'
              },
              {
                name: 'Lic. Roberto Mendoza',
                role: 'Egresado de Diplomado en IA',
                initials: 'RM',
                color: 'bg-emerald-100 text-emerald-700',
                text: 'Pude validar mi certificado con el código QR directamente ante recursos humanos de mi empresa sin trámites burocráticos.'
              },
              {
                name: 'Ing. Fernando Castillo',
                role: 'Docente Moodle LMS',
                initials: 'FC',
                color: 'bg-purple-100 text-purple-700',
                text: 'La integración con almacenamiento en la nube y el buzón de entrega asegura que ninguna tarea o proyecto se pierda.'
              },
              {
                name: 'Mtra. Sofía Morales',
                role: 'Alumna de Alta Dirección',
                initials: 'SM',
                color: 'bg-orange-100 text-[#FF7A00]',
                text: 'La plataforma es limpia, rápida y no te satura con colores agresivos. Puedes estudiar horas con total comodidad visual.'
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 p-6 rounded-3xl space-y-4 hover:border-[#0067FF] hover:-translate-y-2 hover:shadow-xl hover:shadow-[#0067FF]/10 transition-all duration-300 flex flex-col justify-between shadow-xs group"
              >
                <div className="space-y-3">
                  <div className="flex text-[#FF7A00] group-hover:scale-105 transition-transform duration-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FF7A00]" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed font-medium italic group-hover:text-slate-950 transition-colors">
                    "{t.text}"
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center font-bold text-xs border border-slate-200 shadow-2xs shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    {t.initials}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 group-hover:text-[#0067FF] transition-colors">{t.name}</h5>
                    <p className="text-xs text-slate-600 font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= COMUNIDAD Y RED UNIVERSITARIA IINICIA ================= */}
      <section className="py-20 bg-slate-100/60 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#0067FF] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" /> Vida y Comunidad Académica
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-display leading-tight">
                Una comunidad viva de estudiantes y mentores
              </h2>
              <p className="text-slate-800 text-base sm:text-lg leading-relaxed font-medium">
                En <strong className="text-slate-950 font-black">i²NICIA</strong> no estudias solo. Te integras a una red universitaria viva de más de 12,000 profesionales, docentes e investigadores en México y Latinoamérica impulsando el talento del futuro.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs flex items-start gap-3 hover:border-[#0067FF] hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 text-[#0067FF] group-hover:scale-110 group-hover:bg-[#0067FF] group-hover:text-white transition-all duration-300">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0067FF] transition-colors">Tutorías Personalizadas</h4>
                    <p className="text-xs text-slate-700 font-medium">Acompañamiento docente continuo vía Moodle 4.x</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs flex items-start gap-3 hover:border-[#FF7A00] hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 text-[#FF7A00] group-hover:scale-110 group-hover:bg-[#FF7A00] group-hover:text-white transition-all duration-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#FF7A00] transition-colors">Networking Profesional</h4>
                    <p className="text-xs text-slate-700 font-medium">Foros y proyectos colaborativos interdisciplinarios</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200 shadow-xl bg-white group">
                <Image
                  src="/logo/Gemini_Generated_Image_6lubk86lubk86lub.jpg"
                  alt="Comunidad de Estudiantes i²NICIA"
                  width={700}
                  height={420}
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-4 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-sm font-black text-slate-950 block">Comunidad Universitaria 2026</span>
                    <span className="text-xs text-slate-700 font-medium">Más de 50 grupos activos en campus virtual</span>
                  </div>
                  <Link
                    href="/contacto"
                    className="eps-btn eps-btn-primary px-4 py-2 text-xs font-bold uppercase tracking-wider"
                  >
                    Unirme
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= COMMUNITY / NEWSLETTER CAPTURE ================= */}
      <section className="py-20 bg-[#F1F4F8] transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              <div className="md:col-span-8 space-y-4 text-center md:text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0067FF]">
                  Boletín Académico
                </span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight font-display">
                  Únete a la comunidad IINICIA
                </h2>
                <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-medium">
                  Recibe avisos de convocatorias universitarias, nuevos diplomados y becas educativas directamente en tu correo electrónico.
                </p>

                {subSuccess ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-700 font-bold flex items-center justify-center md:justify-start gap-2">
                    <Check className="w-4 h-4" /> ¡Gracias por unirte a la comunidad IINICIA!
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <input
                      type="email"
                      required
                      value={emailSub}
                      onChange={e => setEmailSub(e.target.value)}
                      placeholder="Ingresa tu correo electrónico..."
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder-slate-600 font-medium outline-none focus:border-[#0067FF] focus:bg-white shadow-2xs"
                    />
                    <button
                      type="submit"
                      className="eps-btn eps-btn-primary w-full sm:w-auto px-7 py-3.5 text-xs font-bold uppercase tracking-wider shrink-0 gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Suscribirme</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Institutional Seal & Badge */}
              <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-slate-50 border border-slate-200 rounded-3xl text-center">
                <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center p-3 mb-3">
                  <Image
                    src="/logo/logo.png"
                    alt="IINICIA"
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </div>
                <span className="text-xs font-bold text-slate-900">Comunidad Oficial i²NICIA</span>
                <span className="text-xs text-slate-700 font-medium mt-1">Conexión directa con la dirección académica</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= MODAL DE INTEGRACIÓN MOODLE Y BUZÓN ================= */}
      <MoodleLauncherModal
        isOpen={modalCourse.isOpen}
        onClose={() => setModalCourse(prev => ({ ...prev, isOpen: false }))}
        courseTitle={modalCourse.title}
        moodleCourseId={modalCourse.moodleId}
        initialTab={modalCourse.initialTab}
      />

    </div>
  );
}
