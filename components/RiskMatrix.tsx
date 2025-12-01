import React, { useState } from 'react';
import { RiskFactor } from '../types';
import { Plus, AlertTriangle, Trash2 } from 'lucide-react';

export const RiskMatrix: React.FC = () => {
  const [risks, setRisks] = useState<RiskFactor[]>([
    { id: '1', process: 'Logística', hazard: 'Exceso de velocidad', risk: 'Colisión', probability: 3, impact: 4, level: 'Crítico', controls: 'GPS, Capacitación' }
  ]);
  
  const [newRisk, setNewRisk] = useState<Partial<RiskFactor>>({
    process: '', hazard: '', risk: '', probability: 1, impact: 1, controls: ''
  });

  const calculateLevel = (prob: number, imp: number): 'Bajo' | 'Medio' | 'Alto' | 'Crítico' => {
    const val = prob * imp; // Simplified heatmap logic (3x4 matrix usually)
    if (val >= 9) return 'Crítico';
    if (val >= 6) return 'Alto';
    if (val >= 3) return 'Medio';
    return 'Bajo';
  };

  const addRisk = () => {
    if (!newRisk.process || !newRisk.hazard) return;
    const probability = newRisk.probability as 1|2|3;
    const impact = newRisk.impact as 1|2|3|4;
    
    const risk: RiskFactor = {
      id: Math.random().toString(),
      process: newRisk.process!,
      hazard: newRisk.hazard!,
      risk: newRisk.risk || '',
      probability,
      impact,
      level: calculateLevel(probability, impact),
      controls: newRisk.controls || ''
    };
    
    setRisks([...risks, risk]);
    setNewRisk({ process: '', hazard: '', risk: '', probability: 1, impact: 1, controls: '' });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <AlertTriangle className="text-orange-500 w-5 h-5" />
          Matriz de Riesgos Viales (Paso 6)
        </h3>
        <span className="text-xs text-slate-500">Basado en ISO 31000 / GTC 45</span>
      </div>
      
      {/* Input Form */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 bg-slate-50/50 border-b border-slate-200">
        <div className="col-span-1">
            <input placeholder="Proceso (Ej. Transporte)" className="w-full text-sm p-2 border rounded" value={newRisk.process} onChange={e => setNewRisk({...newRisk, process: e.target.value})} />
        </div>
        <div className="col-span-1">
            <input placeholder="Peligro (Fuente)" className="w-full text-sm p-2 border rounded" value={newRisk.hazard} onChange={e => setNewRisk({...newRisk, hazard: e.target.value})} />
        </div>
        <div className="col-span-1">
            <select className="w-full text-sm p-2 border rounded" value={newRisk.probability} onChange={e => setNewRisk({...newRisk, probability: parseInt(e.target.value) as any})}>
                <option value={3}>3. Frecuente</option>
                <option value={2}>2. Ocasional</option>
                <option value={1}>1. Esporádico</option>
            </select>
        </div>
        <div className="col-span-1">
            <select className="w-full text-sm p-2 border rounded" value={newRisk.impact} onChange={e => setNewRisk({...newRisk, impact: parseInt(e.target.value) as any})}>
                <option value={4}>4. Mortal</option>
                <option value={3}>3. Grave</option>
                <option value={2}>2. Leve</option>
                <option value={1}>1. Insignificante</option>
            </select>
        </div>
        <div className="col-span-1">
            <input placeholder="Controles" className="w-full text-sm p-2 border rounded" value={newRisk.controls} onChange={e => setNewRisk({...newRisk, controls: e.target.value})} />
        </div>
        <button onClick={addRisk} className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700 flex items-center justify-center gap-1 text-sm font-medium">
            <Plus className="w-4 h-4" /> Agregar
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-3">Proceso</th>
              <th className="px-6 py-3">Peligro</th>
              <th className="px-6 py-3">Nivel Riesgo</th>
              <th className="px-6 py-3">Prob. x Imp.</th>
              <th className="px-6 py-3">Controles</th>
              <th className="px-6 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((r) => (
              <tr key={r.id} className="bg-white border-b hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{r.process}</td>
                <td className="px-6 py-4">{r.hazard}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    r.level === 'Crítico' ? 'bg-red-100 text-red-800' :
                    r.level === 'Alto' ? 'bg-orange-100 text-orange-800' :
                    r.level === 'Medio' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {r.level}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500">{r.probability} x {r.impact}</td>
                <td className="px-6 py-4 text-slate-500">{r.controls}</td>
                <td className="px-6 py-4">
                  <button onClick={() => setRisks(risks.filter(x => x.id !== r.id))} className="text-red-500 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {risks.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-slate-400 italic">
                  No hay riesgos identificados aún. Utilice el formulario superior.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};