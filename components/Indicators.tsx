import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { BarChart3 } from 'lucide-react';

const tsvData = [
  { name: 'Ene', siniestros: 2, meta: 5 },
  { name: 'Feb', siniestros: 1, meta: 5 },
  { name: 'Mar', siniestros: 4, meta: 5 },
  { name: 'Abr', siniestros: 0, meta: 5 },
  { name: 'May', siniestros: 2, meta: 5 },
  { name: 'Jun', siniestros: 3, meta: 5 },
];

const maintenanceData = [
  { name: 'T1', preventivos: 95, correctivos: 20 },
  { name: 'T2', preventivos: 98, correctivos: 15 },
  { name: 'T3', preventivos: 92, correctivos: 30 },
  { name: 'T4', preventivos: 100, correctivos: 10 },
];

export const Indicators: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Tasa de Siniestros Viales (TSV) - Paso 20
        </h3>
        <p className="text-sm text-slate-500 mb-6">Número de siniestros viales reportados vs Meta mensual permitida.</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={tsvData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="siniestros" stroke="#ef4444" strokeWidth={3} name="Siniestros Reales" />
              <Line type="monotone" dataKey="meta" stroke="#94a3b8" strokeDasharray="5 5" name="Límite (Meta)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-green-600" />
            Cumplimiento Mantenimiento (Preventivo vs Correctivo)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={maintenanceData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="preventivos" fill="#22c55e" radius={[4, 4, 0, 0]} name="% Cumplimiento Preventivo" />
              <Bar dataKey="correctivos" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Cant. Correctivos" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};