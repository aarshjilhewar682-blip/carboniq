import React from 'react';
import { Award, Cloud, Flame, Trees } from 'lucide-react';
import { formatKg, formatNumber, formatTons } from '../utils/formatters';

export default function KpiCards({ result, simulated }) {
  const hasSimulation = simulated.savedAnnualKg > 1;
  const activeTons = hasSimulation ? simulated.projectedAnnualTons : result.totalAnnualTons;
  const activeRating = hasSimulation ? simulated.projectedRating : result.rating;
  const activeTrees = hasSimulation ? simulated.projectedTrees : result.treesNeeded;
  const parisDelta = activeTons - result.comparisons.parisTargetTons;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* KPI 1: Total Annual CO2e */}
      <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {hasSimulation ? 'Projected Annual CO₂e' : 'Total Annual CO₂e'}
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
                {formatTons(activeTons)}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                tons/yr
              </span>
            </div>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
            <Cloud className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-slate-600 dark:text-slate-300">
            {formatKg(result.totalMonthlyKg)}/mo baseline
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 font-semibold ${
              parisDelta <= 0
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
            }`}
          >
            {parisDelta <= 0
              ? `${formatTons(Math.abs(parisDelta))}t under Paris 2.0t`
              : `+${formatTons(parisDelta)}t vs Paris 2.0t`}
          </span>
        </div>
      </div>

      {/* KPI 2: Trees Needed to Offset */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Trees Needed to Offset
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
                {formatNumber(activeTrees)}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                trees/yr
              </span>
            </div>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-teal-500/15 text-teal-500 flex items-center justify-center shrink-0">
            <Trees className="h-5 w-5" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {hasSimulation && result.treesNeeded - activeTrees > 0 ? (
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              {formatNumber(result.treesNeeded - activeTrees)} fewer trees needed with What-If plan
            </span>
          ) : (
            'Based on ~21.8 kg CO₂e absorbed per mature tree annually'
          )}
        </p>
      </div>

      {/* KPI 3: Sustainability Rating */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Sustainability Rating
            </span>
            <div className="mt-2 flex items-center gap-3">
              <span
                className="inline-flex h-11 min-w-[2.75rem] px-2.5 items-center justify-center rounded-xl text-2xl font-extrabold font-mono text-slate-950 shadow-md"
                style={{ backgroundColor: activeRating.color }}
              >
                {activeRating.grade}
              </span>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {activeRating.label}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Scale A+ (≤1.5t) to F (&gt;9t)
                </div>
              </div>
            </div>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
            <Award className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* KPI 4: Top Emission Source */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Top Emission Driver
            </span>
            <div className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
              {result.topCategoryLabel}
            </div>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
            <Flame className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Share of footprint</span>
          <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
            {result.categoryItems
              .find((c) => c.key === result.topCategory)
              ?.percentage.toFixed(1)}
            % ({formatKg(result.breakdown[result.topCategory])})
          </span>
        </div>
      </div>
    </div>
  );
}
