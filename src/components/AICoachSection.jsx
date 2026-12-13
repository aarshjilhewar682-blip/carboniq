import React, { useState } from 'react';
import {
  AlertCircle,
  Bot,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Leaf,
  Loader2,
  Rocket,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { formatKg } from '../utils/formatters';

const TIER_STYLES = {
  'Quick Wins': {
    icon: Zap,
    accent: 'text-emerald-500',
    badgeBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  },
  'Smart Swaps': {
    icon: TrendingUp,
    accent: 'text-cyan-500',
    badgeBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
  },
  'Long-Term Investments': {
    icon: Rocket,
    accent: 'text-violet-500',
    badgeBg: 'bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30',
  },
};

export default function AICoachSection({
  aiPlan,
  isGenerating,
  aiError,
  apiKey,
  onChangeApiKey,
  provider,
  onChangeProvider,
  onGenerateAI,
  topCategoryLabel,
}) {
  const [showKey, setShowKey] = useState(false);

  const sourceLabel =
    aiPlan?.source === 'gemini'
      ? 'Live Gemini AI Coach'
      : aiPlan?.source === 'openai'
      ? 'Live OpenAI Coach'
      : 'Built-in Smart Fallback Engine';

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-7">
      {/* Header & Key Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/20">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                AI Personalized Coaching Plan
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-3 w-3" />
                {sourceLabel}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Targeting your #1 emission driver:{' '}
              <strong className="text-slate-800 dark:text-slate-200">{topCategoryLabel}</strong>.
              Works out-of-the-box or supercharge with your own OpenAI / Gemini key.
            </p>
          </div>
        </div>

        {/* Optional API Key Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex items-center">
            <KeyRound className="h-4 w-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => onChangeApiKey(e.target.value)}
              placeholder="Optional OpenAI / Gemini API key"
              aria-label="OpenAI or Gemini API key"
              className="eco-input pl-9 pr-9 py-2 text-xs sm:w-64"
            />
            <button
              type="button"
              onClick={() => setShowKey((prev) => !prev)}
              aria-label={showKey ? 'Hide API key' : 'Show API key'}
              className="absolute right-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <select
            value={provider}
            onChange={(e) => onChangeProvider(e.target.value)}
            aria-label="AI Provider"
            className="eco-input py-2 text-xs sm:w-32"
          >
            <option value="auto">Auto Detect</option>
            <option value="gemini">Gemini</option>
            <option value="openai">OpenAI</option>
          </select>

          <button
            type="button"
            onClick={onGenerateAI}
            disabled={isGenerating}
            className="eco-btn-primary py-2 text-xs whitespace-nowrap"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Coaching...
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                {apiKey.trim() ? 'Generate AI Plan' : 'Refresh Smart Plan'}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Banner (gracefully falls back) */}
      {aiError && (
        <div className="mb-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-700 dark:text-amber-300 flex items-center gap-2.5">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            {aiError} — Showing personalized recommendations from our built-in Smart Fallback Engine.
          </span>
        </div>
      )}

      {/* Executive Summary */}
      {aiPlan?.summary && (
        <div className="mb-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 dark:bg-emerald-500/10 px-4 py-3.5 text-sm text-slate-700 dark:text-slate-200 flex items-start gap-3">
          <Leaf className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
          <p>{aiPlan.summary}</p>
        </div>
      )}

      {/* 3 Categorized Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(aiPlan?.recommendations || []).map((rec) => {
          const style = TIER_STYLES[rec.tier] || TIER_STYLES['Quick Wins'];
          const Icon = style.icon;
          return (
            <article
              key={`${rec.tier}-${rec.title}`}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/65 dark:bg-slate-900/55 p-5 flex flex-col justify-between hover:border-emerald-500/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${style.badgeBg}`}
                  >
                    <Icon className="h-3 w-3" />
                    {rec.tier}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {rec.costBadge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {rec.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {rec.description}
                </p>

                <div className="mt-3 rounded-xl bg-slate-100/90 dark:bg-slate-800/70 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{rec.actionStep}</span>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 gap-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    CO₂e Saved / yr
                  </div>
                  <div className="text-sm font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                    -{formatKg(rec.annualCo2SavedKg)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Est. Money Saved
                  </div>
                  <div className="text-sm font-extrabold font-mono text-slate-900 dark:text-white">
                    {rec.annualFinancialSaved}/yr
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
