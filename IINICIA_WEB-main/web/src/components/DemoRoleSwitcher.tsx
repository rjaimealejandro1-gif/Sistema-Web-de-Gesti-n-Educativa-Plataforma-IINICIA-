'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';
import { UserRole } from '@/types';
import { SlidersHorizontal } from 'lucide-react';

export const DemoRoleSwitcher: React.FC = () => {
  const { role, switchDemoRole } = useAuth();

  const roles: { key: UserRole; label: string }[] = [
    { key: 'administrador', label: 'Admin' },
    { key: 'coordinador', label: 'Coordinador' },
    { key: 'profesor', label: 'Profesor' },
    { key: 'estudiante', label: 'Estudiante' },
    { key: 'aspirante', label: 'Aspirante' },
  ];

  return (
    <div className="bg-white/95 backdrop-blur-md border border-slate-200 px-3.5 py-1.5 rounded-2xl shadow-lg inline-flex items-center gap-2 text-xs text-slate-700">
      <div className="flex items-center gap-1 font-semibold text-slate-600 pr-1.5 border-r border-slate-200">
        <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF7A00]" />
        <span className="hidden sm:inline font-bold">Simular Rol:</span>
      </div>
      <div className="flex items-center gap-1 overflow-x-auto">
        {roles.map(r => (
          <button
            key={r.key}
            onClick={() => switchDemoRole(r.key)}
            className={`px-2.5 py-1 rounded-xl transition-all font-medium whitespace-nowrap text-xs ${
              role === r.key
                ? 'bg-[#0067FF] text-white shadow-sm font-bold'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
};
