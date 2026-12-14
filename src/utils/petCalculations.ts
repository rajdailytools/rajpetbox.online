/**
 * Reusable, deterministic, client-side calculation functions for all 18 RajPetBox tools.
 * Every biological/health calculation is clearly structured as an educational estimate.
 */

export type WeightUnit = 'kg' | 'lb';
export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'GBP' | 'CAD' | 'AUD';

export const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string }> = {
  USD: { symbol: '$', label: 'USD ($)' },
  INR: { symbol: '₹', label: 'INR (₹)' },
  EUR: { symbol: '€', label: 'EUR (€)' },
  GBP: { symbol: '£', label: 'GBP (£)' },
  CAD: { symbol: 'C$', label: 'CAD (C$)' },
  AUD: { symbol: 'A$', label: 'AUD (A$)' },
};

export function toKg(weight: number, unit: WeightUnit): number {
  return unit === 'lb' ? weight * 0.45359237 : weight;
}

export function fromKg(weightKg: number, unit: WeightUnit): number {
  return unit === 'lb' ? weightKg / 0.45359237 : weightKg;
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const sym = CURRENCIES[currency].symbol;
  return `${sym}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// ============================================================================
// 1. DOG AGE CALCULATOR
// ============================================================================
export type DogSize = 'small' | 'medium' | 'large' | 'giant';

export interface DogAgeResult {
  totalDogYears: number;
  humanYearsEstimate: number;
  epigeneticHumanYears: number | null;
  lifeStage: string;
  seniorThresholdYears: number;
  sizeLabel: string;
}

export function calculateDogAge(
  years: number,
  months: number,
  size: DogSize
): DogAgeResult {
  const totalDogYears = years + months / 12;
  const perYearAfterTwo: Record<DogSize, number> = {
    small: 4,
    medium: 5,
    large: 6,
    giant: 7,
  };
  const seniorThresholds: Record<DogSize, number> = {
    small: 10,
    medium: 8,
    large: 7,
    giant: 6,
  };
  const sizeLabels: Record<DogSize, string> = {
    small: 'Small (< 9 kg / 20 lb)',
    medium: 'Medium (9–23 kg / 20–50 lb)',
    large: 'Large (23–41 kg / 50–90 lb)',
    giant: 'Giant (> 41 kg / 90 lb)',
  };

  let humanYearsEstimate: number;
  if (totalDogYears <= 1) {
    humanYearsEstimate = totalDogYears * 15;
  } else if (totalDogYears <= 2) {
    humanYearsEstimate = 15 + (totalDogYears - 1) * 9;
  } else {
    humanYearsEstimate = 24 + (totalDogYears - 2) * perYearAfterTwo[size];
  }

  const epigeneticHumanYears =
    totalDogYears >= 1 ? Math.round((16 * Math.log(totalDogYears) + 31) * 10) / 10 : null;

  const seniorThreshold = seniorThresholds[size];
  let lifeStage = 'Young Adult';
  if (totalDogYears < 1) {
    lifeStage = 'Puppy';
  } else if (totalDogYears < 2 && (size === 'large' || size === 'giant')) {
    lifeStage = 'Junior / Growing Adolescent';
  } else if (totalDogYears < seniorThreshold * 0.6) {
    lifeStage = 'Young Adult';
  } else if (totalDogYears < seniorThreshold) {
    lifeStage = 'Mature Adult';
  } else {
    lifeStage = 'Senior';
  }

  return {
    totalDogYears: Math.round(totalDogYears * 100) / 100,
    humanYearsEstimate: Math.round(humanYearsEstimate * 10) / 10,
    epigeneticHumanYears,
    lifeStage,
    seniorThresholdYears: seniorThreshold,
    sizeLabel: sizeLabels[size],
  };
}

// ============================================================================
// 2. CAT AGE CALCULATOR
// ============================================================================
export interface CatAgeResult {
  totalCatYears: number;
  humanYearsEstimate: number;
  lifeStage: string;
  lifestyleNote: string;
}

export function calculateCatAge(
  years: number,
  months: number,
  lifestyle: 'indoor' | 'outdoor'
): CatAgeResult {
  const totalCatYears = years + months / 12;
  let humanYearsEstimate: number;

  if (totalCatYears <= 0.5) {
    // Smooth kitten curve up to 6 months (~10 human years)
    humanYearsEstimate = (totalCatYears / 0.5) * 10;
  } else if (totalCatYears <= 1) {
    humanYearsEstimate = 10 + ((totalCatYears - 0.5) / 0.5) * 5;
  } else if (totalCatYears <= 2) {
    humanYearsEstimate = 15 + (totalCatYears - 1) * 9;
  } else {
    humanYearsEstimate = 24 + (totalCatYears - 2) * 4;
  }

  let lifeStage = 'Young Adult';
  if (totalCatYears < 1) {
    lifeStage = 'Kitten (0–1 yr)';
  } else if (totalCatYears <= 6) {
    lifeStage = 'Young Adult (1–6 yrs)';
  } else if (totalCatYears <= 10) {
    lifeStage = 'Mature Adult (7–10 yrs)';
  } else {
    lifeStage = 'Senior (10+ yrs)';
  }

  const lifestyleNote =
    lifestyle === 'indoor'
      ? 'Indoor cats benefit from daily interactive play, enrichment, weight checks, and annual veterinary wellness visits.'
      : 'Cats with outdoor access benefit from routine parasite prevention, microchip ID checks, and veterinary preventive care.';

  return {
    totalCatYears: Math.round(totalCatYears * 100) / 100,
    humanYearsEstimate: Math.round(humanYearsEstimate * 10) / 10,
    lifeStage,
    lifestyleNote,
  };
}

// ============================================================================
// 3. PET BMI / BODY CONDITION ESTIMATOR (WSAVA 1–9)
// ============================================================================
export interface PetBcsResult {
  bcsScore: number;
  category: string;
  bodyFatEstimate: string;
  summaryNote: string;
  weightVariancePct: number | null;
  weightDifference: number | null;
}

export function calculatePetBcs(
  ribScore: number,
  waistScore: number,
  tuckScore: number,
  currentWeight: number,
  targetWeight?: number
): PetBcsResult {
  const rawAvg = (ribScore + waistScore + tuckScore) / 3;
  const bcsScore = Math.max(1, Math.min(9, Math.round(rawAvg)));

  let category = 'Ideal Condition';
  let bodyFatEstimate = '15% – 25% estimated body fat';
  let summaryNote =
    'Observations align with an ideal lean body condition (BCS 4–5). Continue balanced portions and regular veterinary wellness exams.';

  if (bcsScore <= 2) {
    category = 'Markedly Underweight (Estimate)';
    bodyFatEstimate = '< 10% estimated body fat';
    summaryNote =
      'Prominent ribs and minimal fat cover suggest a low body condition. Schedule a veterinary evaluation to rule out nutritional or medical causes.';
  } else if (bcsScore === 3) {
    category = 'Slightly Underweight (Estimate)';
    bodyFatEstimate = '10% – 15% estimated body fat';
    summaryNote =
      'Observations suggest slightly lean body reserves. Discuss calorie intake and body condition with your veterinarian.';
  } else if (bcsScore === 6) {
    category = 'Slightly Above Ideal (Estimate)';
    bodyFatEstimate = '25% – 30% estimated body fat';
    summaryNote =
      'Mild extra fat cover over the ribs. Measuring meals carefully, limiting treats under 10%, and confirming BCS with your vet can help.';
  } else if (bcsScore === 7) {
    category = 'Overweight (Estimate)';
    bodyFatEstimate = '30% – 35% estimated body fat';
    summaryNote =
      'Noticeable fat cover over ribs with minimal waist definition. Consult your veterinarian for a safe, tailored nutrition and activity plan.';
  } else if (bcsScore >= 8) {
    category = 'Significantly Above Ideal (Estimate)';
    bodyFatEstimate = '> 35% – 40% estimated body fat';
    summaryNote =
      'Heavy fat deposits suggest elevated weight risk. Please work directly with your veterinarian to design a safe, gradual weight-management program.';
  }

  let weightVariancePct: number | null = null;
  let weightDifference: number | null = null;
  if (targetWeight && targetWeight > 0) {
    weightDifference = Math.round((currentWeight - targetWeight) * 100) / 100;
    weightVariancePct = Math.round(((currentWeight - targetWeight) / targetWeight) * 1000) / 10;
  }

  return {
    bcsScore,
    category,
    bodyFatEstimate,
    summaryNote,
    weightVariancePct,
    weightDifference,
  };
}

// ============================================================================
// 4 & 5. DOG & CAT DAILY CALORIE CALCULATOR (RER & DER)
// ============================================================================
export interface CalorieResult {
  weightKg: number;
  rer: number;
  der: number;
  rangeMin: number;
  rangeMax: number;
  maxTreatKcal: number;
  factor: number;
  profileLabel: string;
}

export const DOG_CALORIE_PROFILES = [
  { id: 'neutered_adult', label: 'Neutered / Spayed Adult (Typical)', factor: 1.6 },
  { id: 'intact_adult', label: 'Intact Adult (Moderate Activity)', factor: 1.8 },
  { id: 'inactive_prone', label: 'Inactive or Obesity-Prone Adult', factor: 1.3 },
  { id: 'weight_loss_vet', label: 'Vet-Supervised Weight Loss Target', factor: 1.0 },
  { id: 'active_working', label: 'Active / Sporting Dog', factor: 2.2 },
  { id: 'puppy_under_4m', label: 'Growing Puppy (Under 4 Months)', factor: 3.0 },
  { id: 'puppy_4_12m', label: 'Growing Puppy (4 to 12 Months)', factor: 2.0 },
  { id: 'senior_calm', label: 'Senior Dog (Lower Activity)', factor: 1.4 },
] as const;

export const CAT_CALORIE_PROFILES = [
  { id: 'neutered_indoor', label: 'Neutered / Spayed Indoor Adult', factor: 1.2 },
  { id: 'intact_adult', label: 'Intact Adult Cat', factor: 1.4 },
  { id: 'active_adult', label: 'Active / Playful Adult Cat', factor: 1.6 },
  { id: 'inactive_prone', label: 'Inactive or Weight-Prone Adult', factor: 1.0 },
  { id: 'vet_weight_loss', label: 'Vet-Supervised Weight Plan (Strict Vet Guidance)', factor: 0.8 },
  { id: 'kitten_growing', label: 'Growing Kitten (Under 12 Months)', factor: 2.5 },
  { id: 'senior_cat', label: 'Senior Cat (10+ Years, Calm)', factor: 1.1 },
] as const;

export function calculatePetCalories(
  weight: number,
  unit: WeightUnit,
  factor: number,
  profileLabel: string
): CalorieResult {
  const weightKg = toKg(weight, unit);
  const rer = 70 * Math.pow(weightKg, 0.75);
  const der = rer * factor;
  return {
    weightKg: Math.round(weightKg * 100) / 100,
    rer: Math.round(rer),
    der: Math.round(der),
    rangeMin: Math.round(der * 0.9),
    rangeMax: Math.round(der * 1.1),
    maxTreatKcal: Math.round(der * 0.1),
    factor,
    profileLabel,
  };
}

// ============================================================================
// 6. PET WATER INTAKE ESTIMATOR
// ============================================================================
export interface WaterIntakeResult {
  totalMinMl: number;
  totalMaxMl: number;
  totalMidMl: number;
  bowlMinMl: number;
  bowlMaxMl: number;
  totalMinOz: number;
  totalMaxOz: number;
  totalCups: number;
  dietMoistureNote: string;
}

export function calculateWaterIntake(
  weight: number,
  unit: WeightUnit,
  species: 'dog' | 'cat',
  diet: 'dry' | 'mixed' | 'wet',
  climate: 'normal' | 'warm_active'
): WaterIntakeResult {
  const weightKg = toKg(weight, unit);
  const climateMultiplier = climate === 'warm_active' ? 1.2 : 1.0;

  // Baseline veterinary maintenance range: ~50–60 ml/kg/day (cats ~45–60 ml/kg/day)
  const baseMinPerKg = species === 'cat' ? 45 : 50;
  const baseMaxPerKg = 60;

  const totalMinMl = Math.round(weightKg * baseMinPerKg * climateMultiplier);
  const totalMaxMl = Math.round(weightKg * baseMaxPerKg * climateMultiplier);
  const totalMidMl = Math.round((totalMinMl + totalMaxMl) / 2);

  // Estimate drinking bowl share based on moisture in diet
  const bowlFactor = diet === 'wet' ? 0.35 : diet === 'mixed' ? 0.65 : 0.92;
  const bowlMinMl = Math.round(totalMinMl * bowlFactor);
  const bowlMaxMl = Math.round(totalMaxMl * bowlFactor);

  const totalMinOz = Math.round((totalMinMl / 29.5735) * 10) / 10;
  const totalMaxOz = Math.round((totalMaxMl / 29.5735) * 10) / 10;
  const totalCups = Math.round((totalMidMl / 236.588) * 10) / 10;

  const dietMoistureNote =
    diet === 'wet'
      ? 'Wet canned diets (~75–80% moisture) supply a large portion of daily fluid needs, so drinking from the bowl is naturally lower.'
      : diet === 'mixed'
        ? 'Mixed wet and dry diets contribute partial hydration through meals; keep fresh water available all day.'
        : 'Dry kibble contains very little moisture (~8–10%), so nearly all daily hydration must come from fresh drinking water.';

  return {
    totalMinMl,
    totalMaxMl,
    totalMidMl,
    bowlMinMl,
    bowlMaxMl,
    totalMinOz,
    totalMaxOz,
    totalCups,
    dietMoistureNote,
  };
}

// ============================================================================
// 7. DOG FOOD QUANTITY CALCULATOR (LABEL-BASED)
// ============================================================================
export interface DogFoodResult {
  dailyCups: number;
  perMealCups: number;
  dailyGrams: number;
  perMealGrams: number;
  weeklyGrams: number;
  monthlyKg: number;
  daysPerBag: number | null;
}

export function calculateDogFoodQuantity(params: {
  dailyKcal: number;
  labelMode: 'per_cup' | 'per_100g';
  kcalPerCup: number;
  kcalPer100g: number;
  gramsPerCup: number;
  mealsPerDay: number;
  bagWeightKg?: number;
}): DogFoodResult {
  const {
    dailyKcal,
    labelMode,
    kcalPerCup,
    kcalPer100g,
    gramsPerCup,
    mealsPerDay,
    bagWeightKg,
  } = params;

  let dailyCups: number;
  let dailyGrams: number;

  if (labelMode === 'per_cup') {
    dailyCups = dailyKcal / kcalPerCup;
    dailyGrams = dailyCups * gramsPerCup;
  } else {
    dailyGrams = (dailyKcal / kcalPer100g) * 100;
    dailyCups = dailyGrams / gramsPerCup;
  }

  const perMealCups = dailyCups / mealsPerDay;
  const perMealGrams = dailyGrams / mealsPerDay;
  const weeklyGrams = dailyGrams * 7;
  const monthlyKg = (dailyGrams * 30) / 1000;
  const daysPerBag =
    bagWeightKg && bagWeightKg > 0 && dailyGrams > 0
      ? Math.floor((bagWeightKg * 1000) / dailyGrams)
      : null;

  return {
    dailyCups: Math.round(dailyCups * 100) / 100,
    perMealCups: Math.round(perMealCups * 100) / 100,
    dailyGrams: Math.round(dailyGrams),
    perMealGrams: Math.round(perMealGrams),
    weeklyGrams: Math.round(weeklyGrams),
    monthlyKg: Math.round(monthlyKg * 100) / 100,
    daysPerBag,
  };
}

// ============================================================================
// 8. CAT FOOD QUANTITY CALCULATOR (WET / DRY / MIXED LABEL-BASED)
// ============================================================================
export interface CatFoodResult {
  wetKcal: number;
  dryKcal: number;
  wetCansPerDay: number;
  wetCansPerMeal: number;
  dryGramsPerDay: number;
  dryGramsPerMeal: number;
  dryCupsPerDay: number;
  monthlyCans: number;
  monthlyDryKg: number;
}

export function calculateCatFoodQuantity(params: {
  dailyKcal: number;
  mode: 'dry' | 'wet' | 'mixed';
  wetSharePct: number;
  kcalPerCan: number;
  kcalPer100gDry: number;
  gramsPerCupDry: number;
  mealsPerDay: number;
}): CatFoodResult {
  const {
    dailyKcal,
    mode,
    wetSharePct,
    kcalPerCan,
    kcalPer100gDry,
    gramsPerCupDry,
    mealsPerDay,
  } = params;

  const actualWetPct = mode === 'wet' ? 100 : mode === 'dry' ? 0 : wetSharePct;
  const wetKcal = (dailyKcal * actualWetPct) / 100;
  const dryKcal = dailyKcal - wetKcal;

  const wetCansPerDay = kcalPerCan > 0 ? wetKcal / kcalPerCan : 0;
  const dryGramsPerDay = kcalPer100gDry > 0 ? (dryKcal / kcalPer100gDry) * 100 : 0;
  const dryCupsPerDay = gramsPerCupDry > 0 ? dryGramsPerDay / gramsPerCupDry : 0;

  return {
    wetKcal: Math.round(wetKcal),
    dryKcal: Math.round(dryKcal),
    wetCansPerDay: Math.round(wetCansPerDay * 100) / 100,
    wetCansPerMeal: Math.round((wetCansPerDay / mealsPerDay) * 100) / 100,
    dryGramsPerDay: Math.round(dryGramsPerDay),
    dryGramsPerMeal: Math.round(dryGramsPerDay / mealsPerDay),
    dryCupsPerDay: Math.round(dryCupsPerDay * 100) / 100,
    monthlyCans: Math.ceil(wetCansPerDay * 30),
    monthlyDryKg: Math.round(((dryGramsPerDay * 30) / 1000) * 100) / 100,
  };
}

// ============================================================================
// 9. PET FEEDING SCHEDULE PLANNER
// ============================================================================
export interface ScheduleSlot {
  time: string;
  label: string;
  detail: string;
  type: 'meal' | 'water' | 'activity';
}

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function formatMinutesTo12h(totalMins: number): string {
  const wrapped = ((Math.round(totalMins) % 1440) + 1440) % 1440;
  const h24 = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function buildFeedingSchedule(params: {
  species: 'dog' | 'cat';
  mealsPerDay: number;
  firstMealTime: string;
  lastMealTime: string;
  dailyPortion?: number;
  portionUnit: string;
  includeWaterRefresh: boolean;
  includeActivitySlot: boolean;
}): ScheduleSlot[] {
  const {
    species,
    mealsPerDay,
    firstMealTime,
    lastMealTime,
    dailyPortion,
    portionUnit,
    includeWaterRefresh,
    includeActivitySlot,
  } = params;

  const startMin = parseTimeToMinutes(firstMealTime);
  let endMin = parseTimeToMinutes(lastMealTime);
  if (endMin <= startMin) {
    endMin += 12 * 60;
  }

  const slots: Array<{ min: number; slot: ScheduleSlot }> = [];
  const interval = mealsPerDay > 1 ? (endMin - startMin) / (mealsPerDay - 1) : 0;
  const perMealAmount =
    dailyPortion && dailyPortion > 0
      ? `${Math.round((dailyPortion / mealsPerDay) * 100) / 100} ${portionUnit}`
      : 'Measured portion per label / vet guidance';

  const mealNames =
    mealsPerDay === 2
      ? ['Morning Meal', 'Evening Meal']
      : mealsPerDay === 3
        ? ['Morning Meal', 'Midday Meal', 'Evening Meal']
        : mealsPerDay === 4
          ? ['Breakfast Meal', 'Late Morning Meal', 'Afternoon Meal', 'Evening Meal']
          : ['Meal 1 (Morning)', 'Meal 2', 'Meal 3 (Midday)', 'Meal 4', 'Meal 5 (Evening)'];

  for (let i = 0; i < mealsPerDay; i++) {
    const t = startMin + i * interval;
    slots.push({
      min: t,
      slot: {
        time: formatMinutesTo12h(t),
        label: mealNames[i] || `Meal ${i + 1}`,
        detail: `${perMealAmount} · Rinse bowl & serve fresh water`,
        type: 'meal',
      },
    });
  }

  if (includeWaterRefresh) {
    const mid = startMin + (endMin - startMin) / 2;
    slots.push({
      min: mid + 15,
      slot: {
        time: formatMinutesTo12h(mid + 15),
        label: 'Midday Water Refresh',
        detail: 'Top up and clean drinking bowl; check hydration level',
        type: 'water',
      },
    });
  }

  if (includeActivitySlot) {
    const actMin = Math.max(startMin + 45, endMin - 90);
    slots.push({
      min: actMin,
      slot: {
        time: formatMinutesTo12h(actMin),
        label: species === 'dog' ? 'Walk & Enrichment Session' : 'Interactive Play Session',
        detail:
          species === 'dog'
            ? 'Leash walk or calm mental enrichment before evening meal'
            : '10–15 min wand-toy hunt & play before mealtime',
        type: 'activity',
      },
    });
  }

  return slots.sort((a, b) => a.min - b.min).map((s) => s.slot);
}

// ============================================================================
// 10. PUPPY GROWTH TRACKER
// ============================================================================
export type PuppyBreedSize = 'toy' | 'small' | 'medium' | 'large' | 'giant';

export interface PuppyProjectionResult {
  percentAdultEstimate: number;
  projectedAdultMid: number;
  projectedAdultLow: number;
  projectedAdultHigh: number;
  maturityAgeLabel: string;
}

export function estimatePuppyAdultWeight(
  currentWeight: number,
  ageWeeks: number,
  size: PuppyBreedSize
): PuppyProjectionResult {
  // Approximate week at which puppy reaches ~50% adult weight & maturity window
  const curveParams: Record<
    PuppyBreedSize,
    { halfWeek: number; matureWeeks: number; maturityAgeLabel: string }
  > = {
    toy: { halfWeek: 13, matureWeeks: 40, maturityAgeLabel: '9–10 months' },
    small: { halfWeek: 15, matureWeeks: 44, maturityAgeLabel: '10–12 months' },
    medium: { halfWeek: 18, matureWeeks: 52, maturityAgeLabel: '12–14 months' },
    large: { halfWeek: 22, matureWeeks: 68, maturityAgeLabel: '15–18 months' },
    giant: { halfWeek: 26, matureWeeks: 84, maturityAgeLabel: '18–24 months' },
  };

  const { halfWeek, matureWeeks, maturityAgeLabel } = curveParams[size];
  // Smooth Gompertz-style growth fraction clamped cleanly between 0.08 and 1.0
  let fraction: number;
  if (ageWeeks >= matureWeeks) {
    fraction = 1.0;
  } else {
    const k = Math.log(2) / halfWeek;
    fraction = 1 - Math.exp(-k * ageWeeks);
    // Slight adjustment for early neonatal curve accuracy
    fraction = Math.min(0.99, Math.max(0.1, fraction * (0.92 + 0.08 * (ageWeeks / matureWeeks))));
  }

  const mid = currentWeight / fraction;
  const spread = ageWeeks < 14 ? 0.16 : 0.11;

  return {
    percentAdultEstimate: Math.round(fraction * 100),
    projectedAdultMid: Math.round(mid * 10) / 10,
    projectedAdultLow: Math.round(mid * (1 - spread) * 10) / 10,
    projectedAdultHigh: Math.round(mid * (1 + spread) * 10) / 10,
    maturityAgeLabel,
  };
}

// ============================================================================
// 11. KITTEN GROWTH TRACKER
// ============================================================================
export interface KittenEvaluationResult {
  weightGrams: number;
  expectedMinGrams: number;
  expectedMaxGrams: number;
  statusLabel: string;
  guidanceNote: string;
}

export function evaluateKittenGrowth(
  weightValue: number,
  unit: 'g' | 'oz' | 'lb',
  ageWeeks: number
): KittenEvaluationResult {
  const weightGrams =
    unit === 'g'
      ? weightValue
      : unit === 'oz'
        ? weightValue * 28.3495
        : weightValue * 453.592;

  // Educational reference band: birth ~100g, +90–115g/week up to 20 wks, tapering smoothly to 52 wks
  let expectedMinGrams: number;
  let expectedMaxGrams: number;
  if (ageWeeks <= 20) {
    expectedMinGrams = Math.round(85 + ageWeeks * 85);
    expectedMaxGrams = Math.round(130 + ageWeeks * 125);
  } else {
    const extraWeeks = Math.min(ageWeeks - 20, 32);
    expectedMinGrams = Math.round(1785 + extraWeeks * 42);
    expectedMaxGrams = Math.round(2630 + extraWeeks * 75);
  }

  let statusLabel = 'Within General Milestone Band';
  let guidanceNote =
    'Current weight falls within typical domestic kitten reference ranges. Track steady week-to-week gain and confirm growth at routine vet visits.';

  if (weightGrams < expectedMinGrams) {
    statusLabel = 'Below General Reference Band';
    guidanceNote =
      'Weight is below typical domestic averages (normal for petite breeds, or worth monitoring closely). If weight gain stalls or drops, consult your veterinarian promptly.';
  } else if (weightGrams > expectedMaxGrams) {
    statusLabel = 'Above General Reference Band';
    guidanceNote =
      'Weight is above typical domestic averages—common in large-framed breeds (e.g., Maine Coon) or robust growers. Review body condition with your veterinarian.';
  }

  return {
    weightGrams: Math.round(weightGrams),
    expectedMinGrams,
    expectedMaxGrams,
    statusLabel,
    guidanceNote,
  };
}

// ============================================================================
// 16. VACCINATION DUE STATUS CALCULATOR
// ============================================================================
export interface VaccineStatusInfo {
  daysRemaining: number;
  status: 'up_to_date' | 'due_soon' | 'overdue';
  label: string;
}

export function getVaccineDueStatus(nextDueDateStr: string): VaccineStatusInfo {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${nextDueDateStr}T00:00:00`);
  const diffMs = due.getTime() - today.getTime();
  const daysRemaining = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (daysRemaining < 0) {
    return {
      daysRemaining,
      status: 'overdue',
      label: `Past due by ${Math.abs(daysRemaining)} day${Math.abs(daysRemaining) === 1 ? '' : 's'}`,
    };
  }
  if (daysRemaining <= 30) {
    return {
      daysRemaining,
      status: 'due_soon',
      label:
        daysRemaining === 0
          ? 'Due today'
          : `Due in ${daysRemaining} day${daysRemaining === 1 ? '' : 's'}`,
    };
  }
  return {
    daysRemaining,
    status: 'up_to_date',
    label: `Up to date (${daysRemaining} days left)`,
  };
}

