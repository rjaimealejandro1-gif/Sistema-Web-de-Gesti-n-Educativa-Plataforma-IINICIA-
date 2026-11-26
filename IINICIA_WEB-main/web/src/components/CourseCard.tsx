'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/types';
import { useAuth } from '@/lib/auth-context';
import {
  Clock,
  User,
  BookOpen,
  Check,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  FileUp,
  ArrowRight,
  GraduationCap,
  ExternalLink,
  Award
} from 'lucide-react';
import { MoodleLauncherModal } from './MoodleLauncherModal';

interface CourseCardProps {
  course: Course;
  onEnrollSuccess?: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onEnrollSuccess }) => {
  const { user, enrollments, enrollInCourse } = useAuth();
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showMoodleModal, setShowMoodleModal] = useState(false);
  const [modalInitialTab, setModalInitialTab] = useState<'moodle' | 'buzon'>('moodle');

  const existingEnrollment = enrollments.find(e => e.course_id === course.id && e.user_id === user?.id);

  const handleEnroll = async () => {
    setLoading(true);
    setFeedback(null);
    const res = await enrollInCourse(course.id);
    setLoading(false);
    setFeedback({
      type: res.success ? 'success' : 'error',
      text: res.message,
    });
    if (res.success && onEnrollSuccess) {
      onEnrollSuccess();
    }
  };

  const openCourseModal = (tab: 'moodle' | 'buzon') => {
    setModalInitialTab(tab);
    setShowMoodleModal(true);
  };

  return (
    <>
      <div className="bg-white border-2 border-slate-200 hover:border-[#0067FF] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 font-sans">
        
        {/* Cover Image & Category Badges */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-900">
          <img
            src={course.image_url}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

          {/* Top category badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            <span className="px-3 py-1 rounded-full text-[10px] font-black bg-[#0067FF] text-white shadow-xs uppercase tracking-wider">
              {course.category}
            </span>
            {course.is_featured && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-[#FF7A00] text-white flex items-center gap-1 shadow-xs">
                <Sparkles className="w-3 h-3 fill-white" /> Destacado
              </span>
            )}
          </div>

          {/* Aula Virtual Badge */}
          <div className="absolute bottom-3 right-3 z-10">
            <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[10px] font-bold text-slate-200 border border-white/20 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Aula Virtual</span>
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span className="bg-slate-100 px-2.5 py-0.5 rounded-md text-slate-700 font-bold border border-slate-200 text-[11px]">
                {course.code}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Nivel {course.level}
              </span>
            </div>

            <h3 className="text-lg font-black text-slate-950 font-display group-hover:text-[#0067FF] transition-colors line-clamp-2 leading-snug pt-1">
              <Link href={`/cursos/${course.id}`} className="hover:underline">
                {course.title}
              </Link>
            </h3>

            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Academic Meta Info */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2 truncate">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-[#0067FF] flex items-center justify-center shrink-0 border border-blue-200 text-[10px] font-bold">
                  {course.instructor_name?.charAt(0) || 'D'}
                </div>
                <span className="truncate font-semibold text-slate-700" title={course.instructor_name}>
                  {course.instructor_name}
                </span>
              </div>
              <div className="flex items-center gap-1 text-slate-500 shrink-0 font-mono text-[11px]">
                <Clock className="w-3.5 h-3.5" />
                <span>{course.duration_hours} hrs</span>
              </div>
            </div>

            {feedback && (
              <div className={`p-2 rounded-xl text-xs flex items-center gap-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}>
                {feedback.type === 'success' ? (
                  <Check className="w-4 h-4 shrink-0 text-emerald-500" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                )}
                <span className="leading-tight text-[11px] font-medium">{feedback.text}</span>
              </div>
            )}

            {/* Actions Row */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <Link
                href={`/cursos/${course.id}`}
                className="text-xs font-bold text-[#0067FF] hover:underline flex items-center gap-1"
              >
                <span>Ver Temario</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              {existingEnrollment ? (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openCourseModal('buzon')}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
                    title="Buzón Digital de Tareas"
                  >
                    <FileUp className="w-4 h-4 text-[#0067FF]" />
                  </button>

                  <button
                    onClick={() => openCourseModal('moodle')}
                    className="px-3.5 py-2 rounded-xl bg-[#0067FF] hover:bg-[#0052CC] text-white text-xs font-black flex items-center gap-1.5 shadow-sm uppercase tracking-wider transition-all"
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Aula Moodle</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={loading}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#0067FF] text-white text-xs font-black uppercase tracking-wider transition-all shadow-xs hover:scale-102 disabled:opacity-50"
                >
                  {loading ? 'Matriculando...' : 'Inscribirme'}
                </button>
              )}
            </div>
          </div>
        </div>

      </div>

      {showMoodleModal && (
        <MoodleLauncherModal
          isOpen={showMoodleModal}
          onClose={() => setShowMoodleModal(false)}
          courseTitle={course.title}
          moodleCourseId={course.moodle_course_id || 2}
          initialTab={modalInitialTab}
        />
      )}
    </>
  );
};
