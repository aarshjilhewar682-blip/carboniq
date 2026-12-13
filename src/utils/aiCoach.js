import { COMMUTE_MODES, DIET_TYPES } from '../constants/emissionFactors';
import { formatCurrency } from './formatters';

export function generateFallbackRecommendations(formData, result, currency = 'INR') {
  const { topCategory, subBreakdown } = result;
  const commuteLabel = COMMUTE_MODES[formData.commuteMode]?.label || 'vehicle';
  const dietLabel = DIET_TYPES[formData.dietType]?.label || 'diet';

  // Build customized recommendations prioritized by topCategory & sub-drivers
  if (topCategory === 'transportation') {
    const isHeavyFlyer = subBreakdown.flightsAnnualKg > subBreakdown.commuteAnnualKg;
    const isCarDriver =
      formData.commuteMode === 'petrol_car' || formData.commuteMode === 'diesel_car';

    const quickWinCo2 = isCarDriver
      ? Math.round(subBreakdown.commuteAnnualKg * 0.22)
      : Math.max(120, Math.round(subBreakdown.commuteAnnualKg * 0.25));
    const quickWinMoney = isCarDriver
      ? (currency === 'INR' ? 16500 : 280)
      : (currency === 'INR' ? 5400 : 95);

    const smartSwapCo2 = isHeavyFlyer
      ? Math.max(250, Math.round(subBreakdown.shortHaulAnnualKg * 0.5))
      : isCarDriver
      ? Math.round(subBreakdown.commuteAnnualKg * 0.45)
      : Math.max(220, Math.round(subBreakdown.commuteAnnualKg * 0.4));
    const smartSwapMoney = isHeavyFlyer
      ? (currency === 'INR' ? 24000 : 420)
      : (currency === 'INR' ? 28000 : 520);

    const longTermCo2 = isCarDriver
      ? Math.round(subBreakdown.commuteAnnualKg * 0.72)
      : Math.max(450, Math.round(result.breakdown.transportation * 0.55));
    const longTermMoney = isCarDriver
      ? (currency === 'INR' ? 62000 : 1150)
      : (currency === 'INR' ? 36000 : 680);

    return {
      source: 'smart-fallback',
      summary: isHeavyFlyer
        ? 'Aviation dominates your carbon profile. Combining trip consolidation with ground transit shifts yields your fastest footprint drop.'
        : `Your ${commuteLabel.toLowerCase()} commute is your #1 emission driver. Shifting just 2 commute days per week unlocks huge carbon and fuel savings.`,
      recommendations: [
        {
          tier: 'Quick Wins',
          costBadge: 'Zero Cost • Immediate',
          title: isCarDriver
            ? 'Eco-Driving & 1–2 Carpool/WFH Days Weekly'
            : 'Trip Chaining & Zero-Idle Commuting',
          description: isCarDriver
            ? 'Maintain optimal tire pressure, cap highway speed at 80–90 km/h, and replace 1–2 weekly solo car trips with carpooling or remote work.'
            : 'Bundle errands into single trips and adopt smoother acceleration to trim fuel burn by 15–20% immediately.',
          actionStep: 'Block 2 days/week on your calendar for carpooling, transit, or remote work.',
          annualCo2SavedKg: Math.max(140, quickWinCo2),
          annualFinancialSaved: formatCurrency(quickWinMoney, currency),
          rawFinancialSaved: quickWinMoney,
        },
        {
          tier: 'Smart Swaps',
          costBadge: 'Low Cost • High Impact',
          title: isHeavyFlyer
            ? 'Swap Short-Haul Flights for Overnight Rail'
            : 'Shift Mid-Week Commutes to Metro / E-Bike',
          description: isHeavyFlyer
            ? 'Replacing just 1–2 short-haul flights (<3 hrs) per year with express rail cuts per-trip emissions by up to 80%.'
            : 'Use public transit passes or a pedal-assist e-bike for trips under 10 km to bypass peak traffic and cut tailpipe CO2.',
          actionStep: isHeavyFlyer
            ? 'Choose rail for your next regional trip under 500 km.'
            : 'Load a monthly metro/bus pass and test it for 3 weeks.',
          annualCo2SavedKg: Math.max(240, smartSwapCo2),
          annualFinancialSaved: formatCurrency(smartSwapMoney, currency),
          rawFinancialSaved: smartSwapMoney,
        },
        {
          tier: 'Long-Term Investments',
          costBadge: 'High Impact • 2–5 Yr ROI',
          title: isCarDriver
            ? 'Transition to an EV or Electric Two-Wheeler'
            : 'Upgrade to Solar-Charged Micro-Mobility or EV',
          description:
            'Switching from an internal combustion vehicle to an electric vehicle slashes per-km emissions by ~72% while eliminating petrol/diesel volatility.',
          actionStep: 'Compare total 5-year ownership cost (fuel + maintenance vs. EV incentives).',
          annualCo2SavedKg: Math.max(420, longTermCo2),
          annualFinancialSaved: formatCurrency(longTermMoney, currency),
          rawFinancialSaved: longTermMoney,
        },
      ],
    };
  }

  if (topCategory === 'electricity') {
    const hasSolar = formData.renewableEnergy !== 'none';
    const quickWinCo2 = Math.max(160, Math.round(subBreakdown.gridAnnualKg * 0.18));
    const quickWinMoney = currency === 'INR' ? 7200 : 190;

    const smartSwapCo2 = Math.max(220, Math.round(subBreakdown.gridAnnualKg * 0.24));
    const smartSwapMoney = currency === 'INR' ? 11500 : 290;

    const longTermCo2 = hasSolar
      ? Math.max(280, Math.round(result.breakdown.electricity * 0.65))
      : Math.max(600, Math.round(subBreakdown.gridAnnualKg * 0.78));
    const longTermMoney = hasSolar
      ? (currency === 'INR' ? 18000 : 450)
      : (currency === 'INR' ? 34000 : 880);

    return {
      source: 'smart-fallback',
      summary: `Home utilities (${Math.round(result.estimatedMonthlyKwh)} kWh/mo) lead your footprint. Cooling efficiency and clean generation deliver rapid, compounding bill relief.`,
      recommendations: [
        {
          tier: 'Quick Wins',
          costBadge: 'Zero Cost • Immediate',
          title: '24–25°C Thermostat Rule & Phantom Load Cutoff',
          description:
            'Raising AC setpoints by 2°C with ceiling fans reduces compressor draw by ~12–18%, while smart power strips stop overnight standby drain.',
          actionStep: 'Set AC auto-timer + 24°C default and switch off entertainment/PC strips nightly.',
          annualCo2SavedKg: quickWinCo2,
          annualFinancialSaved: formatCurrency(quickWinMoney, currency),
          rawFinancialSaved: quickWinMoney,
        },
        {
          tier: 'Smart Swaps',
          costBadge: 'Low Cost • High Impact',
          title:
            formData.cookingFuel === 'lpg'
              ? 'BLDC Ceiling Fans & Electric Induction Cooking'
              : 'BLDC Fans, LED Retrofit & Smart Plugs',
          description:
            formData.cookingFuel === 'lpg'
              ? 'Pair 28W BLDC fans with a portable electric induction cooktop for daily boiling/simmering—twice as energy-efficient as open gas flames.'
              : 'Swapping old induction-motor fans and halogen bulbs for BLDC + LED fixtures cuts residential lighting & cooling draw by up to 50%.',
          actionStep: 'Replace your two most-used room fans and bulbs this month.',
          annualCo2SavedKg: smartSwapCo2,
          annualFinancialSaved: formatCurrency(smartSwapMoney, currency),
          rawFinancialSaved: smartSwapMoney,
        },
        {
          tier: 'Long-Term Investments',
          costBadge: 'High Impact • 3–5 Yr ROI',
          title: hasSolar
            ? 'Upgrade to 5-Star Inverter Appliances & Battery Storage'
            : 'Install Rooftop Solar (3–5 kW) or Green Tariff',
          description: hasSolar
            ? 'Pairing a home inverter battery with 5-star inverter AC/refrigerator maximizes solar self-consumption even during evening peak hours.'
            : 'A rooftop solar array offsets up to 80–95% of grid electricity emissions and locks in near-zero daytime power costs for 25 years.',
          actionStep: hasSolar
            ? 'Audit oldest high-wattage appliance for a 5-star inverter upgrade.'
            : 'Request a net-metering solar quote or opt into your utility’s green power plan.',
          annualCo2SavedKg: longTermCo2,
          annualFinancialSaved: formatCurrency(longTermMoney, currency),
          rawFinancialSaved: longTermMoney,
        },
      ],
    };
  }

  // Top Category: Lifestyle & Diet
  const isMeatHeavy =
    formData.dietType === 'heavy_meat' || formData.dietType === 'average_omnivore';
  const hasHighWaste = formData.foodWaste === 'high' || formData.foodWaste === 'medium';

  const quickWinCo2 = hasHighWaste
    ? Math.max(150, Math.round(subBreakdown.wasteAnnualKg * 0.65))
    : 180;
  const quickWinMoney = currency === 'INR' ? 14000 : 340;

  const smartSwapCo2 = isMeatHeavy
    ? Math.max(320, Math.round((subBreakdown.dietAnnualKg - 780) * 0.45))
    : Math.max(210, Math.round(subBreakdown.shoppingAnnualKg * 0.55));
  const smartSwapMoney = currency === 'INR' ? 19500 : 480;

  const longTermCo2 = Math.max(350, Math.round(subBreakdown.shoppingAnnualKg * 0.65 + 160));
  const longTermMoney = currency === 'INR' ? 32000 : 760;

  return {
    source: 'smart-fallback',
    summary: `Your lifestyle & ${dietLabel.toLowerCase()} choices account for the largest share of your emissions. High-leverage food and circular-shopping habits cut carbon without sacrificing quality of life.`,
    recommendations: [
      {
        tier: 'Quick Wins',
        costBadge: 'Zero Cost • Immediate',
        title: hasHighWaste
          ? 'FIFO Pantry Planning & Zero-Waste Meal Prep'
          : '3 Plant-Forward Days Per Week ("Flexitarian Reset")',
        description: hasHighWaste
          ? 'Shop from a weekly meal plan and rotate older perishables to the front of your fridge to slash methane-generating food waste by 60%+.'
          : 'Swap red meat and heavy dairy dishes on 3 days each week for protein-rich legumes, tofu, or seasonal plant bowls.',
        actionStep: hasHighWaste
          ? 'Do a 5-minute fridge inventory before every grocery run.'
          : 'Pick Mon/Wed/Fri as default plant-forward dinner days.',
        annualCo2SavedKg: quickWinCo2,
        annualFinancialSaved: formatCurrency(quickWinMoney, currency),
        rawFinancialSaved: quickWinMoney,
      },
      {
        tier: 'Smart Swaps',
        costBadge: 'Low Cost • High Impact',
        title: isMeatHeavy
          ? 'Replace Red Meat with Plant Proteins & Local Produce'
          : '30-Day Cooling-Off Rule & Refurbished Tech',
        description: isMeatHeavy
          ? 'Replacing beef/mutton servings with lentils, chickpeas, or poultry cuts dietary CO2 by 40–60% while lowering weekly grocery bills.'
          : 'Waiting 30 days on non-essential apparel and choosing certified refurbished electronics slashes manufacturing carbon dramatically.',
        actionStep: isMeatHeavy
          ? 'Try 2 new high-protein plant recipes this week.'
          : 'Install a wishlist rule before buying any new clothing or gadget.',
        annualCo2SavedKg: smartSwapCo2,
        annualFinancialSaved: formatCurrency(smartSwapMoney, currency),
        rawFinancialSaved: smartSwapMoney,
      },
      {
        tier: 'Long-Term Investments',
        costBadge: 'High Impact • Lasting Habit',
        title: 'Buy-It-For-Life Goods & Home Composting Setup',
        description:
          'Invest in repairable, durable appliances/wardrobe staples and a compact balcony/kitchen composter to divert organic waste from landfills permanently.',
        actionStep: 'Set up an aerobic kitchen compost bin and prioritize repair-rated brands.',
        annualCo2SavedKg: longTermCo2,
        annualFinancialSaved: formatCurrency(longTermMoney, currency),
        rawFinancialSaved: longTermMoney,
      },
    ],
  };
}

