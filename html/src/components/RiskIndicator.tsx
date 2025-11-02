import type { LucideIcon } from 'lucide-react';
import { AlertTriangle, ShieldCheck, Waves } from 'lucide-react';
import type { RiskLevel } from '../utils/risk';
import { getRiskStyle, probabilityToRisk } from '../utils/risk';

type RiskIndicatorProps = {
  riskType?: string;
  probability?: number;
};

const iconByRisk: Record<RiskLevel, LucideIcon> = {
  Bajo: ShieldCheck,
  Medio: Waves,
  Alto: AlertTriangle
};

const RiskIndicator = ({ riskType, probability }: RiskIndicatorProps) => {
  const level: RiskLevel = (() => {
    if (riskType) {
      const normalized = (riskType.charAt(0).toUpperCase() + riskType.slice(1).toLowerCase()) as RiskLevel;
      return ['Bajo', 'Medio', 'Alto'].includes(normalized) ? normalized : probabilityToRisk(probability ?? 0);
    }

    return probabilityToRisk(probability ?? 0);
  })();

  const { badge, ring, text } = getRiskStyle(level);
  const Icon = iconByRisk[level] ?? ShieldCheck;

  return (
    <div className={`rounded-3xl bg-white/80 p-6 shadow-lg ring-1 backdrop-blur-md dark:bg-slate-900/60 ${ring}`}>
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${badge}`}>
          <Icon size={16} />
          Nivel {level}
        </span>
        {typeof probability === 'number' && (
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-300">
            {probability.toFixed(0)}%
          </span>
        )}
      </div>
      <p className={`mt-4 text-lg font-semibold ${text}`}>Riesgo proyectado para los próximos 30 días</p>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
        Este indicador integra pronósticos meteorológicos, niveles históricos de caudal y saturación de suelos para anticipar posibles desbordes.
      </p>
    </div>
  );
};

export default RiskIndicator;
