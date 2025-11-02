type ProbabilityGaugeProps = {
  probability?: number | null;
};

const ProbabilityGauge = ({ probability }: ProbabilityGaugeProps) => {
  const safeProbability = Math.max(0, Math.min(probability ?? 0, 100));

  return (
    <div className="rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-md dark:bg-slate-900/60 dark:ring-slate-800/80">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
          Probabilidad estimada
        </p>
        <span className="text-2xl font-bold text-lagoon-700 dark:text-lagoon-200">{safeProbability.toFixed(0)}%</span>
      </div>
      <div className="mt-5 h-3 rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-moss-400 via-clay-400 to-rose-400 transition-all duration-700"
          style={{ width: `${safeProbability}%` }}
        />
      </div>
      <div className="mt-3 flex justify-between text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
        <span>Bajo</span>
        <span>Medio</span>
        <span>Alto</span>
      </div>
    </div>
  );
};

export default ProbabilityGauge;