function buildAIPrompt(formData, result, currency) {
  const currencySymbol = currency === 'USD' ? 'USD ($)' : 'INR (₹)';
  return `You are CarbonIQ, an expert climate scientist and personal sustainability coach.
Analyze this user's carbon footprint data and return strictly valid JSON (no markdown fences) with this exact shape:
{
  "summary": "2-sentence personalized insight referencing their top emission source and score.",
  "recommendations": [
    {
      "tier": "Quick Wins",
      "costBadge": "Zero Cost • Immediate",
      "title": "Concise title",
      "description": "Specific 2-sentence explanation tailored to their profile.",
      "actionStep": "One concrete step to start this week.",
      "annualCo2SavedKg": 250,
      "annualFinancialSaved": "${currency === 'USD' ? '$240' : '₹15,000'}"
    },
    {
      "tier": "Smart Swaps",
      "costBadge": "Low Cost • High Impact",
      "title": "...",
      "description": "...",
      "actionStep": "...",
      "annualCo2SavedKg": 420,
      "annualFinancialSaved": "..."
    },
    {
      "tier": "Long-Term Investments",
      "costBadge": "High Impact • 2-5 Yr ROI",
      "title": "...",
      "description": "...",
      "actionStep": "...",
      "annualCo2SavedKg": 850,
      "annualFinancialSaved": "..."
    }
  ]
}

User Profile:
- Annual Total: ${result.totalAnnualTons.toFixed(2)} metric tons CO2e (${Math.round(result.totalAnnualKg)} kg)
- Rating: ${result.rating.grade} (${result.rating.label})
- Top Emission Category: ${result.topCategoryLabel}
- Breakdown: Transportation=${Math.round(result.breakdown.transportation)} kg/yr, Home & Utilities=${Math.round(result.breakdown.electricity)} kg/yr, Lifestyle & Diet=${Math.round(result.breakdown.lifestyle)} kg/yr
- Commute: ${formData.commuteMode}, ${Math.round(result.weeklyKm)} km/week
- Flights: ${formData.shortHaulFlights} short-haul, ${formData.longHaulFlights} long-haul/yr
- Electricity: ~${Math.round(result.estimatedMonthlyKwh)} kWh/month, Solar=${formData.renewableEnergy}, Cooking=${formData.cookingFuel}
- Diet: ${formData.dietType}, Food Waste=${formData.foodWaste}, Shopping=${formData.shoppingHabit}
- Financial Currency: ${currencySymbol}

Ensure all 3 tiers ("Quick Wins", "Smart Swaps", "Long-Term Investments") are realistic, non-generic, and tailored to their #1 source (${result.topCategoryLabel}).`;
}

