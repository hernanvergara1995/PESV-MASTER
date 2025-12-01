import React, { useState } from 'react';
import { OrganizationType, OrganizationProfile, PesvLevel } from '../types';
import { determinePesvLevel, getStepsForLevel } from '../utils/pesvLogic';
import { Car, Truck, Users, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';

interface WizardProps {
  onComplete: (profile: OrganizationProfile) => void;
}

export const Wizard: React.FC<WizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    nit: '',
    type: OrganizationType.OTHER,
    fleetSize: 0,
    driverCount: 0
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const calculateAndSubmit = () => {
    const level = determinePesvLevel(formData.type, formData.fleetSize, formData.driverCount);
    const steps = getStepsForLevel(level);
    
    onComplete({
      ...formData,
      level,
      steps
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-blue-600 p-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-8 h-8" />
            Autodiagnóstico PESV
          </h2>
          <p className="text-blue-100 mt-2">
            Configuración inicial según Resolución 20223040040595
          </p>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800">Información General</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la Organización</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Ej. Logística SAS"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NIT</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="900.000.000-1"
                  value={formData.nit}
                  onChange={(e) => setFormData({...formData, nit: e.target.value})}
                />
              </div>
              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleNext}
                  disabled={!formData.name || !formData.nit}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
                >
                  Siguiente <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800">Misionalidad</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setFormData({...formData, type: OrganizationType.TRANSPORT})}
                  className={`p-6 border-2 rounded-xl flex flex-col items-center gap-4 transition ${
                    formData.type === OrganizationType.TRANSPORT
                      ? 'border-blue-600 bg-blue-50 text-blue-800'
                      : 'border-gray-200 hover:border-blue-300 text-gray-600'
                  }`}
                >
                  <Truck className="w-12 h-12" />
                  <span className="font-semibold">Empresa de Transporte</span>
                  <span className="text-xs text-center text-gray-500">Habilitada por MinTransporte</span>
                </button>
                <button
                  onClick={() => setFormData({...formData, type: OrganizationType.OTHER})}
                  className={`p-6 border-2 rounded-xl flex flex-col items-center gap-4 transition ${
                    formData.type === OrganizationType.OTHER
                      ? 'border-blue-600 bg-blue-50 text-blue-800'
                      : 'border-gray-200 hover:border-blue-300 text-gray-600'
                  }`}
                >
                  <Briefcase className="w-12 h-12" />
                  <span className="font-semibold">Organización Diferente</span>
                  <span className="text-xs text-center text-gray-500">Comercial, Industrial, Servicios...</span>
                </button>
              </div>
              <div className="pt-4 flex justify-between">
                <button onClick={handleBack} className="text-gray-600 hover:text-gray-900">Atrás</button>
                <button
                  onClick={handleNext}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  Siguiente <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800">Tamaño de la Flota y Conductores</h3>
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Car className="text-blue-600" />
                    <label className="text-sm font-semibold text-gray-700">Vehículos Automotores y No Automotores</label>
                  </div>
                  <input
                    type="number"
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    value={formData.fleetSize}
                    onChange={(e) => setFormData({...formData, fleetSize: parseInt(e.target.value) || 0})}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Incluye propios, arrendados, leasing, renting, de intermediación o de colaboradores puestos al servicio de la organización.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="text-blue-600" />
                    <label className="text-sm font-semibold text-gray-700">Conductores Contratados o Administrados</label>
                  </div>
                  <input
                    type="number"
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    value={formData.driverCount}
                    onChange={(e) => setFormData({...formData, driverCount: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={handleBack} className="text-gray-600 hover:text-gray-900">Atrás</button>
                <button
                  onClick={calculateAndSubmit}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition flex items-center gap-2 font-semibold shadow-lg shadow-green-200"
                >
                  Generar Plan Estratégico
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};