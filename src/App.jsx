import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Download, RotateCcw, Sparkles } from 'lucide-react';
import AICoachSection from './components/AICoachSection';
import ChartsSection from './components/ChartsSection';
import KpiCards from './components/KpiCards';
import Navbar from './components/Navbar';
import PrintableReport from './components/PrintableReport';
import WhatIfSimulator from './components/WhatIfSimulator';
import WizardForm from './components/WizardForm';
import {
  DEFAULT_FORM_DATA,
  DEFAULT_SIMULATOR_STATE,
  ELECTRICITY_CONSTANTS,
} from './constants/emissionFactors';
import { generateAIRecommendations, generateFallbackRecommendations } from './utils/aiCoach';
import { calculateCarbonFootprint, calculateSimulatedFootprint } from './utils/carbonCalculator';
import { convertDistance } from './utils/formatters';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [unitSystem, setUnitSystem] = useState('metric'); // 'metric' | 'imperial'
  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD'

  const [view, setView] = useState('wizard'); // 'wizard' | 'dashboard'
  const [wizardStep, setWizardStep] = useState(1);

  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);
  const [simulatorState, setSimulatorState] = useState(DEFAULT_SIMULATOR_STATE);

  // AI Coach State
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState('auto');
  const [aiPlan, setAiPlan] = useState(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiError, setAiError] = useState('');

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const result = useMemo(
    () => calculateCarbonFootprint(formData, { unitSystem, currency }),
    [formData, unitSystem, currency]
  );

  const simulated = useMemo(
    () => calculateSimulatedFootprint(result, formData, simulatorState),
    [result, formData, simulatorState]
  );

  // Keep smart fallback plan synced automatically when inputs or currency change (unless custom AI plan is active)
  useEffect(() => {
    if (view === 'dashboard' && (!aiPlan || aiPlan.source === 'smart-fallback')) {
      setAiPlan(generateFallbackRecommendations(formData, result, currency));
    }
  }, [view, formData, result, currency]);

  const handleUpdateForm = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyPreset = (presetData) => {
    const convertedWeeklyDistance =
      unitSystem === 'imperial'
        ? convertDistance(presetData.weeklyDistance, 'metric', 'imperial')
        : presetData.weeklyDistance;
    setFormData({
      ...presetData,
      weeklyDistance: convertedWeeklyDistance,
    });
  };

  const handleUnitChange = (nextUnit) => {
    if (nextUnit === unitSystem) return;
    setFormData((prev) => ({
      ...prev,
      weeklyDistance: convertDistance(prev.weeklyDistance, unitSystem, nextUnit),
    }));
    setUnitSystem(nextUnit);
  };

  const handleCurrencyChange = (nextCurrency) => {
    if (nextCurrency === currency) return;
    const prevTariff = ELECTRICITY_CONSTANTS.tariffPerKwh[currency] || 7.5;
    const nextTariff = ELECTRICITY_CONSTANTS.tariffPerKwh[nextCurrency] || 0.16;
    setFormData((prev) => ({
      ...prev,
      monthlyBill: Math.max(0, Math.round((prev.monthlyBill / prevTariff) * nextTariff)),
    }));
    setCurrency(nextCurrency);
  };

  const handleCompleteWizard = async () => {
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (apiKey.trim()) {
      await handleGenerateAI();
    } else {
      setAiPlan(generateFallbackRecommendations(formData, result, currency));
    }
  };

  const handleGenerateAI = async () => {
    setAiError('');
    setIsGeneratingAI(true);
    try {
      const plan = await generateAIRecommendations({
        apiKey,
        provider,
        formData,
        result,
        currency,
      });
      setAiPlan(plan);
    } catch (err) {
      setAiError(err?.message || 'Unable to reach AI API');
      setAiPlan(generateFallbackRecommendations(formData, result, currency));
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleResetAll = () => {
    setFormData(DEFAULT_FORM_DATA);
    setSimulatorState(DEFAULT_SIMULATOR_STATE);
    setUnitSystem('metric');
    setWizardStep(1);
    setAiPlan(null);
    setAiError('');
    setView('wizard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadActionPlan = () => {
    window.print();
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Ambient Eco-Tech Background Glow */}
      <div className="no-print pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-emerald-500/15 dark:bg-emerald-500/10 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-teal-500/15 dark:bg-teal-500/10 blur-3xl animate-pulse-slow" />
      </div>

      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        unitSystem={unitSystem}
        onChangeUnitSystem={handleUnitChange}
        currency={currency}
        onChangeCurrency={handleCurrencyChange}
      />

      <main className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {view === 'wizard' ? (
          <WizardForm
            step={wizardStep}
            onStepChange={setWizardStep}
            formData={formData}
            onUpdateForm={handleUpdateForm}
            onApplyPreset={handleApplyPreset}
            unitSystem={unitSystem}
            currency={currency}
            livePreviewResult={result}
            onComplete={handleCompleteWizard}
          />
        ) : (
          <div className="space-y-6 animate-fade-slide-up">
            {/* Dashboard Top Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  CarbonIQ Diagnostic Results
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-0.5">
                  Your Personal Carbon Dashboard
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setWizardStep(1);
                    setView('wizard');
                  }}
                  className="eco-btn-secondary"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Edit Inputs
                </button>
                <button type="button" onClick={handleResetAll} className="eco-btn-secondary">
                  <RotateCcw className="h-4 w-4" />
                  Reset / Recalculate
                </button>
                <button
                  type="button"
                  onClick={handleDownloadActionPlan}
                  className="eco-btn-primary"
                >
                  <Download className="h-4 w-4" />
                  Download Action Plan
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <KpiCards result={result} simulated={simulated} />

            {/* Charts */}
            <ChartsSection result={result} simulated={simulated} darkMode={darkMode} />

            {/* Interactive What-If Simulator */}
            <WhatIfSimulator
              formData={formData}
              simulatorState={simulatorState}
              onChangeSimulator={(key, val) =>
                setSimulatorState((prev) => ({ ...prev, [key]: val }))
              }
              onResetSimulator={() => setSimulatorState(DEFAULT_SIMULATOR_STATE)}
              simulated={simulated}
            />

            {/* AI Personalized Recommendations */}
            <AICoachSection
              aiPlan={aiPlan}
              isGenerating={isGeneratingAI}
              aiError={aiError}
              apiKey={apiKey}
              onChangeApiKey={setApiKey}
              provider={provider}
              onChangeProvider={setProvider}
              onGenerateAI={handleGenerateAI}
              topCategoryLabel={result.topCategoryLabel}
            />
          </div>
        )}
      </main>

      {/* Dedicated Print / PDF View */}
      <PrintableReport
        formData={formData}
        result={result}
        simulated={simulated}
        aiPlan={aiPlan}
        unitSystem={unitSystem}
      />

      <footer className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-slate-500 dark:text-slate-500">
        CarbonIQ • Emission estimates use standardized lifecycle factors (IPCC/DEFRA/CEA) for
        educational &amp; coaching guidance.
      </footer>
    </div>
  );
}
