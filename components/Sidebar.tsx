import React from 'react';
import { Phase, OrganizationProfile, PesvLevel } from '../types';
import { LayoutDashboard, ClipboardList, HardHat, CheckSquare, RefreshCcw, LogOut } from 'lucide-react';

interface SidebarProps {
  profile: OrganizationProfile;
  currentPhase: Phase | 'Dashboard';
  setCurrentPhase: (phase: Phase | 'Dashboard') => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ profile, currentPhase, setCurrentPhase, onLogout }) => {
  const getLevelBadgeColor = (level: PesvLevel) => {
    switch (level) {
      case PesvLevel.BASIC: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case PesvLevel.STANDARD: return 'bg-blue-100 text-blue-800 border-blue-200';
      case PesvLevel.ADVANCED: return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const navItems = [
    { id: 'Dashboard', label: 'Tablero General', icon: LayoutDashboard },
    { id: Phase.PLAN, label: 'Fase 1: Planear', icon: ClipboardList },
    { id: Phase.DO, label: 'Fase 2: Hacer', icon: HardHat },
    { id: Phase.CHECK, label: 'Fase 3: Verificar', icon: CheckSquare },
    { id: Phase.ACT, label: 'Fase 4: Actuar', icon: RefreshCcw },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0 shadow-lg z-10">
      <div className="p-6 border-b border-slate-100">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">PESV <span className="text-blue-600">Master 360</span></h1>
        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500 font-medium uppercase mb-1">Organización</p>
          <p className="font-semibold text-slate-700 truncate" title={profile.name}>{profile.name}</p>
          <div className={`mt-2 inline-block px-2 py-0.5 rounded text-xs font-semibold border ${getLevelBadgeColor(profile.level)}`}>
            Nivel {profile.level}
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPhase(item.id as Phase | 'Dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
              currentPhase === item.id
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon className={`w-5 h-5 ${currentPhase === item.id ? 'text-blue-600' : 'text-slate-400'}`} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};