'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileCheck,
  Sparkles,
  CheckCircle2,
  UserPlus,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Calculator,
  Calendar,
  HelpCircle,
  ChevronDown,
  PhoneCall,
  Mail,
  GraduationCap,
  Award,
  Clock,
  Send,
  UploadCloud
} from 'lucide-react';

export default function AdmissionPage() {
  // Simulador de Beca State
  const [promedio, setPromedio] = useState<number>(8.5);
  const [nivelInteres, setNivelInteres] = useState<'licenciatura' | 'diplomado' | 'maestria'>('diplomado');

  // Form State
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    programa: 'Diplomado en Inteligencia Artificial y Machine Learning',
    nivelEstudios: 'Licenciatura Trunca / Pasante',
    mensaje: ''
  });
  const [enviado, setEnviado] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Cálculo de Beca
  const calcularBeca = () => {
    if (promedio >= 9.5) return { porcentaje: 50, desc: 'Beca de Excelencia Académica IINICIA' };
    if (promedio >= 9.0) return { porcentaje: 40, desc: 'Beca de Alto Rendimiento Académico' };
    if (promedio >= 8.5) return { porcentaje: 30, desc: 'Beca Impulso Profesional' };
    if (promedio >= 8.0) return { porcentaje: 20, desc: 'Beca Fomento a la Educación Continua' };
    return { porcentaje: 15, desc: 'Apoyo Institucional Básico' };
  };

  const becaInfo = calcularBeca();

  const faqs = [
    {
      pregunta: '¿Los programas cuentan con validez oficial y reconocimiento?',
      respuesta: 'Sí. Todos los programas académicos, diplomados y certificaciones expedidas por IINICIA cuentan con acreditación institucional y cédula de validación con código QR verificable internacionalmente.'
    },
    {
      pregunta: '¿Cómo funciona la modalidad 100% en línea?',
      respuesta: 'Tendrás acceso 24/7 al aula virtual Moodle con tus cursos asignados. Podrás revisar videoclases, material didáctico interactivo, entregar proyectos y recibir retroalimentación docente en tiempo real, adaptando el ritmo a tus horarios laborales.'
    },
    {
      pregunta: '¿Qué documentos requiero para iniciar mi expediente digital?',
      respuesta: 'Para iniciar solo necesitas tu Identificación Oficial vigente (INE o Pasaporte), CURP y comprobante del último grado de estudios. Todo se carga de forma 100% digital a través de la plataforma sin necesidad de traslados.'
    },
    {
      pregunta: '¿Cómo accedo al Aula Virtual una vez admitido?',
      respuesta: 'Una vez autorizada tu solicitud de admisión por control escolar, el sistema genera automáticamente tu cuenta universitaria y te asigna las matrículas correspondientes. Entrarás a tus asignaturas con un solo clic desde el portal Mi IINICIA sin contraseñas duplicadas.'
    },
    {
      pregunta: '¿Cuáles son las formas y facilidades de pago?',
      respuesta: 'Contamos con opciones de pago mensual sin intereses, becas institucionales directas de hasta el 50% aplicables desde la inscripción, y convenios corporativos para grupos empresariales.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-[#0067FF] selection:text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* ================= HERO SECTION ================= */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#002B7A] text-white p-8 sm:p-14 rounded-3xl shadow-2xl border border-slate-800 text-center max-w-5xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0067FF]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-[#0067FF] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-4 h-4" /> Convocatoria de Admisiones 2026 Abierta
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white max-w-4xl mx-auto leading-tight">
              Inicia tu Camino Universitario en <span className="text-[#0067FF]">IINICIA</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl mx-auto font-medium">
              Proceso de admisión simplificado, 100% en línea y transparente. Postúlate hoy mismo, obtén tu beca académica y accede a tu campus digital.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-4 text-xs font-bold">
              <Link
                href="/auth/register"
                className="px-8 py-4 rounded-full bg-[#0067FF] hover:bg-[#0052CC] text-white shadow-xl transition-all flex items-center gap-2 hover:scale-105 uppercase tracking-wider"
              >
                <UserPlus className="w-4 h-4" />
                <span>Registrarme como Aspirante</span>
              </Link>
              <a
                href="#simulador"
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 transition-all uppercase tracking-wider flex items-center gap-2"
              >
                <Calculator className="w-4 h-4" />
                <span>Calcular mi Beca</span>
              </a>
            </div>
          </div>
        </div>

        {/* ================= PROCESO PASO A PASO ================= */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
              Ruta de Ingreso
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-display">
              Proceso de Admisión en 4 Pasos
            </h2>
            <p className="text-slate-600 text-sm">
              Diseñado para que te incorpores a tu programa en menos de 48 horas con el apoyo de nuestros asesores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                paso: '01',
                titulo: 'Registro en Línea',
                desc: 'Crea tu cuenta institucional única en el portal como Aspirante y completa tus datos generales.',
                badge: '5 Minutos',
                color: 'text-[#0067FF] border-[#0067FF]'
              },
              {
                paso: '02',
                titulo: 'Expediente Digital',
                desc: 'Carga tus documentos escaneados (INE, CURP, certificado de estudios) desde tu panel seguro.',
                badge: '100% Digital',
                color: 'text-amber-500 border-amber-500'
              },
              {
                paso: '03',
                titulo: 'Dictamen y Beca',
                desc: 'El comité académico valida tu expediente y asigna tu porcentaje de beca institucional.',
                badge: 'En 24 Horas',
                color: 'text-emerald-500 border-emerald-500'
              },
              {
                paso: '04',
                titulo: 'Acceso al Aula Virtual',
                desc: 'Se activan tus asignaturas y comienzas tus clases en el campus digital.',
                badge: 'Bienvenida Oficial',
                color: 'text-purple-500 border-purple-500'
              }
            ].map((p, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-slate-200 hover:border-[#0067FF] p-6 rounded-3xl space-y-3 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-2xl font-black font-display font-mono ${p.color}`}>
                      {p.paso}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {p.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 font-display">{p.titulo}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SIMULADOR DE BECA ================= */}
        <div id="simulador" className="bg-[#F1F4F8] border-2 border-slate-200 rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-300 pb-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-black uppercase tracking-wider text-[#0067FF] flex items-center gap-1.5">
                <Calculator className="w-4 h-4" /> Simulador de Apoyo Económico
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 font-display">
                Calcula tu Beca Institucional en Tiempo Real
              </h2>
              <p className="text-slate-700 text-sm">
                En IINICIA premiamos el esfuerzo académico. Desliza tu promedio del último grado de estudios para conocer tu beneficio aplicable.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-slate-300 text-xs font-bold text-slate-800 shadow-2xs">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Garantía de Beca para Toda la Duración</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Controles del Simulador */}
            <div className="bg-white border border-slate-300 p-6 sm:p-8 rounded-2xl space-y-6 shadow-sm">
              <div className="space-y-3">
                <label className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-700">
                  <span>Tu Promedio Académico:</span>
                  <span className="text-xl font-black text-[#0067FF] font-mono">{promedio.toFixed(1)}</span>
                </label>
                <input
                  type="range"
                  min="7.0"
                  max="10.0"
                  step="0.1"
                  value={promedio}
                  onChange={e => setPromedio(parseFloat(e.target.value))}
                  className="w-full accent-[#0067FF] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono font-bold">
                  <span>7.0 (Mínimo)</span>
                  <span>8.5</span>
                  <span>10.0 (Sobresaliente)</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                  Programa de tu Interés:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'licenciatura', label: 'Carreras' },
                    { id: 'diplomado', label: 'Diplomados' },
                    { id: 'maestria', label: 'Maestrías' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setNivelInteres(item.id as any)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                        nivelInteres === item.id
                          ? 'bg-[#0067FF] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Resultado de la Beca */}
            <div className="bg-gradient-to-br from-slate-900 to-[#002B7A] text-white p-6 sm:p-8 rounded-2xl space-y-5 shadow-lg border border-slate-800 text-center sm:text-left">
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-black uppercase tracking-wider inline-block">
                Dictamen Preliminar Estimado
              </span>
              <div className="space-y-1">
                <span className="text-4xl sm:text-6xl font-black font-display text-emerald-400">
                  {becaInfo.porcentaje}% DE BECA
                </span>
                <p className="text-sm font-bold text-slate-200">{becaInfo.desc}</p>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Este porcentaje aplica directamente sobre las mensualidades ordinarias del programa seleccionado y se congela durante todo tu plan de estudios.
              </p>
              <div className="pt-2">
                <Link
                  href="/auth/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#002B7A] font-black text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Postularme con esta Beca</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ================= FORMULARIO DE ADMISIÓN RÁPIDA ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
              Atención Personalizada
            </span>
            <h2 className="text-3xl font-black text-slate-950 font-display">
              ¿Tienes dudas o necesitas asesoría académica?
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Completa el formulario y un asesor del departamento de admisiones se comunicará contigo vía WhatsApp o llamada telefónica para orientarte sobre materias, revalidación y becas.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <PhoneCall className="w-5 h-5 text-[#0067FF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Línea Directa de Admisiones</h4>
                  <p className="text-xs text-slate-600">+52 (55) 8000-IINICIA (Lunes a Viernes de 9:00 a 19:00 hrs)</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <Mail className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Correo de Control Escolar</h4>
                  <p className="text-xs text-slate-600">admisiones@iinicia.org</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Box */}
          <div className="bg-white border-2 border-slate-200 p-8 rounded-3xl shadow-lg space-y-6">
            <h3 className="text-lg font-black text-slate-900 font-display">
              Solicitud de Información y Admisión
            </h3>

            {enviado ? (
              <div className="p-8 bg-emerald-50 border border-emerald-300 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-black text-slate-900">¡Solicitud Recibida con Éxito!</h4>
                <p className="text-xs text-slate-600">
                  Hemos registrado tus datos. Un asesor te enviará los detalles del programa y la confirmación de tu beca en las próximas horas.
                </p>
                <button
                  onClick={() => setEnviado(false)}
                  className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    value={formData.nombre}
                    onChange={e => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Ej. Sofía Hernández Gómez"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sofia@ejemplo.com"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">Teléfono / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={formData.telefono}
                      onChange={e => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="+52 55 1234 5678"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">Programa de Interés *</label>
                  <select
                    value={formData.programa}
                    onChange={e => setFormData({ ...formData, programa: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                  >
                    <option>Diplomado en Inteligencia Artificial y Machine Learning</option>
                    <option>Diplomado en Ciberseguridad y Auditoría Cloud</option>
                    <option>Certificación Profesional para Educadores Digitales</option>
                    <option>Maestría en Innovación Educativa Digital</option>
                    <option>Licenciatura en Tecnologías de Información Aplicadas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">Comentarios o Preguntas</label>
                  <textarea
                    rows={3}
                    value={formData.mensaje}
                    onChange={e => setFormData({ ...formData, mensaje: e.target.value })}
                    placeholder="Menciona si deseas convalidar asignaturas o requieres apoyo específico..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#0067FF] hover:bg-[#0052CC] text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-[#0067FF]/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Solicitud de Admisión</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ================= PREGUNTAS FRECUENTES (FAQ) ================= */}
        <div className="space-y-8 pt-8 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
              Resolución de Dudas
            </span>
            <h2 className="text-3xl font-black text-slate-950 font-display">
              Preguntas Frecuentes sobre Admisiones
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border-2 border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-black text-sm text-slate-900 font-display hover:text-[#0067FF]"
                  >
                    <span>{faq.pregunta}</span>
                    <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#0067FF]' : 'text-slate-400'}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.respuesta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
