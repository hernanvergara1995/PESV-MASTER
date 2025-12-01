import { OrganizationType, PesvLevel, Phase, StepStatus, PesvStep } from '../types';

export const determinePesvLevel = (
  type: OrganizationType,
  fleetSize: number,
  driverCount: number
): PesvLevel => {
  if (type === OrganizationType.TRANSPORT) {
    // Logic for Transport Companies (Page 14 of PDF)
    if (fleetSize > 50 || driverCount > 50) return PesvLevel.ADVANCED;
    if ((fleetSize >= 20 && fleetSize <= 50) || (driverCount >= 20 && driverCount <= 50)) return PesvLevel.STANDARD;
    if ((fleetSize >= 11 && fleetSize <= 19) || (driverCount >= 2 && driverCount <= 19)) return PesvLevel.BASIC;
    return PesvLevel.BASIC; // Default fallback for smaller entities mandated to report
  } else {
    // Logic for Other Organizations
    if (fleetSize > 100 || driverCount > 100) return PesvLevel.ADVANCED;
    if ((fleetSize >= 50 && fleetSize <= 100) || (driverCount >= 50 && driverCount <= 100)) return PesvLevel.STANDARD;
    if ((fleetSize >= 11 && fleetSize <= 49) || (driverCount >= 2 && driverCount <= 49)) return PesvLevel.BASIC;
    return PesvLevel.BASIC;
  }
};

export const INITIAL_STEPS: PesvStep[] = [
  // Phase 1: Planear
  { id: 1, title: 'Líder del diseño e implementación', description: 'Designación formal del responsable.', phase: Phase.PLAN, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 2, title: 'Comité de seguridad vial', description: 'Conformación del comité paritario.', phase: Phase.PLAN, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 3, title: 'Política de Seguridad Vial', description: 'Documento firmado por la alta dirección.', phase: Phase.PLAN, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 4, title: 'Liderazgo y compromiso', description: 'Evidencias de participación directiva.', phase: Phase.PLAN, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 5, title: 'Diagnóstico', description: 'Evaluación inicial de la organización.', phase: Phase.PLAN, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 6, title: 'Caracterización y evaluación de riesgos', description: 'Matriz de riesgos viales.', phase: Phase.PLAN, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 7, title: 'Objetivos y metas', description: 'Definición clara de metas medibles.', phase: Phase.PLAN, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 8, title: 'Programas de gestión de riesgos', description: 'Velocidad, Fatiga, Distracción, Alcohol.', phase: Phase.PLAN, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  
  // Phase 2: Hacer
  { id: 9, title: 'Plan anual de trabajo', description: 'Cronograma de actividades.', phase: Phase.DO, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 10, title: 'Competencia y plan de formación', description: 'Capacitación a conductores.', phase: Phase.DO, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 11, title: 'Responsabilidad y comportamiento', description: 'Roles y responsabilidades.', phase: Phase.DO, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 12, title: 'Plan de preparación ante emergencias', description: 'Protocolos de atención a víctimas.', phase: Phase.DO, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 13, title: 'Investigación interna de siniestros', description: 'Análisis de accidentes.', phase: Phase.DO, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 14, title: 'Vías seguras administradas', description: 'Si la empresa administra vías privadas.', phase: Phase.DO, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 15, title: 'Planificación de desplazamientos', description: 'Rutas seguras y horarios.', phase: Phase.DO, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 16, title: 'Inspección de vehículos', description: 'Preoperacional diario.', phase: Phase.DO, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 17, title: 'Mantenimiento de vehículos', description: 'Preventivo y correctivo.', phase: Phase.DO, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 18, title: 'Gestión del cambio y contratistas', description: 'Control de terceros.', phase: Phase.DO, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 19, title: 'Archivo y retención documental', description: 'Gestión documental de evidencias.', phase: Phase.DO, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },

  // Phase 3: Verificar
  { id: 20, title: 'Indicadores y reportes', description: 'Medición del desempeño (TSV, etc).', phase: Phase.CHECK, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 21, title: 'Registro y análisis estadístico', description: 'Base de datos de siniestralidad.', phase: Phase.CHECK, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 22, title: 'Auditoría anual', description: 'Auditoría interna de cumplimiento.', phase: Phase.CHECK, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },

  // Phase 4: Actuar
  { id: 23, title: 'Mejora continua y acciones', description: 'Preventivas y correctivas.', phase: Phase.ACT, appliesTo: [PesvLevel.BASIC, PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
  { id: 24, title: 'Mecanismos de comunicación', description: 'Participación de los trabajadores.', phase: Phase.ACT, appliesTo: [PesvLevel.STANDARD, PesvLevel.ADVANCED], status: StepStatus.PENDING, progress: 0 },
];

export const getStepsForLevel = (level: PesvLevel): PesvStep[] => {
  return INITIAL_STEPS.map(step => {
    const isApplicable = step.appliesTo.includes(level);
    return {
      ...step,
      status: isApplicable ? StepStatus.PENDING : StepStatus.NOT_APPLICABLE
    };
  });
};