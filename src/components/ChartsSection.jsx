import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatKg, formatTons } from '../utils/formatters';

const CATEGORY_COLORS = {
  transportation: '#10b981', // Emerald
  electricity: '#06b6d4', // Cyan-Teal
  lifestyle: '#8b5cf6', // Violet accent for contrast
};

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2.5 shadow-xl text-xs">
      <div className="font-bold text-slate-900 dark:text-white mb-1">{item.name}</div>
      <div className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
        {formatKg(item.annualKg)} / yr ({item.percentage.toFixed(1)}%)
      </div>
      <div className="font-mono text-slate-500 dark:text-slate-400">
        {formatKg(item.monthlyKg)} / month
      </div>
    </div>
  );
}

function BenchmarkTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2.5 shadow-xl text-xs">
      <div className="font-bold text-slate-900 dark:text-white mb-1">{item.label}</div>
      <div className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
        {formatTons(item.tons)} metric tons CO₂e / yr
      </div>
      <div className="text-slate-500 dark:text-slate-400 mt-0.5">{item.note}</div>
    </div>
  );
}

export default function ChartsSection({ result, simulated, darkMode }) {
  const hasSimulation = simulated.savedAnnualKg > 1;
  const axisTickColor = darkMode ? '#94a3b8' : '#475569';
  const gridColor = darkMode ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)';

  const donutData = result.categoryItems.map((item) => ({
    ...item,
    color: CATEGORY_COLORS[item.key] || '#10b981',
  }));

  const barData = [
    {
      label: 'Your Baseline',
      tons: Number(result.totalAnnualTons.toFixed(2)),
      fill: '#10b981',
      note: 'Current calculated footprint',
    },
    ...(hasSimulation
      ? [
          {
            label: 'Simulated',
            tons: Number(simulated.projectedAnnualTons.toFixed(2)),
            fill: '#34d399',
            note: `Saves ${formatTons(simulated.savedAnnualTons)} t/yr`,
          },
        ]
      : []),
    {
      label: 'India Avg',
      tons: result.comparisons.indiaAvgTons,
      fill: '#06b6d4',
      note: 'Per-capita national average (~2.0 t)',
    },
    {
      label: 'Global Avg',
      tons: result.comparisons.globalAvgTons,
      fill: '#f59e0b',
      note: 'Global per-capita average (~4.7 t)',
    },
    {
      label: 'Paris Target',
      tons: result.comparisons.parisTargetTons,
      fill: '#22c55e',
      note: '2050 sustainable 1.5°C pathway',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card rounded-3xl p-5 sm:p-6 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Emissions by Category
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Share of your {formatKg(result.totalAnnualKg)} annual footprint
            </p>
          </div>
          <span className="text-xs font-mono font-semibold rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-emerald-600 dark:text-emerald-400">
            {formatTons(result.totalAnnualTons)} t/yr
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                dataKey="annualKg"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={64}
                outerRadius={94}
                paddingAngle={4}
                stroke="none"
              >
                {donutData.map((entry) => (
                  <Cell key={entry.key} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pills Legend */}
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {donutData.map((item) => (
            <div
              key={item.key}
              className="rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white/50 dark:bg-slate-900/45 px-3 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
                  {item.name}
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-sm font-extrabold font-mono text-slate-900 dark:text-white">
                  {item.percentage.toFixed(0)}%
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {formatKg(item.annualKg)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 sm:p-6 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Benchmark Comparison
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Annual metric tons CO₂e vs. National, Global &amp; Paris Target
            </p>
          </div>
          <span className="text-xs font-mono font-semibold rounded-full bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 text-teal-600 dark:text-teal-400">
            Target: 2.0 t
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 14, right: 12, left: -12, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: axisTickColor, fontSize: 11, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                unit="t"
                tick={{ fill: axisTickColor, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<BenchmarkTooltip />} cursor={{ fill: 'rgba(16,185,129,0.08)' }} />
              <ReferenceLine
                y={2.0}
                stroke="#10b981"
                strokeDasharray="5 5"
                strokeWidth={1.5}
              />
              <Bar dataKey="tons" radius={[10, 10, 4, 4]} maxBarSize={52}>
                {barData.map((entry) => (
                  <Cell key={entry.label} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
          <span>
            vs Global Avg (4.7 t):{' '}
            <strong
              className={
                result.comparisons.vsGlobalPct <= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }
            >
              {result.comparisons.vsGlobalPct > 0 ? '+' : ''}
              {result.comparisons.vsGlobalPct.toFixed(0)}%
            </strong>
          </span>
          <span>
            vs India Avg (2.0 t):{' '}
            <strong
              className={
                result.comparisons.vsIndiaPct <= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }
            >
              {result.comparisons.vsIndiaPct > 0 ? '+' : ''}
              {result.comparisons.vsIndiaPct.toFixed(0)}%
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
