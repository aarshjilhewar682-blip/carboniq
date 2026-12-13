import React from 'react';
import { Leaf, Moon, Sun, Globe, Coins } from 'lucide-react';

export default function Navbar({
  darkMode,
  onToggleDarkMode,
  unitSystem,
  onChangeUnitSystem,
  currency,
  onChangeCurrency,
}) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/70 dark:border-emerald-500/15 bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 shadow-lg shadow-emerald-500/25">
            <Leaf className="h-5 w-5 stroke-[2.4]" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-white dark:ring-slate-950" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Carbon<span className="text-emerald-500">IQ</span>
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                AI Coach
              </span>
            </div>
            <p className="hidden md:block text-xs text-slate-500 dark:text-slate-400 truncate">
              Personal Carbon Footprint Predictor &amp; AI Coach
            </p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Unit Toggle: Metric vs Imperial */}
          <div
            className="glass-pill rounded-xl p-1 flex items-center gap-0.5"
            role="group"
            aria-label="Unit system toggle"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-500 ml-1.5 mr-1 hidden sm:block" />
            <button
              type="button"
              onClick={() => onChangeUnitSystem('metric')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                unitSystem === 'metric'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              km
            </button>
            <button
              type="button"
              onClick={() => onChangeUnitSystem('imperial')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                unitSystem === 'imperial'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              mi
            </button>
          </div>

          {/* Currency Toggle: INR vs USD */}
          <div
            className="glass-pill rounded-xl p-1 flex items-center gap-0.5"
            role="group"
            aria-label="Currency toggle"
          >
            <Coins className="h-3.5 w-3.5 text-emerald-500 ml-1.5 mr-1 hidden sm:block" />
            <button
              type="button"
              onClick={() => onChangeCurrency('INR')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                currency === 'INR'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              ₹ INR
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency('USD')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                currency === 'USD'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              $ USD
            </button>
          </div>

          {/* Dark/Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="glass-pill h-9 w-9 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500/40 transition-all"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
