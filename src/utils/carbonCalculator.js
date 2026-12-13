import {
  BENCHMARKS,
  COMMUTE_MODES,
  COOKING_FUELS,
  DIET_TYPES,
  ELECTRICITY_CONSTANTS,
  FLIGHT_FACTORS,
  FOOD_WASTE_LEVELS,
  KG_CO2_PER_TREE_YEAR,
  KM_PER_MILE,
  MONTHS_PER_YEAR,
  RATING_BANDS,
  RENEWABLE_OPTIONS,
  SHOPPING_HABITS,
  WEEKS_PER_YEAR,
} from '../constants/emissionFactors';

export function getSustainabilityRating(annualTons) {
  return (
    RATING_BANDS.find((band) => annualTons <= band.maxTons) ||
    RATING_BANDS[RATING_BANDS.length - 1]
  );
}

export function getEstimatedMonthlyKwh(formData, currency = 'INR') {
  if (formData.electricityInputMode === 'kwh') {
    return Math.max(0, Number(formData.monthlyKwh) || 0);
  }
  const bill = Math.max(0, Number(formData.monthlyBill) || 0);
  const tariff = ELECTRICITY_CONSTANTS.tariffPerKwh[currency] || 7.5;
  return bill / tariff;
}

export function calculateCarbonFootprint(formData, settings = {}) {
  const unitSystem = settings.unitSystem || 'metric';
  const currency = settings.currency || 'INR';

  // 1. Transportation
  const commuteConfig = COMMUTE_MODES[formData.commuteMode] || COMMUTE_MODES.petrol_car;
  const rawDistance = Math.max(0, Number(formData.weeklyDistance) || 0);
  const weeklyKm = unitSystem === 'imperial' ? rawDistance * KM_PER_MILE : rawDistance;
  const commuteAnnualKg = weeklyKm * WEEKS_PER_YEAR * commuteConfig.factorKgPerKm;

  const shortHaulCount = Math.max(0, Number(formData.shortHaulFlights) || 0);
  const longHaulCount = Math.max(0, Number(formData.longHaulFlights) || 0);
  const shortHaulAnnualKg = shortHaulCount * FLIGHT_FACTORS.shortHaulKgPerFlight;
  const longHaulAnnualKg = longHaulCount * FLIGHT_FACTORS.longHaulKgPerFlight;
  const flightsAnnualKg = shortHaulAnnualKg + longHaulAnnualKg;

  const transportationAnnualKg = commuteAnnualKg + flightsAnnualKg;

  // 2. Home Electricity & Utilities
  const estimatedMonthlyKwh = getEstimatedMonthlyKwh(formData, currency);
  const gridFactor = ELECTRICITY_CONSTANTS.gridKgPerKwh[currency] || 0.71;
  const renewableConfig = RENEWABLE_OPTIONS[formData.renewableEnergy] || RENEWABLE_OPTIONS.none;
  const gridAnnualKg =
    estimatedMonthlyKwh * MONTHS_PER_YEAR * gridFactor * renewableConfig.gridMultiplier;

  const cookingConfig = COOKING_FUELS[formData.cookingFuel] || COOKING_FUELS.lpg;
  // Electric induction benefits directly from solar configuration
  const cookingRenewableFactor =
    formData.cookingFuel === 'electric_induction' ? renewableConfig.gridMultiplier : 1.0;
  const cookingAnnualKg =
    cookingConfig.monthlyKgCo2 * MONTHS_PER_YEAR * cookingRenewableFactor;

  const electricityAnnualKg = gridAnnualKg + cookingAnnualKg;

  // 3. Lifestyle & Diet
  const dietConfig = DIET_TYPES[formData.dietType] || DIET_TYPES.average_omnivore;
  const wasteConfig = FOOD_WASTE_LEVELS[formData.foodWaste] || FOOD_WASTE_LEVELS.medium;
  const shoppingConfig = SHOPPING_HABITS[formData.shoppingHabit] || SHOPPING_HABITS.moderate;

  const dietAnnualKg = dietConfig.annualKgCo2;
  const wasteAnnualKg = wasteConfig.annualKgCo2;
  const shoppingAnnualKg = shoppingConfig.annualKgCo2;
  const lifestyleAnnualKg = dietAnnualKg + wasteAnnualKg + shoppingAnnualKg;

  // Totals
  const totalAnnualKg = transportationAnnualKg + electricityAnnualKg + lifestyleAnnualKg;
  const totalMonthlyKg = totalAnnualKg / MONTHS_PER_YEAR;
  const totalAnnualTons = totalAnnualKg / 1000;
  const totalMonthlyTons = totalMonthlyKg / 1000;

  const safeTotal = totalAnnualKg > 0 ? totalAnnualKg : 1;
  const categoryItems = [
    {
      key: 'transportation',
      name: 'Transportation',
      annualKg: transportationAnnualKg,
      monthlyKg: transportationAnnualKg / MONTHS_PER_YEAR,
      percentage: (transportationAnnualKg / safeTotal) * 100,
    },
    {
      key: 'electricity',
      name: 'Home & Utilities',
      annualKg: electricityAnnualKg,
      monthlyKg: electricityAnnualKg / MONTHS_PER_YEAR,
      percentage: (electricityAnnualKg / safeTotal) * 100,
    },
    {
      key: 'lifestyle',
      name: 'Lifestyle & Diet',
      annualKg: lifestyleAnnualKg,
      monthlyKg: lifestyleAnnualKg / MONTHS_PER_YEAR,
      percentage: (lifestyleAnnualKg / safeTotal) * 100,
    },
  ];

  const topCategoryObj = [...categoryItems].sort((a, b) => b.annualKg - a.annualKg)[0];
  const treesNeeded = Math.ceil(totalAnnualKg / KG_CO2_PER_TREE_YEAR);
  const rating = getSustainabilityRating(totalAnnualTons);

  return {
    totalAnnualKg,
    totalMonthlyKg,
    totalAnnualTons,
    totalMonthlyTons,
    treesNeeded,
    rating,
    topCategory: topCategoryObj.key,
    topCategoryLabel: topCategoryObj.name,
    estimatedMonthlyKwh,
    weeklyKm,
    breakdown: {
      transportation: transportationAnnualKg,
      electricity: electricityAnnualKg,
      lifestyle: lifestyleAnnualKg,
    },
    subBreakdown: {
      commuteAnnualKg,
      shortHaulAnnualKg,
      longHaulAnnualKg,
      flightsAnnualKg,
      gridAnnualKg,
      cookingAnnualKg,
      dietAnnualKg,
      wasteAnnualKg,
      shoppingAnnualKg,
    },
    categoryItems,
    comparisons: {
      indiaAvgTons: BENCHMARKS.indiaNationalTons,
      globalAvgTons: BENCHMARKS.globalAverageTons,
      parisTargetTons: BENCHMARKS.parisTargetTons,
      vsIndiaPct:
        ((totalAnnualTons - BENCHMARKS.indiaNationalTons) / BENCHMARKS.indiaNationalTons) *
        100,
      vsGlobalPct:
        ((totalAnnualTons - BENCHMARKS.globalAverageTons) / BENCHMARKS.globalAverageTons) *
        100,
      vsParisPct:
        ((totalAnnualTons - BENCHMARKS.parisTargetTons) / BENCHMARKS.parisTargetTons) * 100,
    },
  };
}

