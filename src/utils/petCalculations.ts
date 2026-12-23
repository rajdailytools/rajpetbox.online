/**
 * Reusable, deterministic, client-side calculation engine for all 30 RajPetBox tools.
 * Biological, health, nutrition and weight outputs are educational estimates only.
 */

export type WeightUnit = 'kg' | 'lb';
export type CurrencyCode =
  | 'USD'
  | 'INR'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'EUR'
  | 'AED'
  | 'SGD'
  | 'JPY';

export const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string; decimals: number }> = {
  USD: { symbol: '$', label: 'USD ($)', decimals: 2 },
  INR: { symbol: '₹', label: 'INR (₹)', decimals: 0 },
  GBP: { symbol: '£', label: 'GBP (£)', decimals: 2 },
  CAD: { symbol: 'C$', label: 'CAD (C$)', decimals: 2 },
  AUD: { symbol: 'A$', label: 'AUD (A$)', decimals: 2 },
  EUR: { symbol: '€', label: 'EUR (€)', decimals: 2 },
  AED: { symbol: 'AED ', label: 'AED', decimals: 2 },
  SGD: { symbol: 'S$', label: 'SGD (S$)', decimals: 2 },
  JPY: { symbol: '¥', label: 'JPY (¥)', decimals: 0 },
};

