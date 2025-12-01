export enum PesvLevel {
  BASIC = 'Básico',
  STANDARD = 'Estándar',
  ADVANCED = 'Avanzado',
  NONE = 'No Aplica / Simplificado'
}

export enum OrganizationType {
  TRANSPORT = 'Empresa de Transporte',
  OTHER = 'Organización Diferente al Transporte'
}

export enum StepStatus {
  PENDING = 'Pendiente',
  IN_PROGRESS = 'En Proceso',
  COMPLETED = 'Completado',
  NOT_APPLICABLE = 'No Aplica'
}

export enum Phase {
  PLAN = 'Planear',
  DO = 'Hacer',
  CHECK = 'Verificar',
  ACT = 'Actuar'
}

export interface PesvStep {
  id: number;
  title: string;
  description: string;
  phase: Phase;
  appliesTo: PesvLevel[]; // Levels where this step is mandatory
  status: StepStatus;
  progress: number; // 0-100
}

export interface OrganizationProfile {
  name: string;
  nit: string;
  type: OrganizationType;
  fleetSize: number;
  driverCount: number;
  level: PesvLevel;
  steps: PesvStep[];
}

// Risk Matrix Types (Step 6)
export interface RiskFactor {
  id: string;
  process: string;
  hazard: string; // Peligro
  risk: string; // Riesgo
  probability: 1 | 2 | 3; // 3: Frecuente, 2: Ocasional, 1: Esporádica
  impact: 1 | 2 | 3 | 4; // Based on severity
  level: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
  controls: string;
}

// Indicator Types (Step 20)
export interface Indicator {
  id: string;
  name: string;
  formula: string;
  periodicity: string;
  data: { period: string; value: number; target: number }[];
}