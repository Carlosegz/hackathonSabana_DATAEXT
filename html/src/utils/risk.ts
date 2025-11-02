export type RiskLevel = 'Bajo' | 'Medio' | 'Alto';

const defaultStyles = {
  badge: 'bg-lagoon-100 text-lagoon-700 dark:bg-lagoon-100/20 dark:text-lagoon-200',
  ring: 'ring-lagoon-300/70 dark:ring-lagoon-300/40',
  text: 'text-lagoon-700 dark:text-lagoon-200'
};

const riskStyles: Record<RiskLevel, { badge: string; ring: string; text: string }> = {
  Bajo: {
    badge: 'bg-moss-200 text-moss-700 dark:bg-moss-200/20 dark:text-moss-200',
    ring: 'ring-moss-300/80 dark:ring-moss-300/40',
    text: 'text-moss-600 dark:text-moss-200'
  },
  Medio: {
    badge: 'bg-clay-200 text-clay-500 dark:bg-clay-200/20 dark:text-clay-200',
    ring: 'ring-clay-300/70 dark:ring-clay-300/40',
    text: 'text-clay-500 dark:text-clay-200'
  },
  Alto: {
    badge: 'bg-rose-200 text-rose-700 dark:bg-rose-200/20 dark:text-rose-300',
    ring: 'ring-rose-300/80 dark:ring-rose-300/50',
    text: 'text-rose-600 dark:text-rose-300'
  }
};

export const getRiskStyle = (risk: string) => {
  const normalized = (risk.charAt(0).toUpperCase() + risk.slice(1).toLowerCase()) as RiskLevel;
  return riskStyles[normalized] ?? defaultStyles;
};

export const riskAdvisories: Record<RiskLevel, string[]> = {
  Bajo: [
    'Mantener canales de drenaje limpios y libres de residuos.',
    'Compartir el reporte con líderes comunitarios.',
    'Verificar funcionamiento de sensores locales una vez por semana.'
  ],
  Medio: [
    'Coordinar simulacros de evacuación con la comunidad.',
    'Monitorear el caudal cada 6 horas y registrar datos.',
    'Revisar puntos críticos de acumulación de sedimentos.'
  ],
  Alto: [
    'Activar plan de emergencia y rutas de evacuación.',
    'Establecer turnos de vigilancia y notificación por radio.',
    'Coordinar con autoridades locales el despliegue de albergues temporales.'
  ]
};

export const probabilityToRisk = (probability: number): RiskLevel => {
  if (probability >= 70) {
    return 'Alto';
  }

  if (probability >= 35) {
    return 'Medio';
  }

  return 'Bajo';
};
