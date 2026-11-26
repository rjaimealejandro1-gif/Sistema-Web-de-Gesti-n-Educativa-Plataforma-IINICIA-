import React from 'react';
import { UserRole } from '@/types';
import { ShieldCheck, UserCheck, GraduationCap, School, FileText } from 'lucide-react';

interface RoleBadgeProps {
  role: UserRole;
  showIcon?: boolean;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, showIcon = true }) => {
  const configs: Record<UserRole, { label: string; bg: string; text: string; border: string; icon: React.ReactNode }> = {
    administrador: {
      label: 'Administrador General',
      bg: 'bg-purple-900/30',
      text: 'text-purple-300',
      border: 'border-purple-500/40',
      icon: <ShieldCheck className="w-3.5 h-3.5 mr-1 text-purple-400" />
    },
    coordinador: {
      label: 'Coordinador Académico',
      bg: 'bg-blue-900/30',
      text: 'text-blue-300',
      border: 'border-blue-500/40',
      icon: <UserCheck className="w-3.5 h-3.5 mr-1 text-blue-400" />
    },
    profesor: {
      label: 'Docente / Profesor',
      bg: 'bg-emerald-900/30',
      text: 'text-emerald-300',
      border: 'border-emerald-500/40',
      icon: <School className="w-3.5 h-3.5 mr-1 text-emerald-400" />
    },
    estudiante: {
      label: 'Estudiante Activo',
      bg: 'bg-indigo-900/30',
      text: 'text-indigo-300',
      border: 'border-indigo-500/40',
      icon: <GraduationCap className="w-3.5 h-3.5 mr-1 text-indigo-400" />
    },
    aspirante: {
      label: 'Aspirante / Nuevo Ingreso',
      bg: 'bg-amber-900/30',
      text: 'text-amber-300',
      border: 'border-amber-500/40',
      icon: <FileText className="w-3.5 h-3.5 mr-1 text-amber-400" />
    }
  };

  const config = configs[role] || configs.estudiante;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}>
      {showIcon && config.icon}
      {config.label}
    </span>
  );
};
