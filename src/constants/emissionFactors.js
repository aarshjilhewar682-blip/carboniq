export const KM_PER_MILE = 1.60934;
export const KG_CO2_PER_TREE_YEAR = 21.77; // Mature tree annual sequestration (~21.77 kg CO2e/yr)
export const WEEKS_PER_YEAR = 52;
export const MONTHS_PER_YEAR = 12;

// Realistic personal emission factors (kg CO2e per km)
export const COMMUTE_MODES = {
  petrol_car: {
    id: 'petrol_car',
    label: 'Petrol Car',
    factorKgPerKm: 0.192,
    costPerKmINR: 7.5,
    costPerKmUSD: 0.14,
    description: 'Conventional gasoline passenger vehicle',
  },
  diesel_car: {
    id: 'diesel_car',
    label: 'Diesel Car',
    factorKgPerKm: 0.171,
    costPerKmINR: 6.2,
    costPerKmUSD: 0.13,
    description: 'Diesel passenger vehicle',
  },
  ev: {
    id: 'ev',
    label: 'Electric Vehicle (EV)',
    factorKgPerKm: 0.053,
    costPerKmINR: 1.4,
    costPerKmUSD: 0.04,
    description: 'Battery EV charged on blended grid power',
  },
  two_wheeler: {
    id: 'two_wheeler',
    label: 'Two-Wheeler',
    factorKgPerKm: 0.084,
    costPerKmINR: 2.3,
    costPerKmUSD: 0.05,
    description: 'Petrol scooter or motorcycle',
  },
  public_transit: {
    id: 'public_transit',
    label: 'Public Transit',
    factorKgPerKm: 0.045,
    costPerKmINR: 1.2,
    costPerKmUSD: 0.06,
    description: 'Metro, city bus, or commuter rail',
  },
  walk_cycle: {
    id: 'walk_cycle',
    label: 'Walk / Cycle',
    factorKgPerKm: 0,
    costPerKmINR: 0,
    costPerKmUSD: 0,
    description: 'Zero-emission active mobility',
  },
};

// Aviation emission factors (kg CO2e per one-way flight, incl. radiative forcing)
export const FLIGHT_FACTORS = {
  shortHaulKgPerFlight: 250, // < 3 hrs (~800 km avg)
  longHaulKgPerFlight: 1100, // > 3 hrs (~4,500 km avg)
};

// Electricity & Utility factors
export const ELECTRICITY_CONSTANTS = {
  // Blended grid emission intensity (kg CO2e per kWh)
  gridKgPerKwh: {
    INR: 0.71, // India CEA grid weighted average
    USD: 0.42, // US/OECD blended residential grid average
  },
  // Average residential electricity tariff per kWh for bill -> kWh estimation
  tariffPerKwh: {
    INR: 7.5, // ₹7.50 / kWh
    USD: 0.16, // $0.16 / kWh
  },
};

export const RENEWABLE_OPTIONS = {
  none: {
    id: 'none',
    label: 'None (100% Grid)',
    gridMultiplier: 1.0,
    description: 'Standard utility grid electricity',
  },
  partial_solar: {
    id: 'partial_solar',
    label: 'Partial Solar',
    gridMultiplier: 0.55,
    description: '45% offset from rooftop or community solar',
  },
  full_solar: {
    id: 'full_solar',
    label: '100% Solar',
    gridMultiplier: 0.06,
    description: 'Net-zero solar with minimal lifecycle overhead',
  },
};

export const COOKING_FUELS = {
  lpg: {
    id: 'lpg',
    label: 'LPG Cylinder',
    monthlyKgCo2: 36, // ~12 kg personal share * ~2.98 kg CO2e/kg
    description: 'Liquefied petroleum gas cylinders',
  },
  png: {
    id: 'png',
    label: 'Piped Natural Gas',
    monthlyKgCo2: 26,
    description: 'Metered PNG / natural gas stove',
  },
  electric_induction: {
    id: 'electric_induction',
    label: 'Electric Induction',
    monthlyKgCo2: 18, // Scales down further with solar
    description: 'High-efficiency induction cooktop',
  },
};