function parseAIJson(rawText) {
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim();
  const parsed = JSON.parse(cleaned);
  if (
    !parsed ||
    !Array.isArray(parsed.recommendations) ||
    parsed.recommendations.length !== 3
  ) {
    throw new Error('Unexpected AI response format');
  }
  return parsed;
}

export async function generateAIRecommendations({
  apiKey,
  provider = 'auto',
  formData,
  result,
  currency = 'INR',
}) {
  const trimmedKey = (apiKey || '').trim();
  if (!trimmedKey) {
    return generateFallbackRecommendations(formData, result, currency);
  }

  const resolvedProvider =
    provider === 'auto'
      ? trimmedKey.startsWith('AIza')
        ? 'gemini'
        : 'openai'
      : provider;

  const prompt = buildAIPrompt(formData, result, currency);

  if (resolvedProvider === 'gemini') {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      trimmedKey
    )}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.45,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errText.slice(0, 140)}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Empty response from Gemini API');
    const parsed = parseAIJson(text);
    return {
      source: 'gemini',
      summary: parsed.summary,
      recommendations: parsed.recommendations,
    };
  }

  // OpenAI Chat Completions
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${trimmedKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.45,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'You are CarbonIQ, a carbon footprint advisor returning valid JSON only.',
        },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errText.slice(0, 140)}`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty response from OpenAI API');
  const parsed = parseAIJson(text);
  return {
    source: 'openai',
    summary: parsed.summary,
    recommendations: parsed.recommendations,
  };
}