// ============================================================================
// 17. MEDICATION DAILY TIMETABLE GENERATOR
// ============================================================================
export function generateMedicationTimes(
  startTime: string,
  frequency: 'once' | 'twice' | 'three_times' | 'every_6h'
): string[] {
  const startMin = parseTimeToMinutes(startTime);
  const counts: Record<typeof frequency, number> = {
    once: 1,
    twice: 2,
    three_times: 3,
    every_6h: 4,
  };
  const stepHours: Record<typeof frequency, number> = {
    once: 24,
    twice: 12,
    three_times: 8,
    every_6h: 6,
  };
  const times: string[] = [];
  for (let i = 0; i < counts[frequency]; i++) {
    times.push(formatMinutesTo12h(startMin + i * stepHours[frequency] * 60));
  }
  return times;
}

// ============================================================================
// 18. PET TRAVEL CHECKLIST GENERATOR
// ============================================================================
export interface TravelChecklistItem {
  id: string;
  category: string;
  text: string;
}

export function generateTravelChecklist(params: {
  species: 'dog' | 'cat' | 'both';
  mode: 'car' | 'flight' | 'hotel';
  days: number;
  climate: 'mild' | 'warm' | 'cold';
  hasMedication: boolean;
  motionSensitive: boolean;
  puppyOrSenior: boolean;
}): TravelChecklistItem[] {
  const { species, mode, days, climate, hasMedication, motionSensitive, puppyOrSenior } = params;
  const foodDays = days + 2;
  const items: TravelChecklistItem[] = [];
  let seq = 1;
  const add = (category: string, text: string) => {
    items.push({ id: `item-${seq++}`, category, text });
  };

  // Documents & Identification
  add('Documents & Identification', 'Collar/harness with up-to-date ID tag & phone number');
  add('Documents & Identification', 'Digital & printed copy of official vaccination certificate');
  add('Documents & Identification', 'Recent clear photo of your pet & microchip registration number');
  add('Documents & Identification', 'Phone number & address of a 24/7 emergency vet at destination');
  if (mode === 'flight') {
    add('Documents & Identification', 'Veterinary Health Certificate (check airline window, often 10 days)');
    add('Documents & Identification', 'Confirmed airline pet reservation & carrier dimension approval');
  }
  if (mode === 'hotel') {
    add('Documents & Identification', 'Confirmed pet-friendly lodging policy & deposit documentation');
  }

  // Food & Hydration
  add('Food & Hydration', `Pre-measured regular pet food for ${foodDays} days (${days} trip days + 2-day buffer)`);
  add('Food & Hydration', 'Collapsible travel food & water bowls');
  add('Food & Hydration', 'Bottled water from home or familiar filtered water supply');
  add('Food & Hydration', 'Favorite low-mess training treats or calming chews');

  // Safety & Transport
  if (mode === 'car') {
    add('Safety & Transport', 'Crash-tested travel harness, seatbelt tether, or secured travel crate');
    add('Safety & Transport', 'Window sunshade & seat protector / waterproof blanket');
  } else if (mode === 'flight') {
    add('Safety & Transport', 'Airline-compliant ventilated carrier with absorbent liner & contact label');
  } else {
    add('Safety & Transport', 'Portable travel crate or familiar bedding for hotel room comfort');
  }

  if (species === 'dog' || species === 'both') {
    add('Dog Essentials', 'Sturdy standard leash (non-retractable) plus spare backup leash');
    add('Dog Essentials', 'Generous roll of waste pickup bags & clip-on dispenser');
    add('Dog Essentials', 'Microfiber towel for muddy paws & quick brush');
  }

  if (species === 'cat' || species === 'both') {
    add('Cat Essentials', 'Secure hard-sided or reinforced soft cat carrier lined with familiar blanket');
    add('Cat Essentials', 'Portable travel litter box, familiar litter supply, scoop & sealed disposal bags');
    add('Cat Essentials', 'Secure feline harness (if opening carrier during travel stops)');
  }

  // Climate Gear
  if (climate === 'warm') {
    add('Climate & Comfort', 'Cooling mat or damp bandana plus extra chilled water supply');
    add('Climate & Comfort', 'Paw protection awareness for hot pavement & portable shade');
  } else if (climate === 'cold') {
    add('Climate & Comfort', 'Insulated pet jacket/sweater (for short-haired or small breeds)');
    add('Climate & Comfort', 'Paw balm / booties for road salt and snow, plus extra warm blanket');
  } else {
    add('Climate & Comfort', 'Familiar blanket or toy carrying reassuring home scent');
  }

  // Health & Special Needs
  add('Health & Emergency Kit', 'Pet-safe wipes, paper towels, and enzymatic mess cleaner');
  add('Health & Emergency Kit', 'Basic pet first-aid pouch (gauze, vet wrap, tweezers, saline rinse)');
  if (hasMedication) {
    add('Health & Emergency Kit', 'Vet-prescribed medications in original labeled bottles (+ 2 extra days)');
    add('Health & Emergency Kit', 'Printed daily medication timetable & prescribing clinic number');
  }
  if (motionSensitive) {
    add('Health & Emergency Kit', 'Extra absorbent carrier pads & vet-approved travel comfort plan');
  }
  if (puppyOrSenior) {
    add('Health & Emergency Kit', 'Extra puppy/incontinence pads & orthopedic/supportive travel mat');
  }

  return items;
}
