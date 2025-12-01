import React from 'react';
import { OrganizationProfile, Phase, StepStatus } from '../types';
import { CheckCircle, Clock, AlertCircle, PlayCircle, FileText, ChevronRight } from 'lucide-react';
import { RiskMatrix } from './RiskMatrix';
import { InspectionForm } from './InspectionForm';
import { Indicators } from './Indicators';

interface DashboardProps {
  profile: OrganizationProfile;
  activePhase: Phase | 'Dashboard';
}

export const Dashboard: React.FC<DashboardProps> = ({ profile, activePhase }) => {
  const stepsToDisplay = activePhase === 'Dashboard' 
    ? profile.steps 
    : profile.steps.filter(s => s.phase === activePhase);

  const getStatusIcon = (status: StepStatus) => {
    switch (status) {
      case StepStatus.COMPLETED: return <CheckCircle className="w-5 h-5 text-green-500" />;
      case StepStatus.IN_PROGRESS: return <PlayCircle className="w-5 h-5 text-blue-500" />;
      case StepStatus.NOT_APPLICABLE: return <AlertCircle className="w-5 h-5 text-slate-300" />;
      default: return <Clock className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusClass = (status: StepStatus) => {
    switch (status) {
      case StepStatus.COMPLETED: return 'bg-green-50 border-green-100';
      case StepStatus.IN_PROGRESS: return 'bg-white border-blue-200 shadow-blue-100 shadow-sm';
      case StepStatus.NOT_APPLICABLE: return 'bg-slate-50 border-slate-100 opacity-60';
      default: return 'bg-white border-slate-200';
    }
  };

  // Render specific complex components for demo purposes when in specific phases
  if (activePhase === Phase.PLAN) {
      return (
          <div className="space-y-8">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-slate-800">Fase Planear</h2>
                  <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">Pasos 1-8</span>
              </div>
              <RiskMatrix />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stepsToDisplay.filter(s => s.id !== 6).map(step => (
                      <StepCard key={step.id} step={step} getStatusClass={getStatusClass} getStatusIcon={getStatusIcon} />
                  ))}
              </div>
          </div>
      )
  }

  if (activePhase === Phase.DO) {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Fase Hacer</h2>
                <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">Pasos 9-19</span>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 grid grid-cols-1 gap-4">
                    {stepsToDisplay.filter(s => s.id !== 16).map(step => (
                        <StepCard key={step.id} step={step} getStatusClass={getStatusClass} getStatusIcon={getStatusIcon} />
                    ))}
                </div>
                <div className="lg:col-span-1">
                     <div className="sticky top-6">
                        <InspectionForm />
                     </div>
                </div>
            </div>
        </div>
    )
  }

  if (activePhase === Phase.CHECK) {
      return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Fase Verificar</h2>
                <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">Pasos 20-22</span>
            </div>
            <Indicators />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {stepsToDisplay.filter(s => s.id !== 20).map(step => (
                    <StepCard key={step.id} step={step} getStatusClass={getStatusClass} getStatusIcon={getStatusIcon} />
                ))}
            </div>
        </div>
      )
  }

  // Dashboard Overview
  const progress = Math.round((profile.steps.filter(s => s.status === StepStatus.COMPLETED).length / profile.steps.filter(s => s.status !== StepStatus.NOT_APPLICABLE).length) * 100) || 0;

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Estado General del PESV</h2>
        <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
                <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="font-bold text-blue-600 text-xl">{progress}%</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Total Pasos" value={profile.steps.length} color="text-slate-700" />
            <StatCard label="Aplica" value={profile.steps.filter(s => s.status !== StepStatus.NOT_APPLICABLE).length} color="text-blue-600" />
            <StatCard label="Completados" value={profile.steps.filter(s => s.status === StepStatus.COMPLETED).length} color="text-green-600" />
            <StatCard label="Pendientes" value={profile.steps.filter(s => s.status === StepStatus.PENDING).length} color="text-orange-500" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-700 mb-4">Resumen de Pasos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {stepsToDisplay.map((step) => (
            <StepCard key={step.id} step={step} getStatusClass={getStatusClass} getStatusIcon={getStatusIcon} />
            ))}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, color }: { label: string, value: number, color: string }) => (
    <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 text-center">
        <div className={`text-3xl font-bold ${color}`}>{value}</div>
        <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">{label}</div>
    </div>
);

const StepCard = ({ step, getStatusClass, getStatusIcon }: any) => (
    <div className={`p-5 rounded-xl border transition-all hover:shadow-md group cursor-pointer ${getStatusClass(step.status)}`}>
        <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Paso {step.id}</span>
        {getStatusIcon(step.status)}
        </div>
        <h4 className="font-semibold text-slate-800 mb-1 group-hover:text-blue-700 transition-colors">{step.title}</h4>
        <p className="text-sm text-slate-500 line-clamp-2">{step.description}</p>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
            Gestionar <ChevronRight className="w-3 h-3" />
        </div>
    </div>
);
