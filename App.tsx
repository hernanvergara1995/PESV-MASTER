import React, { useState, useEffect } from 'react';
import { Wizard } from './components/Wizard';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { OrganizationProfile, Phase } from './types';

function App() {
  const [profile, setProfile] = useState<OrganizationProfile | null>(null);
  const [currentPhase, setCurrentPhase] = useState<Phase | 'Dashboard'>('Dashboard');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading auth/data
  useEffect(() => {
    const stored = localStorage.getItem('pesv_profile');
    if (stored) {
      setProfile(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const handleWizardComplete = (newProfile: OrganizationProfile) => {
    setProfile(newProfile);
    localStorage.setItem('pesv_profile', JSON.stringify(newProfile));
  };

  const handleLogout = () => {
    setProfile(null);
    localStorage.removeItem('pesv_profile');
  };

  if (isLoading) {
    return <div className="h-screen flex items-center justify-center bg-slate-50 text-slate-400">Cargando Master 360...</div>;
  }

  if (!profile) {
    return <Wizard onComplete={handleWizardComplete} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar 
        profile={profile} 
        currentPhase={currentPhase} 
        setCurrentPhase={setCurrentPhase}
        onLogout={handleLogout}
      />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center">
            <div>
                <h2 className="text-3xl font-bold text-slate-900">
                    {currentPhase === 'Dashboard' ? 'Tablero de Control' : currentPhase}
                </h2>
                <p className="text-slate-500 mt-1">
                    Gestiona tu Plan Estratégico de Seguridad Vial
                </p>
            </div>
            <div className="flex gap-3">
                 <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50">
                     Soporte
                 </button>
                 <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm shadow-blue-200">
                     Descargar Reporte PDF
                 </button>
            </div>
        </header>
        
        <Dashboard profile={profile} activePhase={currentPhase} />
      </main>
    </div>
  );
}

export default App;