// Lifestyle & Diet annual factors (kg CO2e / year)
export const DIET_TYPES = {
  heavy_meat: {
    id: 'heavy_meat',
    label: 'Heavy Meat',
    annualKgCo2: 2550,
    description: 'Meat with most meals (red meat frequent)',
  },
  average_omnivore: {
    id: 'average_omnivore',
    label: 'Average Omnivore',
    annualKgCo2: 1850,
    description: 'Balanced mix of meat, dairy, and plants',
  },
  vegetarian: {
    id: 'vegetarian',
    label: 'Vegetarian',
    annualKgCo2: 1150,
    description: 'Plant-forward with dairy/eggs, no meat',
  },
  vegan: {
    id: 'vegan',
    label: 'Vegan',
    annualKgCo2: 780,
    description: '100% plant-based diet',
  },
};

export const FOOD_WASTE_LEVELS = {
  low: {
    id: 'low',
    label: 'Low',
    annualKgCo2: 65,
    description: 'Rarely throw away food (<5%)',
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    annualKgCo2: 215,
    description: 'Occasional leftovers discarded (~15%)',
  },
  high: {
    id: 'high',
    label: 'High',
    annualKgCo2: 450,
    description: 'Frequent spoiled groceries & plate waste (~30%)',
  },
};

export const SHOPPING_HABITS = {
  minimal: {
    id: 'minimal',
    label: 'Minimal',
    annualKgCo2: 240,
    description: 'Buy only essentials, repair & reuse',
  },
  moderate: {
    id: 'moderate',
    label: 'Moderate',
    annualKgCo2: 660,
    description: 'Seasonal wardrobe & occasional gadgets',
  },
  frequent: {
    id: 'frequent',
    label: 'Frequent',
    annualKgCo2: 1440,
    description: 'Regular fashion hauls & tech upgrades',
  },
};

// Benchmarks in metric tons CO2e / year
export const BENCHMARKS = {
  indiaNationalTons: 2.0,
  globalAverageTons: 4.7,
  parisTargetTons: 2.0,
};

// Sustainability Rating bands (Annual metric tons CO2e)
export const RATING_BANDS = [
  { maxTons: 1.5, grade: 'A+', label: 'Climate Champion', color: '#10b981' },
  { maxTons: 2.0, grade: 'A', label: 'Paris-Aligned', color: '#22c55e' },
  { maxTons: 3.0, grade: 'B', label: 'Eco-Conscious', color: '#84cc16' },
  { maxTons: 4.5, grade: 'C', label: 'Moderate Impact', color: '#eab308' },
  { maxTons: 6.5, grade: 'D', label: 'Above Global Avg', color: '#f97316' },
  { maxTons: 9.0, grade: 'E', label: 'High Footprint', color: '#ef4444' },
  { maxTons: Infinity, grade: 'F', label: 'Critical Impact', color: '#dc2626' },
];

export const DEFAULT_FORM_DATA = {
  // Step 1: Transportation
  commuteMode: 'petrol_car',
  weeklyDistance: 140, // in active unit (km when metric, miles when imperial)
  shortHaulFlights: 2,
  longHaulFlights: 0,

  // Step 2: Home Electricity & Utilities
  electricityInputMode: 'kwh', // 'kwh' | 'bill'
  monthlyKwh: 260,
  monthlyBill: 1950,
  cookingFuel: 'lpg',
  renewableEnergy: 'none',

  // Step 3: Lifestyle & Diet
  dietType: 'average_omnivore',
  foodWaste: 'medium',
  shoppingHabit: 'moderate',
};

export const DEFAULT_SIMULATOR_STATE = {
  carReductionPct: 0,
  electricityReductionPct: 0,
  plantBasedMealsPerWeek: 0,
  shoppingFlightReductionPct: 0,
};
