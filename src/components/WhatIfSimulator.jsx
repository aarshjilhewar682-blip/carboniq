import React from 'react';
import { Car, RotateCcw, ShoppingBag, Sliders, TrendingDown, Utensils, Zap } from 'lucide-react';
import { formatKg, formatTons } from '../utils/formatters';

export default function WhatIfSimulator({
  formData,
  simulatorState,
  onChangeSimulator,
  onResetSimulator,
  simulated,
}) {
  const isAlreadyVegan = formData.dietType === 'vegan';
  const hasAnySlider =
    simulatorState.carReductionPct > 0 ||
    simulatorState.electricityReductionPct > 0 ||
    simulatorState.plantBasedMealsPerWeek > 0 ||
    simulatorState.shoppingFlightReductionPct > 0;

  const sliders = [
    {
      key: 'carReductionPct',
      icon: Car,
      label: 'Reduce motorized commute travel',
      valueLabel: `${simulatorState.carReductionPct}%`,
      min: 0,
      max: 80,
      step: 5,
      value: simulatorState.carReductionPct,
      savedKg: simulated.savingsByLever.commute,
      hint:
        formData.commuteMode === 'walk_cycle'
          ? 'You already walk/cycle for commute'
          : 'Carpool, transit, or WFH days',
      disabled: formData.commuteMode === 'walk_cycle',
    },
    {
      key: 'electricityReductionPct',
      icon: Zap,
      label: 'Cut AC & grid electricity use',
      valueLabel: `${simulatorState.electricityReductionPct}%`,
      min: 0,
      max: 60,
      step: 5,
      value: simulatorState.electricityReductionPct,
      savedKg: simulated.savingsByLever.electricity,
      hint: '24°C AC setpoint, LEDs & standby cutoff',
      disabled: false,
    },
    {
      key: 'plantBasedMealsPerWeek',
      icon: Utensils,
      label: 'Shift meals/week to plant-based',
      valueLabel: `${simulatorState.plantBasedMealsPerWeek} meals/wk`,
      min: 0,
      max: 14,
      step: 1,
      value: simulatorState.plantBasedMealsPerWeek,
      savedKg: simulated.savingsByLever.diet,
      hint: isAlreadyVegan
        ? 'Already 100% plant-based diet!'
        : 'Out of 14 main lunches & dinners/week',
      disabled: isAlreadyVegan,
    },
    {
      key: 'shoppingFlightReductionPct',
      icon: ShoppingBag,
      label: 'Cut impulse shopping & short-haul flights',
      valueLabel: `${simulatorState.shoppingFlightReductionPct}%`,
      min: 0,
      max: 100,
      step: 10,
      value: simulatorState.shoppingFlightReductionPct,
      savedKg: simulated.savingsByLever.shoppingAndFlights,
      hint: 'Buy durable/refurbished & swap short flights for rail',
      disabled: false,
    },
  ];

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
            <Sliders className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Interactive &ldquo;What-If&rdquo; Impact Simulator
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Drag the sliders below to preview real-time CO₂e reductions and rating upgrades
            </p>
          </div>
        </div>

        {hasAnySlider && (
          <button type="button" onClick={onResetSimulator} className="eco-btn-secondary text-xs py-2">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Sliders
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* 4 Sliders */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sliders.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className={`rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/60 dark:bg-slate-900/50 p-4 transition ${
                  item.disabled ? 'opacity-55' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                      {item.label}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                    {item.valueLabel}
                  </span>
                </div>

                <input
                  type="range"
                  min={item.min}
                  max={item.max}
                  step={item.step}
                  disabled={item.disabled}
                  value={item.value}
                  onChange={(e) => onChangeSimulator(item.key, Number(e.target.value))}
                  className="eco-slider w-full bg-slate-200 dark:bg-slate-700 my-2 disabled:cursor-not-allowed"
                />

                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="truncate pr-2">{item.hint}</span>
                  <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                    -{formatKg(item.savedKg)}/yr
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Savings Summary Box */}
        <div className="lg:col-span-4 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-transparent p-5 flex flex-col justify-between h-full">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <TrendingDown className="h-4 w-4" />
              Live Simulated Savings
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 dark:text-white">
                -{formatKg(simulated.savedAnnualKg)}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                CO₂e / year
              </span>
            </div>

            <div className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              That&apos;s{' '}
              <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                {simulated.savedPct.toFixed(1)}%
              </strong>{' '}
              ({formatTons(simulated.savedAnnualTons)} tons) cut from your annual footprint.
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-emerald-500/20 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                New Projected Footprint
              </div>
              <div className="text-lg font-extrabold font-mono text-slate-900 dark:text-white">
                {formatTons(simulated.projectedAnnualTons)} t/yr
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">New Rating</div>
              <span
                className="inline-flex mt-0.5 h-8 min-w-[2.25rem] px-2 items-center justify-center rounded-lg text-sm font-extrabold font-mono text-slate-950"
                style={{ backgroundColor: simulated.projectedRating.color }}
              >
                {simulated.projectedRating.grade}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
