'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, Send, CheckCircle2, School, Headphones, Clock, MessageSquare } from 'lucide-react';
import { SocialLinks } from '@/components/SocialLinks';
import { AnimatedButton } from '@/components/AnimatedButton';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [departamento, setDepartamento] = useState('admisiones');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-[#0067FF] selection:text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-[#0067FF] text-xs font-black uppercase tracking-wider border border-blue-200">
            <School className="w-3.5 h-3.5" />
            <span>Mesa de Ayuda y Enlace Institucional</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-display tracking-tight">
            Contacto y Soporte Universitario
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Estamos a tu disposición para orientarte sobre convocatorias, trámites de titulación, acceso al aula Moodle 4.5 o soporte técnico especializado.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
          
          {/* Form */}
          <div className="bg-white border-2 border-slate-200 p-8 rounded-3xl space-y-6 shadow-lg">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <span className="text-xs font-black uppercase tracking-wider text-[#0067FF]">
                Buzón Directo
              </span>
              <h2 className="text-xl font-black text-slate-900 font-display">
                Envía tu Mensaje al Área Correspondiente
              </h2>
            </div>

            {sent ? (
              <div className="p-8 bg-emerald-50 border border-emerald-300 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-black text-slate-900">¡Mensaje Enviado con Éxito!</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Tu solicitud ha sido canalizada al departamento correspondiente. Recibirás respuesta formal en tu correo en un plazo menor a 2 horas hábiles.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-3 px-5 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">
                    Departamento de Destino *
                  </label>
                  <select
                    value={departamento}
                    onChange={e => setDepartamento(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                  >
                    <option value="admisiones">Departamento de Admisiones y Becas</option>
                    <option value="lms">Soporte Técnico de Aula Moodle 4.5</option>
                    <option value="titulacion">Control Escolar y Trámites de Titulación</option>
                    <option value="rectoria">Rectoría y Convenios Interinstitucionales</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+52 55 1234 5678"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">
                    Correo Electrónico Institucional o Personal *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="carlos@ejemplo.com"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider">
                    Detalle de tu Consulta o Incidencia *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Describe tu duda, matrícula, materia o requerimiento específico..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 outline-none focus:border-[#0067FF] transition-all font-medium resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#0067FF] hover:bg-[#0052CC] text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-[#0067FF]/20"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar Mensaje Institucional</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Info Box */}
          <div className="bg-[#F1F4F8] border-2 border-slate-200 p-8 rounded-3xl space-y-6 shadow-sm">
            <div className="flex items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0067FF] shrink-0">
                  <Headphones className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">Mesa de Ayuda Académica</h3>
                  <p className="text-[11px] text-slate-500 font-semibold">Respuesta promedio en menos de 2h</p>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Mail className="w-4 h-4 text-[#0067FF]" />
                  <span>Admisiones y Convocatorias</span>
                </div>
                <p className="text-slate-500 font-mono text-[11px]">admisiones@iinicia.org</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Headphones className="w-4 h-4 text-emerald-600" />
                  <span>Soporte Aula Virtual Moodle LMS</span>
                </div>
                <p className="text-slate-500 font-mono text-[11px]">soporte.lms@iinicia.org</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Conmutador Universitario</span>
                </div>
                <p className="text-slate-500 font-mono text-[11px]">+52 (55) 8000-IINICIA</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>Sede y Campus Virtual</span>
                </div>
                <p className="text-slate-500 text-[11px]">Ciudad de México • Campus Virtual Internacional iinicia.org</p>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Redes Institucionales Oficiales:
              </p>
              <div className="flex justify-center pt-1">
                <SocialLinks />
              </div>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2 text-slate-900 font-bold mb-1">
                <Clock className="w-4 h-4 text-[#0067FF]" />
                <span>Horarios de Atención:</span>
              </div>
              Lunes a Viernes de 9:00 a 19:00 hrs (Hora Central). El aula virtual y buzón digital operan 24/7 sin interrupciones.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
