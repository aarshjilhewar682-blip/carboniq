import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  Bus,
  Car,
  CheckCircle2,
  Flame,
  Footprints,
  Home,
  Minus,
  Plane,
  Plus,
  ShoppingBag,
  Sparkles,
  Sun,
  Trash2,
  Utensils,
  Zap,
} from 'lucide-react';
import {
  COMMUTE_MODES,
  COOKING_FUELS,
  DIET_TYPES,
  FOOD_WASTE_LEVELS,
  RENEWABLE_OPTIONS,
  SHOPPING_HABITS,
} from '../constants/emissionFactors';
import { getEstimatedMonthlyKwh } from '../utils/carbonCalculator';
import { formatTons } from '../utils/formatters';

const STEPS = [
  { id: 1, title: 'Transportation', subtitle: 'Commute & flights', icon: Car },
  { id: 2, title: 'Home & Utilities', subtitle: 'Power & cooking', icon: Zap },
  { id: 3, title: 'Lifestyle & Diet', subtitle: 'Food & shopping', icon: Utensils },
];

const COMMUTE_ICONS = {
  petrol_car: Car,
  diesel_car: Car,
  ev: Zap,
  two_wheeler: Bike,
  public_transit: Bus,
  walk_cycle: Footprints,
};

const QUICK_PRESETS = [
  {
    label: 'Urban Commuter',
    data: {
      commuteMode: 'petrol_car',
      weeklyDistance: 160,
      shortHaulFlights: 2,
      longHaulFlights: 0,
      electricityInputMode: 'kwh',
      monthlyKwh: 290,
      monthlyBill: 2175,
      cookingFuel: 'lpg',
      renewableEnergy: 'none',
      dietType: 'average_omnivore',
      foodWaste: 'medium',
      shoppingHabit: 'moderate',
    },
  },
  {
    label: 'Eco Minimalist',
    data: {
      commuteMode: 'public_transit',
      weeklyDistance: 75,
      shortHaulFlights: 0,
      longHaulFlights: 0,
      electricityInputMode: 'kwh',
      monthlyKwh: 140,
      monthlyBill: 1050,
      cookingFuel: 'electric_induction',
      renewableEnergy: 'partial_solar',
      dietType: 'vegetarian',
      foodWaste: 'low',
      shoppingHabit: 'minimal',
    },
  },
  {
    label: 'Frequent Flyer',
    data: {
      commuteMode: 'diesel_car',
      weeklyDistance: 240,
      shortHaulFlights: 6,
      longHaulFlights: 2,
      electricityInputMode: 'kwh',
      monthlyKwh: 480,
      monthlyBill: 3600,
      cookingFuel: 'png',
      renewableEnergy: 'none',
      dietType: 'heavy_meat',
      foodWaste: 'high',
      shoppingHabit: 'frequent',
    },
  },
];

