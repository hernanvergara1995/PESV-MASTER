import React, { useState } from 'react';
import { Camera, CheckCircle, XCircle } from 'lucide-react';

export const InspectionForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const items = [
    "Frenos (Líquido, Pedal)", "Llantas (Presión, Labrado)", "Luces (Altas, Bajas, Direccionales)", 
    "Espejos y Vidrios", "Cinturones de Seguridad", "Niveles (Aceite, Agua, Limpiabrisas)", "Equipo de Carretera"
  ];

  if (submitted) {
    return (
      <div className="bg-green-50 p-8 rounded-xl border border-green-200 text-center">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-green-800">Inspección Registrada</h3>
        <p className="text-green-600 mt-2">El vehículo ha sido habilitado para operar hoy.</p>
        <button onClick={() => setSubmitted(false)} className="mt-6 text-green-700 font-medium underline">Nueva Inspección</button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 max-w-md mx-auto">
      <div className="p-4 bg-blue-600 text-white rounded-t-xl">
        <h3 className="font-bold text-lg">Inspección Preoperacional</h3>
        <p className="text-blue-100 text-xs">Paso 16 - Diario</p>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Placa del Vehículo</label>
          <input type="text" className="w-full p-2 border rounded bg-slate-50" placeholder="AAA-123" />
        </div>
        
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50">
              <span className="text-sm font-medium text-slate-700">{item}</span>
              <div className="flex gap-2">
                <button className="p-2 rounded-full bg-slate-100 text-slate-400 hover:bg-green-100 hover:text-green-600 focus:bg-green-600 focus:text-white transition">
                   <CheckCircle className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full bg-slate-100 text-slate-400 hover:bg-red-100 hover:text-red-600 focus:bg-red-600 focus:text-white transition">
                   <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
            <button className="w-full py-3 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center gap-2 text-slate-500 hover:bg-slate-50 transition">
                <Camera className="w-5 h-5" />
                <span>Adjuntar Evidencia Fotográfica</span>
            </button>
        </div>

        <button 
          onClick={() => setSubmitted(true)}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-200 hover:bg-blue-700 transition"
        >
          Enviar Reporte
        </button>
      </div>
    </div>
  );
};