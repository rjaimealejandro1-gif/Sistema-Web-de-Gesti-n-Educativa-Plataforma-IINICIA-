'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, Volume2, VolumeX, Sparkles, School, ShieldCheck, Film } from 'lucide-react';

export const CampusVideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="py-16 bg-slate-900 text-slate-100 border-t border-slate-800 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-slate-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-slate-200 text-xs font-bold border border-slate-700">
              <Film className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>Campus Digital IINICIA en Acción</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white font-display">
              Conoce Nuestra Experiencia Educativa
            </h2>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-normal">
              Explora cómo funciona la experiencia educativa de IINICIA: aulas virtuales interactivas, acreditaciones oficiales y acompañamiento docente personalizado.
            </p>
          </div>
        </div>

        {/* Video Player Display Container */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-slate-700 bg-slate-950 shadow-2xl">
          <video
            ref={videoRef}
            src="/logo/hf_20261022_035403_50d53108-0a9c-4433-a6a0-796b63cce20c.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-[380px] sm:h-[480px] lg:h-[600px] object-cover"
          />

          {/* Video Player Controls Floating Bar */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 z-20">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold transition-all shadow-sm"
                title={isPlaying ? 'Pausar video' : 'Reproducir video'}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              </button>

              <button
                onClick={toggleMute}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700"
                title={isMuted ? 'Activar sonido' : 'Silenciar'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <span className="text-xs text-slate-200 font-semibold hidden sm:inline">
                Video Institucional IINICIA
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CampusVideoSection;