function NumberStepper({ label, hint, value, onChange, min = 0, max = 50 }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/60 dark:bg-slate-900/50 p-4 flex items-center justify-between gap-4">
      <div>
        <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{hint}</div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, (Number(value) || 0) - 1))}
          className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition"
          aria-label={`Decrease ${label}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-8 text-center font-mono text-base font-bold text-slate-900 dark:text-white">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, (Number(value) || 0) + 1))}
          className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition"
          aria-label={`Increase ${label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function WizardForm({
  step,
  onStepChange,
  formData,
  onUpdateForm,
  onApplyPreset,
  unitSystem,
  currency,
  livePreviewResult,
  onComplete,
}) {
  const distanceUnit = unitSystem === 'imperial' ? 'mi' : 'km';
  const maxWeeklyDist = unitSystem === 'imperial' ? 500 : 800;
  const estKwh = Math.round(getEstimatedMonthlyKwh(formData, currency));
  const progressPct = (step / STEPS.length) * 100;

  return (
    <section className="max-w-4xl mx-auto animate-fade-slide-up">
      {/* Hero Intro + Presets */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
          <Sparkles className="h-3.5 w-3.5" />
          3-Step Carbon Diagnostic &amp; AI Coaching
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Measure your impact.{' '}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Master your savings.
          </span>
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Answer a quick 3-step lifestyle profile to predict your annual CO₂e footprint, simulate
          what-if changes, and unlock an AI-tailored reduction plan.
        </p>

        {/* Quick Demo Presets */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
            Quick fill:
          </span>
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onApplyPreset(preset.data)}
              className="text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Glass Card */}
      <div className="glass-card rounded-3xl p-5 sm:p-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Step {step} of {STEPS.length}
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Live est:{' '}
              <strong className="text-slate-900 dark:text-white">
                {formatTons(livePreviewResult.totalAnnualTons)} t CO₂e/yr
              </strong>
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden mb-5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {STEPS.map((item) => {
              const Icon = item.icon;
              const isActive = step === item.id;
              const isDone = step > item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onStepChange(item.id)}
                  className={`flex items-center gap-2.5 rounded-2xl p-2.5 sm:p-3 text-left border transition-all ${
                    isActive
                      ? 'border-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/15 shadow-sm'
                      : isDone
                      ? 'border-emerald-500/30 bg-emerald-500/5 text-slate-700 dark:text-slate-200'
                      : 'border-slate-200/70 dark:border-slate-800 bg-transparent text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-500'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold truncate text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 1: Transportation */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-slide-up">
            <div>
              <label className="block text-sm font-bold text-slate-800 dark:text-slate-100 mb-3">
                1. Primary Commute Mode
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.values(COMMUTE_MODES).map((mode) => {
                  const Icon = COMMUTE_ICONS[mode.id] || Car;
                  const selected = formData.commuteMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => onUpdateForm('commuteMode', mode.id)}
                      className={`group rounded-2xl p-3.5 text-left border transition-all ${
                        selected
                          ? 'border-emerald-500 bg-emerald-500/15 dark:bg-emerald-500/15 ring-1 ring-emerald-500/40'
                          : 'border-slate-200/80 dark:border-slate-700/70 bg-white/50 dark:bg-slate-900/40 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div
                          className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                            selected
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {mode.factorKgPerKm} kg/km
                        </span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {mode.label}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                        {mode.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Weekly Distance */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/60 dark:bg-slate-900/50 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <label
                    htmlFor="weeklyDistance"
                    className="text-sm font-bold text-slate-800 dark:text-slate-100"
                  >
                    2. Weekly Commute &amp; Local Travel Distance ({distanceUnit})
                  </label>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Include daily commute, errands, and weekend drives
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="weeklyDistance"
                    type="number"
                    min={0}
                    max={5000}
                    value={formData.weeklyDistance}
                    onChange={(e) =>
                      onUpdateForm('weeklyDistance', Math.max(0, Number(e.target.value) || 0))
                    }
                    className="eco-input w-24 text-right font-mono font-bold py-1.5"
                  />
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {distanceUnit}/wk
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={maxWeeklyDist}
                step={5}
                value={Math.min(maxWeeklyDist, formData.weeklyDistance)}
                onChange={(e) => onUpdateForm('weeklyDistance', Number(e.target.value))}
                className="eco-slider w-full bg-slate-200 dark:bg-slate-700"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5">
                <span>0 {distanceUnit}</span>
                <span>{Math.round(maxWeeklyDist / 2)} {distanceUnit}</span>
                <span>{maxWeeklyDist}+ {distanceUnit}</span>
              </div>
            </div>

            {/* Flights */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Plane className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  3. Air Travel (Flights per Year)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <NumberStepper
                  label="Short-Haul Flights (<3 hrs)"
                  hint="One-way legs (~250 kg CO₂e each)"
                  value={formData.shortHaulFlights}
                  onChange={(val) => onUpdateForm('shortHaulFlights', val)}
                  max={40}
                />
                <NumberStepper
                  label="Long-Haul Flights (>3 hrs)"
                  hint="One-way legs (~1,100 kg CO₂e each)"
                  value={formData.longHaulFlights}
                  onChange={(val) => onUpdateForm('longHaulFlights', val)}
                  max={25}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Home Electricity & Utilities */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-slide-up">
            {/* Electricity Input Mode */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/60 dark:bg-slate-900/50 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    1. Monthly Electricity Usage
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Enter meter units (kWh) or your monthly utility bill
                  </p>
                </div>

                <div className="glass-pill rounded-xl p-1 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onUpdateForm('electricityInputMode', 'kwh')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                      formData.electricityInputMode === 'kwh'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    kWh Units
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateForm('electricityInputMode', 'bill')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                      formData.electricityInputMode === 'bill'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Bill ({currency === 'USD' ? '$' : '₹'})
                  </button>
                </div>
              </div>

              {formData.electricityInputMode === 'kwh' ? (
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Monthly consumption
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        max={5000}
                        value={formData.monthlyKwh}
                        onChange={(e) =>
                          onUpdateForm('monthlyKwh', Math.max(0, Number(e.target.value) || 0))
                        }
                        className="eco-input w-28 text-right font-mono font-bold py-1.5"
                      />
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        kWh/mo
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1200}
                    step={10}
                    value={Math.min(1200, formData.monthlyKwh)}
                    onChange={(e) => onUpdateForm('monthlyKwh', Number(e.target.value))}
                    className="eco-slider w-full bg-slate-200 dark:bg-slate-700"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Monthly electricity bill ({currency})
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-500">
                        {currency === 'USD' ? '$' : '₹'}
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={100000}
                        value={formData.monthlyBill}
                        onChange={(e) =>
                          onUpdateForm('monthlyBill', Math.max(0, Number(e.target.value) || 0))
                        }
                        className="eco-input w-32 text-right font-mono font-bold py-1.5"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={currency === 'USD' ? 400 : 12000}
                    step={currency === 'USD' ? 5 : 150}
                    value={Math.min(currency === 'USD' ? 400 : 12000, formData.monthlyBill)}
                    onChange={(e) => onUpdateForm('monthlyBill', Number(e.target.value))}
                    className="eco-slider w-full bg-slate-200 dark:bg-slate-700"
                  />
                </div>
              )}

              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Estimated consumption:</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  ~{estKwh} kWh / month
                </span>
              </div>
            </div>

            {/* Cooking Fuel */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Flame className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  2. Primary Cooking Fuel
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.values(COOKING_FUELS).map((fuel) => {
                  const selected = formData.cookingFuel === fuel.id;
                  return (
                    <button
                      key={fuel.id}
                      type="button"
                      onClick={() => onUpdateForm('cookingFuel', fuel.id)}
                      className={`rounded-2xl p-4 text-left border transition-all ${
                        selected
                          ? 'border-emerald-500 bg-emerald-500/15 dark:bg-emerald-500/15 ring-1 ring-emerald-500/40'
                          : 'border-slate-200/80 dark:border-slate-700/70 bg-white/50 dark:bg-slate-900/40 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {fuel.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {fuel.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Renewable Energy Usage */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sun className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  3. Renewable Energy Usage
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.values(RENEWABLE_OPTIONS).map((opt) => {
                  const selected = formData.renewableEnergy === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdateForm('renewableEnergy', opt.id)}
                      className={`rounded-2xl p-4 text-left border transition-all ${
                        selected
                          ? 'border-emerald-500 bg-emerald-500/15 dark:bg-emerald-500/15 ring-1 ring-emerald-500/40'
                          : 'border-slate-200/80 dark:border-slate-700/70 bg-white/50 dark:bg-slate-900/40 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </span>
                        <Home
                          className={`h-4 w-4 ${
                            selected ? 'text-emerald-500' : 'text-slate-400'
                          }`}
                        />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {opt.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Lifestyle & Diet */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-slide-up">
            {/* Diet Type */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Utensils className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  1. Diet Type
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.values(DIET_TYPES).map((diet) => {
                  const selected = formData.dietType === diet.id;
                  return (
                    <button
                      key={diet.id}
                      type="button"
                      onClick={() => onUpdateForm('dietType', diet.id)}
                      className={`rounded-2xl p-4 text-left border transition-all ${
                        selected
                          ? 'border-emerald-500 bg-emerald-500/15 dark:bg-emerald-500/15 ring-1 ring-emerald-500/40'
                          : 'border-slate-200/80 dark:border-slate-700/70 bg-white/50 dark:bg-slate-900/40 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {diet.label}
                        </span>
                        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                          {(diet.annualKgCo2 / 1000).toFixed(2)} t/yr
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {diet.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Weekly Food Waste */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Trash2 className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  2. Weekly Food Waste Level
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.values(FOOD_WASTE_LEVELS).map((waste) => {
                  const selected = formData.foodWaste === waste.id;
                  return (
                    <button
                      key={waste.id}
                      type="button"
                      onClick={() => onUpdateForm('foodWaste', waste.id)}
                      className={`rounded-2xl p-4 text-left border transition-all ${
                        selected
                          ? 'border-emerald-500 bg-emerald-500/15 dark:bg-emerald-500/15 ring-1 ring-emerald-500/40'
                          : 'border-slate-200/80 dark:border-slate-700/70 bg-white/50 dark:bg-slate-900/40 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {waste.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {waste.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Monthly Shopping Habits */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShoppingBag className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  3. Monthly Shopping Habits (Clothes &amp; Electronics)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.values(SHOPPING_HABITS).map((shop) => {
                  const selected = formData.shoppingHabit === shop.id;
                  return (
                    <button
                      key={shop.id}
                      type="button"
                      onClick={() => onUpdateForm('shoppingHabit', shop.id)}
                      className={`rounded-2xl p-4 text-left border transition-all ${
                        selected
                          ? 'border-emerald-500 bg-emerald-500/15 dark:bg-emerald-500/15 ring-1 ring-emerald-500/40'
                          : 'border-slate-200/80 dark:border-slate-700/70 bg-white/50 dark:bg-slate-900/40 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {shop.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {shop.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => onStepChange(Math.max(1, step - 1))}
            className="eco-btn-secondary disabled:opacity-40 disabled:pointer-events-none"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => onStepChange(Math.min(3, step + 1))}
              className="eco-btn-primary"
            >
              Next Step
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="button" onClick={onComplete} className="eco-btn-primary">
              <Sparkles className="h-4 w-4" />
              Analyze My Footprint
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
