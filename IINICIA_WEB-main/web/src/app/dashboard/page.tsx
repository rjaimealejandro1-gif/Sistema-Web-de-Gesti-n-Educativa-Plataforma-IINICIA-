'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

export default function DashboardRouterPage() {
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    switch (role) {
      case 'administrador':
        router.replace('/dashboard/admin');
        break;
      case 'coordinador':
        router.replace('/dashboard/coordinador');
        break;
      case 'profesor':
        router.replace('/dashboard/profesor');
        break;
      case 'estudiante':
        router.replace('/dashboard/estudiante');
        break;
      case 'aspirante':
        router.replace('/dashboard/aspirante');
        break;
      default:
        router.replace('/dashboard/estudiante');
        break;
    }
  }, [role, router]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex items-center gap-3 text-slate-300 font-bold text-sm">
        <div className="w-6 h-6 border-2 border-iinicia-500 border-t-transparent rounded-full animate-spin" />
        <span>Cargando panel según tu rol ({role})...</span>
      </div>
    </div>
  );
}