/**
 * Computes real-time projected emissions & savings from the 4 interactive sliders.
 */
export function calculateSimulatedFootprint(baseResult, formData, simulatorState) {
  const { subBreakdown } = baseResult;

  // 1. Reduce car / motorized commute travel by X%
  const carRedRatio = (simulatorState.carReductionPct || 0) / 100;
  const savedCommuteKg = subBreakdown.commuteAnnualKg * carRedRatio;

  // 2. Cut AC / grid electricity consumption by X%
  const elecRedRatio = (simulatorState.electricityReductionPct || 0) / 100;
  const savedElectricityKg = subBreakdown.gridAnnualKg * elecRedRatio;

  // 3. Shift X meals/week (out of 21) to plant-based
  // Max potential reduction is moving current diet down toward Vegan (780 kg/yr)
  const veganBaselineKg = DIET_TYPES.vegan.annualKgCo2;
  const reducibleDietKg = Math.max(0, subBreakdown.dietAnnualKg - veganBaselineKg);
  const mealShiftRatio = Math.min(1, (simulatorState.plantBasedMealsPerWeek || 0) / 14);
  const savedDietKg = reducibleDietKg * mealShiftRatio;

  // 4. Cut discretionary shopping & short-haul flights by X%
  const lifestyleShiftRatio = (simulatorState.shoppingFlightReductionPct || 0) / 100;
  const savedShoppingKg = subBreakdown.shoppingAnnualKg * lifestyleShiftRatio * 0.75;
  const savedShortHaulKg = subBreakdown.shortHaulAnnualKg * lifestyleShiftRatio;

  const savedAnnualKg =
    savedCommuteKg + savedElectricityKg + savedDietKg + savedShoppingKg + savedShortHaulKg;

  const projectedAnnualKg = Math.max(0, baseResult.totalAnnualKg - savedAnnualKg);
  const projectedAnnualTons = projectedAnnualKg / 1000;
  const savedAnnualTons = savedAnnualKg / 1000;
  const savedPct =
    baseResult.totalAnnualKg > 0 ? (savedAnnualKg / baseResult.totalAnnualKg) * 100 : 0;

  const projectedTransportationKg = Math.max(
    0,
    baseResult.breakdown.transportation - savedCommuteKg - savedShortHaulKg
  );
  const projectedElectricityKg = Math.max(
    0,
    baseResult.breakdown.electricity - savedElectricityKg
  );
  const projectedLifestyleKg = Math.max(
    0,
    baseResult.breakdown.lifestyle - savedDietKg - savedShoppingKg
  );

  return {
    projectedAnnualKg,
    projectedAnnualTons,
    savedAnnualKg,
    savedAnnualTons,
    savedPct,
    projectedRating: getSustainabilityRating(projectedAnnualTons),
    projectedTrees: Math.ceil(projectedAnnualKg / KG_CO2_PER_TREE_YEAR),
    projectedBreakdown: {
      transportation: projectedTransportationKg,
      electricity: projectedElectricityKg,
      lifestyle: projectedLifestyleKg,
    },
    savingsByLever: {
      commute: savedCommuteKg,
      electricity: savedElectricityKg,
      diet: savedDietKg,
      shoppingAndFlights: savedShoppingKg + savedShortHaulKg,
    },
  };
}
