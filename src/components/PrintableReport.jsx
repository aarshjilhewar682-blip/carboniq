import React from 'react';
import { COMMUTE_MODES, COOKING_FUELS, DIET_TYPES, RENEWABLE_OPTIONS } from '../constants/emissionFactors';
import { formatKg, formatNumber, formatTons } from '../utils/formatters';

export default function PrintableReport({ formData, result, simulated, aiPlan, unitSystem }) {
  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const hasSimulation = simulated.savedAnnualKg > 1;

  return (
    <div className="hidden print-only text-slate-900 bg-white p-2 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between border-b-2 border-emerald-600 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            CarbonIQ – Personal Carbon Action Plan
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Generated on {generatedDate} • Units: {unitSystem === 'imperial' ? 'Imperial' : 'Metric'}
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs uppercase font-bold text-emerald-700">Sustainability Rating</div>
          <div className="text-2xl font-extrabold font-mono">
            {result.rating.grade} ({result.rating.label})
          </div>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-4 gap-3">
        <div className="border border-slate-300 rounded-lg p-3">
          <div className="text-[10px] uppercase font-semibold text-slate-500">Annual Footprint</div>
          <div className="text-lg font-bold font-mono">{formatTons(result.totalAnnualTons)} t CO₂e</div>
          <div className="text-[11px] text-slate-600">{formatKg(result.totalAnnualKg)}/yr</div>
        </div>
        <div className="border border-slate-300 rounded-lg p-3">
          <div className="text-[10px] uppercase font-semibold text-slate-500">Monthly Average</div>
          <div className="text-lg font-bold font-mono">{formatKg(result.totalMonthlyKg)}</div>
          <div className="text-[11px] text-slate-600">vs Paris 2.0 t/yr target</div>
        </div>
        <div className="border border-slate-300 rounded-lg p-3">
          <div className="text-[10px] uppercase font-semibold text-slate-500">Trees to Offset</div>
          <div className="text-lg font-bold font-mono">{formatNumber(result.treesNeeded)} trees</div>
          <div className="text-[11px] text-slate-600">@ 21.8 kg CO₂e/tree/yr</div>
        </div>
        <div className="border border-slate-300 rounded-lg p-3">
          <div className="text-[10px] uppercase font-semibold text-slate-500">Top Driver</div>
          <div className="text-lg font-bold">{result.topCategoryLabel}</div>
          <div className="text-[11px] text-slate-600">
            {result.categoryItems.find((c) => c.key === result.topCategory)?.percentage.toFixed(1)}%
            share
          </div>
        </div>
      </div>

      {/* Category Breakdown & Profile */}
      <div className="grid grid-cols-2 gap-4">
        <div className="border border-slate-300 rounded-lg p-4">
          <h2 className="text-sm font-bold mb-2">Category Breakdown</h2>
          <table className="w-full text-xs">
            <tbody>
              {result.categoryItems.map((c) => (
                <tr key={c.key} className="border-t border-slate-200">
                  <td className="py-1.5 font-semibold">{c.name}</td>
                  <td className="py-1.5 text-right font-mono">{formatKg(c.annualKg)}/yr</td>
                  <td className="py-1.5 text-right font-mono">{c.percentage.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border border-slate-300 rounded-lg p-4 text-xs space-y-1">
          <h2 className="text-sm font-bold mb-2">Lifestyle Profile</h2>
          <div>
            <strong>Commute:</strong> {COMMUTE_MODES[formData.commuteMode]?.label} (
            {Math.round(result.weeklyKm)} km/wk)
          </div>
          <div>
            <strong>Flights:</strong> {formData.shortHaulFlights} short-haul,{' '}
            {formData.longHaulFlights} long-haul/yr
          </div>
          <div>
            <strong>Electricity:</strong> ~{Math.round(result.estimatedMonthlyKwh)} kWh/mo •{' '}
            {RENEWABLE_OPTIONS[formData.renewableEnergy]?.label}
          </div>
          <div>
            <strong>Cooking &amp; Diet:</strong> {COOKING_FUELS[formData.cookingFuel]?.label} •{' '}
            {DIET_TYPES[formData.dietType]?.label}
          </div>
        </div>
      </div>

      {/* Active Simulation */}
      {hasSimulation && (
        <div className="border border-emerald-600 rounded-lg p-4 bg-emerald-50">
          <h2 className="text-sm font-bold text-emerald-900">What-If Simulation Target</h2>
          <p className="text-xs text-emerald-800 mt-1">
            By applying your simulated lifestyle adjustments, you save{' '}
            <strong>{formatKg(simulated.savedAnnualKg)} CO₂e/year</strong> ({simulated.savedPct.toFixed(1)}
            %), lowering your footprint to{' '}
            <strong>{formatTons(simulated.projectedAnnualTons)} t/yr</strong> (New Rating:{' '}
            <strong>{simulated.projectedRating.grade}</strong>).
          </p>
        </div>
      )}

      {/* 3 Recommendations */}
      <div>
        <h2 className="text-sm font-bold mb-2">Personalized Action Roadmap</h2>
        {aiPlan?.summary && <p className="text-xs text-slate-700 mb-3">{aiPlan.summary}</p>}
        <div className="space-y-2.5">
          {(aiPlan?.recommendations || []).map((rec) => (
            <div key={rec.tier} className="border border-slate-300 rounded-lg p-3 text-xs">
              <div className="flex items-center justify-between font-bold">
                <span>
                  [{rec.tier}] {rec.title}
                </span>
                <span className="font-mono text-emerald-700">
                  -{formatKg(rec.annualCo2SavedKg)}/yr • {rec.annualFinancialSaved}/yr saved
                </span>
              </div>
              <p className="text-slate-600 mt-1">{rec.description}</p>
              <p className="text-slate-800 mt-1">
                <strong>Next Step:</strong> {rec.actionStep}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