export function toKg(weight: number, unit: WeightUnit): number {
  return unit === 'lb' ? weight * 0.45359237 : weight;
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  return `${cfg.symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  })}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

// ============================================================================
// DOG & CAT AGE
// ============================================================================
export type DogSize = 'small' | 'medium' | 'large' | 'giant';

export function calculateDogAge(years: number, months: number, size: DogSize) {
  const totalDogYears = years + months / 12;
  const perYearAfterTwo: Record<DogSize, number> = { small: 4, medium: 5, large: 6, giant: 7 };
  const seniorThresholds: Record<DogSize, number> = { small: 10, medium: 8, large: 7, giant: 6 };
  const sizeLabels: Record<DogSize, string> = {
    small: 'Small (< 9 kg / 20 lb)',
    medium: 'Medium (9–23 kg / 20–50 lb)',
    large: 'Large (23–41 kg / 50–90 lb)',
    giant: 'Giant (> 41 kg / 90 lb)',
  };
  let humanYearsEstimate: number;
  if (totalDogYears <= 1) humanYearsEstimate = totalDogYears * 15;
  else if (totalDogYears <= 2) humanYearsEstimate = 15 + (totalDogYears - 1) * 9;
  else humanYearsEstimate = 24 + (totalDogYears - 2) * perYearAfterTwo[size];

  const epigeneticHumanYears =
    totalDogYears >= 1 ? Math.round((16 * Math.log(totalDogYears) + 31) * 10) / 10 : null;

  const seniorThresholdYears = seniorThresholds[size];
  let lifeStage = 'Young Adult';
  if (totalDogYears < 1) lifeStage = 'Puppy';
  else if (totalDogYears < 2 && (size === 'large' || size === 'giant')) lifeStage = 'Junior';
  else if (totalDogYears < seniorThresholdYears * 0.6) lifeStage = 'Young Adult';
  else if (totalDogYears < seniorThresholdYears) lifeStage = 'Mature Adult';
  else lifeStage = 'Senior';

  return {
    totalDogYears: Math.round(totalDogYears * 100) / 100,
    humanYearsEstimate: Math.round(humanYearsEstimate * 10) / 10,
    epigeneticHumanYears,
    lifeStage,
    seniorThresholdYears,
    sizeLabel: sizeLabels[size],
  };
}

export function calculateCatAge(years: number, months: number, lifestyle: 'indoor' | 'outdoor') {
  const totalCatYears = years + months / 12;
  let humanYearsEstimate: number;
  if (totalCatYears <= 0.5) humanYearsEstimate = (totalCatYears / 0.5) * 10;
  else if (totalCatYears <= 1) humanYearsEstimate = 10 + ((totalCatYears - 0.5) / 0.5) * 5;
  else if (totalCatYears <= 2) humanYearsEstimate = 15 + (totalCatYears - 1) * 9;
  else humanYearsEstimate = 24 + (totalCatYears - 2) * 4;

  let lifeStage = 'Young Adult (1–6 yrs)';
  if (totalCatYears < 1) lifeStage = 'Kitten (0–1 yr)';
  else if (totalCatYears <= 6) lifeStage = 'Young Adult (1–6 yrs)';
  else if (totalCatYears <= 10) lifeStage = 'Mature Adult (7–10 yrs)';
  else lifeStage = 'Senior (10+ yrs)';

  return {
    totalCatYears: Math.round(totalCatYears * 100) / 100,
    humanYearsEstimate: Math.round(humanYearsEstimate * 10) / 10,
    lifeStage,
    lifestyleNote:
      lifestyle === 'indoor'
        ? 'Indoor cats benefit from daily interactive play, clean litter boxes and annual vet checkups.'
        : 'Cats with outdoor access benefit from routine parasite prevention, ID tags and regular vet visits.',
  };
}

// ============================================================================
// DOG PREGNANCY TIMELINE (~63 days average; 58–68 day window)
// ============================================================================
export function calculateDogPregnancy(matingDateIso: string) {
  const earliestDue = addDaysIso(matingDateIso, 58);
  const averageDue = addDaysIso(matingDateIso, 63);
  const latestDue = addDaysIso(matingDateIso, 68);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const mating = new Date(`${matingDateIso}T00:00:00`);
  const dayCount = Math.round((today.getTime() - mating.getTime()) / (1000 * 60 * 60 * 24));

  const milestones = [
    { day: 'Day 25–30', date: addDaysIso(matingDateIso, 28), title: 'Vet Ultrasound Confirmation Window', note: 'Schedule a veterinary visit to medically confirm pregnancy.' },
    { day: 'Day 42–45', date: addDaysIso(matingDateIso, 45), title: 'Prenatal Vet Check & Nutrition Review', note: 'Discuss stage-appropriate diet adjustments and optional X-ray timing with your vet.' },
    { day: 'Day 50–55', date: addDaysIso(matingDateIso, 52), title: 'Prepare Calm Whelping Area', note: 'Set up a quiet, warm, clean whelping space and keep emergency vet numbers handy.' },
    { day: 'Day 58–68', date: averageDue, title: 'Estimated Whelping Window (~63 days avg)', note: `Broad estimate: ${earliestDue} to ${latestDue}. Monitor closely and stay in touch with your vet.` },
  ];

  return { earliestDue, averageDue, latestDue, dayCount, milestones };
}

// ============================================================================
// CALORIES (RER & DER)
// ============================================================================
export const DOG_CALORIE_PROFILES = [
  { id: 'neutered_adult', label: 'Neutered / Spayed Adult (Typical)', factor: 1.6 },
  { id: 'intact_adult', label: 'Intact Adult (Moderate Activity)', factor: 1.8 },
  { id: 'inactive_prone', label: 'Inactive or Weight-Prone Adult', factor: 1.3 },
  { id: 'active_working', label: 'Active / Sporting Dog', factor: 2.2 },
  { id: 'puppy_under_4m', label: 'Growing Puppy (< 4 Months)', factor: 3.0 },
  { id: 'puppy_4_12m', label: 'Growing Puppy (4–12 Months)', factor: 2.0 },
  { id: 'senior_calm', label: 'Senior Dog (Calm Lifestyle)', factor: 1.4 },
] as const;

export const CAT_CALORIE_PROFILES = [
  { id: 'neutered_indoor', label: 'Neutered Indoor Adult Cat', factor: 1.2 },
  { id: 'intact_adult', label: 'Intact Adult Cat', factor: 1.4 },
  { id: 'active_adult', label: 'Active / Playful Adult Cat', factor: 1.6 },
  { id: 'inactive_prone', label: 'Inactive or Weight-Prone Cat', factor: 1.0 },
  { id: 'kitten_growing', label: 'Growing Kitten (< 12 Months)', factor: 2.5 },
  { id: 'senior_cat', label: 'Senior Cat (10+ yrs, Calm)', factor: 1.1 },
] as const;

export function calculatePetCalories(weight: number, unit: WeightUnit, factor: number, profileLabel: string) {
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
// WATER INTAKE
// ============================================================================
export function calculateWaterIntake(
  weight: number,
  unit: WeightUnit,
  species: 'dog' | 'cat' | 'small-pet',
  diet: 'dry' | 'mixed' | 'wet',
  climate: 'normal' | 'warm_active'
) {
  const weightKg = toKg(weight, unit);
  const climateMultiplier = climate === 'warm_active' ? 1.2 : 1.0;
  const baseMin = species === 'cat' ? 45 : species === 'small-pet' ? 60 : 50;
  const baseMax = species === 'small-pet' ? 100 : 60;

  const totalMinMl = Math.round(weightKg * baseMin * climateMultiplier);
  const totalMaxMl = Math.round(weightKg * baseMax * climateMultiplier);
  const totalMidMl = Math.round((totalMinMl + totalMaxMl) / 2);

  const bowlFactor = diet === 'wet' ? 0.35 : diet === 'mixed' ? 0.65 : 0.92;
  const bowlMinMl = Math.round(totalMinMl * bowlFactor);
  const bowlMaxMl = Math.round(totalMaxMl * bowlFactor);

  return {
    totalMinMl,
    totalMaxMl,
    totalMidMl,
    bowlMinMl,
    bowlMaxMl,
    totalMinOz: Math.round((totalMinMl / 29.5735) * 10) / 10,
    totalMaxOz: Math.round((totalMaxMl / 29.5735) * 10) / 10,
    totalCups: Math.round((totalMidMl / 236.588) * 10) / 10,
    note:
      diet === 'wet'
        ? 'Wet food (~75–80% moisture) supplies substantial hydration directly through meals.'
        : diet === 'mixed'
          ? 'Mixed wet & dry feeding adds meal moisture; keep fresh water available all day.'
          : 'Dry diets contain minimal moisture (~8–10%), so drinking water supplies nearly all daily fluids.',
  };
}

// ============================================================================
// DOG FOOD & CAT FOOD (LABEL-BASED)
// ============================================================================
export function calculateDogFoodQuantity(params: {
  dailyKcal: number;
  labelMode: 'per_cup' | 'per_100g';
  kcalPerCup: number;
  kcalPer100g: number;
  gramsPerCup: number;
  mealsPerDay: number;
  bagWeightKg?: number;
}) {
  const { dailyKcal, labelMode, kcalPerCup, kcalPer100g, gramsPerCup, mealsPerDay, bagWeightKg } = params;
  const dailyCups = labelMode === 'per_cup' ? dailyKcal / kcalPerCup : ((dailyKcal / kcalPer100g) * 100) / gramsPerCup;
  const dailyGrams = labelMode === 'per_cup' ? dailyCups * gramsPerCup : (dailyKcal / kcalPer100g) * 100;
  return {
    dailyCups: Math.round(dailyCups * 100) / 100,
    perMealCups: Math.round((dailyCups / mealsPerDay) * 100) / 100,
    dailyGrams: Math.round(dailyGrams),
    perMealGrams: Math.round(dailyGrams / mealsPerDay),
    monthlyKg: Math.round(((dailyGrams * 30.44) / 1000) * 100) / 100,
    daysPerBag: bagWeightKg && bagWeightKg > 0 && dailyGrams > 0 ? Math.floor((bagWeightKg * 1000) / dailyGrams) : null,
  };
}

export function calculateCatFoodQuantity(params: {
  dailyKcal: number;
  mode: 'dry' | 'wet' | 'mixed';
  wetSharePct: number;
  kcalPerCan: number;
  kcalPer100gDry: number;
  gramsPerCupDry: number;
  mealsPerDay: number;
}) {
  const { dailyKcal, mode, wetSharePct, kcalPerCan, kcalPer100gDry, gramsPerCupDry, mealsPerDay } = params;
  const actualWetPct = mode === 'wet' ? 100 : mode === 'dry' ? 0 : wetSharePct;
  const wetKcal = (dailyKcal * actualWetPct) / 100;
  const dryKcal = dailyKcal - wetKcal;
  const wetCansPerDay = kcalPerCan > 0 ? wetKcal / kcalPerCan : 0;
  const dryGramsPerDay = kcalPer100gDry > 0 ? (dryKcal / kcalPer100gDry) * 100 : 0;
  return {
    wetKcal: Math.round(wetKcal),
    dryKcal: Math.round(dryKcal),
    wetCansPerDay: Math.round(wetCansPerDay * 100) / 100,
    wetCansPerMeal: Math.round((wetCansPerDay / mealsPerDay) * 100) / 100,
    dryGramsPerDay: Math.round(dryGramsPerDay),
    dryGramsPerMeal: Math.round(dryGramsPerDay / mealsPerDay),
    dryCupsPerDay: Math.round((dryGramsPerDay / Math.max(1, gramsPerCupDry)) * 100) / 100,
    monthlyCans: Math.ceil(wetCansPerDay * 30),
    monthlyDryKg: Math.round(((dryGramsPerDay * 30) / 1000) * 100) / 100,
  };
}

// ============================================================================
// TREAT PORTION (10% RULE)
// ============================================================================
export function calculateTreatPortion(dailyKcal: number, kcalPerTreat: number, treatSharePct = 10) {
  const maxTreatKcal = Math.round((dailyKcal * treatSharePct) / 100);
  const maxPieces = kcalPerTreat > 0 ? Math.floor(maxTreatKcal / kcalPerTreat) : 0;
  const mainMealKcal = Math.max(0, Math.round(dailyKcal - maxTreatKcal));
  return { maxTreatKcal, maxPieces, mainMealKcal };
}

// ============================================================================
// SCHEDULES & TIME HELPERS
// ============================================================================
export interface ScheduleSlot {
  time: string;
  label: string;
  detail: string;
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
  species: 'dog' | 'cat' | 'small-pet';
  mealsPerDay: number;
  firstMealTime: string;
  lastMealTime: string;
  dailyPortion?: number;
  portionUnit: string;
  includeWaterRefresh: boolean;
}) {
  const { species, mealsPerDay, firstMealTime, lastMealTime, dailyPortion, portionUnit, includeWaterRefresh } = params;
  const startMin = parseTimeToMinutes(firstMealTime);
  let endMin = parseTimeToMinutes(lastMealTime);
  if (endMin <= startMin) endMin += 12 * 60;
  const interval = mealsPerDay > 1 ? (endMin - startMin) / (mealsPerDay - 1) : 0;
  const perMeal =
    dailyPortion && dailyPortion > 0
      ? `${Math.round((dailyPortion / mealsPerDay) * 100) / 100} ${portionUnit}`
      : 'Measured portion per label / vet guidance';

  const items: Array<{ min: number; slot: ScheduleSlot }> = [];
  for (let i = 0; i < mealsPerDay; i++) {
    const t = startMin + i * interval;
    items.push({
      min: t,
      slot: {
        time: formatMinutesTo12h(t),
        label: i === 0 ? 'Morning Meal' : i === mealsPerDay - 1 ? 'Evening Meal' : `Meal ${i + 1}`,
        detail: `${perMeal} · Clean bowl & serve fresh water`,
      },
    });
  }
  if (includeWaterRefresh) {
    const mid = startMin + (endMin - startMin) / 2;
    items.push({
      min: mid + 15,
      slot: {
        time: formatMinutesTo12h(mid + 15),
        label: species === 'small-pet' ? 'Midday Hay & Water Refresh' : 'Midday Water Refresh',
        detail: 'Check bowl cleanliness and top up cool fresh water',
      },
    });
  }
  return items.sort((a, b) => a.min - b.min).map((i) => i.slot);
}

export function generateMedicationTimes(startTime: string, frequency: 'once' | 'twice' | 'three_times' | 'every_6h'): string[] {
  const startMin = parseTimeToMinutes(startTime);
  const map = { once: { n: 1, step: 24 }, twice: { n: 2, step: 12 }, three_times: { n: 3, step: 8 }, every_6h: { n: 4, step: 6 } };
  const { n, step } = map[frequency];
  return Array.from({ length: n }, (_, i) => formatMinutesTo12h(startMin + i * step * 60));
}

export function getVaccineDueStatus(nextDueDateStr: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${nextDueDateStr}T00:00:00`);
  const daysRemaining = Math.round((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (daysRemaining < 0) return { daysRemaining, status: 'overdue' as const, label: `Past due by ${Math.abs(daysRemaining)}d` };
  if (daysRemaining <= 30) return { daysRemaining, status: 'due_soon' as const, label: daysRemaining === 0 ? 'Due today' : `Due in ${daysRemaining}d` };
  return { daysRemaining, status: 'up_to_date' as const, label: `Up to date (${daysRemaining}d left)` };
}

// ============================================================================
// WALKING & EXERCISE PLANS
// ============================================================================
export function buildDogWalkingPlan(
  ageGroup: 'puppy' | 'adult' | 'senior',
  energy: 'low' | 'moderate' | 'high',
  weather: 'mild' | 'hot' | 'cold',
  firstWalkTime: string
) {
  const baseTotal =
    ageGroup === 'puppy' ? (energy === 'high' ? 35 : 25) : ageGroup === 'senior' ? (energy === 'low' ? 20 : 30) : energy === 'low' ? 35 : energy === 'moderate' ? 55 : 85;
  const startMin = parseTimeToMinutes(firstWalkTime);
  const slots: ScheduleSlot[] = [
    {
      time: formatMinutesTo12h(startMin),
      label: 'Morning Walk & Sniff',
      detail: `${Math.round(baseTotal * 0.45)} min · Calm leash pace & outdoor potty break`,
    },
    {
      time: formatMinutesTo12h(startMin + 6 * 60),
      label: 'Midday Enrichment Break',
      detail: `${Math.round(baseTotal * 0.15)} min · Quick potty / shaded sniff break`,
    },
    {
      time: formatMinutesTo12h(startMin + 10.5 * 60),
      label: 'Evening Walk & Unwind',
      detail: `${Math.round(baseTotal * 0.4)} min · Relaxed stroll & hydration afterward`,
    },
  ];
  const weatherTip =
    weather === 'hot'
      ? 'Walk early or after sunset, test pavement heat with your palm, and carry chilled water.'
      : weather === 'cold'
        ? 'Use a jacket for short-haired dogs, check paws for ice/salt, and keep walks brisk.'
        : 'Comfortable conditions—bring water for longer walks and allow plenty of calm sniffing.';
  return { totalMinutes: baseTotal, slots, weatherTip };
}

// ============================================================================
// TRAVEL CHECKLIST
// ============================================================================
export interface TravelChecklistItem {
  id: string;
  category: string;
  text: string;
}

export function generateTravelChecklist(params: {
  species: 'dog' | 'cat' | 'small-pet';
  mode: 'car' | 'flight' | 'hotel';
  days: number;
  climate: 'mild' | 'warm' | 'cold';
  hasMedication: boolean;
}): TravelChecklistItem[] {
  const { species, mode, days, climate, hasMedication } = params;
  const foodDays = days + 2;
  const items: TravelChecklistItem[] = [];
  let seq = 1;
  const add = (category: string, text: string) => items.push({ id: `tc-${seq++}`, category, text });

  add('Documents & ID', 'Collar/carrier ID tag with active phone number');
  add('Documents & ID', 'Printed & digital copy of vaccination certificate');
  add('Documents & ID', 'Recent photo of pet & emergency vet contact at destination');
  if (mode === 'flight') add('Documents & ID', 'Airline pet reservation & vet health certificate timing check');
  if (mode === 'hotel') add('Documents & ID', 'Pet-friendly stay confirmation & rules');

  add('Food & Hydration', `Pre-measured usual food for ${foodDays} days (${days} trip days + 2-day buffer)`);
  add('Food & Hydration', 'Collapsible travel bowls & familiar bottled water');
  add('Food & Hydration', 'Low-mess calming treats or enrichment chews');

  if (species === 'dog') {
    add('Dog Gear', mode === 'car' ? 'Crash-tested harness/crate & seat cover' : 'Ventilated airline-compliant carrier');
    add('Dog Gear', 'Standard leash, backup leash, waste bags & paw towel');
  } else if (species === 'cat') {
    add('Cat Gear', 'Secure hard/soft carrier lined with familiar scent blanket');
    add('Cat Gear', 'Portable litter box, familiar litter, scoop & sealed disposal bags');
  } else {
    add('Small Pet Gear', 'Well-ventilated escape-proof travel carrier with soft bedding');
    add('Small Pet Gear', 'Extra hay/pellets, spill-proof water bottle & quiet cover cloth');
  }

  if (climate === 'warm') add('Comfort & Weather', 'Cooling mat, shade cover & extra chilled water');
  else if (climate === 'cold') add('Comfort & Weather', 'Warm blanket, pet coat (if short-haired) & paw balm');
  else add('Comfort & Weather', 'Familiar blanket or favorite comfort toy');

  add('Health & Safety', 'Pet-safe wipes, paper towels & compact first-aid pouch');
  if (hasMedication) {
    add('Health & Safety', 'Vet-prescribed medications in original labeled bottles (+ 2 extra days)');
  }
  return items;
}
