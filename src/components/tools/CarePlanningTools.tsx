import React, { useState, useEffect } from 'react';
import { Trash2, Plus } from 'lucide-react';
import {
  buildFeedingSchedule,
  calculateCatFoodQuantity,
  calculateDogFoodQuantity,
  estimatePuppyAdultWeight,
  evaluateKittenGrowth,
  PuppyBreedSize,
  WeightUnit,
} from '../../utils/petCalculations';
import {
  CopyResultButton,
  EstimateDisclaimerBanner,
  FieldLabel,
  INPUT_CLASS,
  ResultMetricCard,
  ToolActionButtons,
  ValidationAlert,
  WeightTrendChart,
} from './ToolUi';

// ============================================================================
// 7. DOG FOOD QUANTITY CALCULATOR (LABEL-BASED)
// ============================================================================
export function DogFoodQuantityCalculator() {
  const [dailyKcal, setDailyKcal] = useState('850');
  const [labelMode, setLabelMode] = useState<'per_cup' | 'per_100g'>('per_cup');
  const [kcalPerCup, setKcalPerCup] = useState('380');
  const [kcalPer100g, setKcalPer100g] = useState('365');
  const [gramsPerCup, setGramsPerCup] = useState('105');
  const [mealsPerDay, setMealsPerDay] = useState('2');
  const [bagWeightKg, setBagWeightKg] = useState('12');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() =>
    calculateDogFoodQuantity({
      dailyKcal: 850,
      labelMode: 'per_cup',
      kcalPerCup: 380,
      kcalPer100g: 365,
      gramsPerCup: 105,
      mealsPerDay: 2,
      bagWeightKg: 12,
    })
  );

  const handleCalculate = () => {
    const dk = Number(dailyKcal);
    const kpc = Number(kcalPerCup);
    const kp100 = Number(kcalPer100g);
    const gpc = Number(gramsPerCup);
    const meals = Number(mealsPerDay);
    const bag = bagWeightKg.trim() ? Number(bagWeightKg) : undefined;

    if (Number.isNaN(dk) || dk < 50 || dk > 8000) {
      setError('Please enter a valid daily calorie target between 50 and 8,000 kcal.');
      return;
    }
    if (labelMode === 'per_cup' && (Number.isNaN(kpc) || kpc < 100 || kpc > 1000)) {
      setError('Please enter the kcal per cup printed on your dog food bag (100–1,000).');
      return;
    }
    if (labelMode === 'per_100g' && (Number.isNaN(kp100) || kp100 < 50 || kp100 > 800)) {
      setError('Please enter the kcal per 100g printed on your dog food bag (50–800).');
      return;
    }
    if (Number.isNaN(gpc) || gpc < 40 || gpc > 250) {
      setError('Please enter a realistic grams-per-cup value (typically 85–125 g).');
      return;
    }
    if (bag !== undefined && (Number.isNaN(bag) || bag <= 0)) {
      setError('Bag weight must be a positive number.');
      return;
    }

    setError(null);
    setResult(
      calculateDogFoodQuantity({
        dailyKcal: dk,
        labelMode,
        kcalPerCup: kpc,
        kcalPer100g: kp100,
        gramsPerCup: gpc,
        mealsPerDay: meals,
        bagWeightKg: bag,
      })
    );
  };

  const handleReset = () => {
    setDailyKcal('850');
    setLabelMode('per_cup');
    setKcalPerCup('380');
    setKcalPer100g('365');
    setGramsPerCup('105');
    setMealsPerDay('2');
    setBagWeightKg('12');
    setError(null);
    setResult(
      calculateDogFoodQuantity({
        dailyKcal: 850,
        labelMode: 'per_cup',
        kcalPerCup: 380,
        kcalPer100g: 365,
        gramsPerCup: 105,
        mealsPerDay: 2,
        bagWeightKg: 12,
      })
    );
  };

  const copySummary = `Dog Food Quantity (Label-Based · RajPetBox)\nTarget: ${dailyKcal} kcal/day · ${mealsPerDay} meals/day\nDaily Total: ${result.dailyCups} cups (${result.dailyGrams} g)\nPer Meal: ${result.perMealCups} cups (${result.perMealGrams} g)\nMonthly Supply: ~${result.monthlyKg} kg${
    result.daysPerBag ? `\nEstimated Bag Duration (${bagWeightKg} kg): ~${result.daysPerBag} days` : ''
  }`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="df-kcal" hint="From calorie tool or vet">
            Daily Calorie Target (kcal)
          </FieldLabel>
          <input
            id="df-kcal"
            type="number"
            min="50"
            step="10"
            value={dailyKcal}
            onChange={(e) => setDailyKcal(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="df-label-mode">Food Label Metric</FieldLabel>
          <select
            id="df-label-mode"
            value={labelMode}
            onChange={(e) => setLabelMode(e.target.value as 'per_cup' | 'per_100g')}
            className={INPUT_CLASS}
          >
            <option value="per_cup">Label lists kcal per cup</option>
            <option value="per_100g">Label lists kcal per 100 g</option>
          </select>
        </div>
        {labelMode === 'per_cup' ? (
          <div>
            <FieldLabel htmlFor="df-kpc" hint="Check bag label">
              Food Label kcal / Cup
            </FieldLabel>
            <input
              id="df-kpc"
              type="number"
              min="100"
              step="5"
              value={kcalPerCup}
              onChange={(e) => setKcalPerCup(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        ) : (
          <div>
            <FieldLabel htmlFor="df-kp100" hint="kcal/kg ÷ 10">
              Food Label kcal / 100 g
            </FieldLabel>
            <input
              id="df-kp100"
              type="number"
              min="50"
              step="5"
              value={kcalPer100g}
              onChange={(e) => setKcalPer100g(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        )}
        <div>
          <FieldLabel htmlFor="df-gpc" hint="Usually 95–115 g">
            Grams per Standard Cup
          </FieldLabel>
          <input
            id="df-gpc"
            type="number"
            min="40"
            max="250"
            value={gramsPerCup}
            onChange={(e) => setGramsPerCup(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="df-meals">Meals per Day</FieldLabel>
          <select
            id="df-meals"
            value={mealsPerDay}
            onChange={(e) => setMealsPerDay(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="1">1 meal / day</option>
            <option value="2">2 meals / day</option>
            <option value="3">3 meals / day</option>
            <option value="4">4 meals / day</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="df-bag" hint="Optional">
            Food Bag Weight (kg)
          </FieldLabel>
          <input
            id="df-bag"
            type="number"
            min="0.5"
            step="0.5"
            value={bagWeightKg}
            onChange={(e) => setBagWeightKg(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Food Portions"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Daily Food Total"
          value={`${result.dailyCups} cups`}
          subtext={`${result.dailyGrams} g / day (label-based)`}
        />
        <ResultMetricCard
          label={`Per Meal (${mealsPerDay}×/day)`}
          value={`${result.perMealCups} cups`}
          subtext={`${result.perMealGrams} g per meal`}
        />
        <ResultMetricCard
          label="30-Day Supply"
          value={`${result.monthlyKg} kg`}
          subtext={`${(result.weeklyGrams / 1000).toFixed(2)} kg per week`}
        />
        <ResultMetricCard
          label="Est. Days per Bag"
          value={result.daysPerBag ? `~${result.daysPerBag} days` : '—'}
          subtext={bagWeightKg ? `Based on ${bagWeightKg} kg bag` : 'Enter bag weight'}
        />
      </div>

      <EstimateDisclaimerBanner text="Label-Driven Calculation: Portions are calculated strictly from your entered food label values and calorie goal. Compare with the manufacturer's feeding guide and adjust under veterinary guidance based on your dog's body condition." />
    </div>
  );
}

// ============================================================================
// 8. CAT FOOD QUANTITY CALCULATOR (WET / DRY / MIXED)
// ============================================================================
export function CatFoodQuantityCalculator() {
  const [dailyKcal, setDailyKcal] = useState('250');
  const [mode, setMode] = useState<'dry' | 'wet' | 'mixed'>('mixed');
  const [wetSharePct, setWetSharePct] = useState('50');
  const [kcalPerCan, setKcalPerCan] = useState('85');
  const [kcalPer100gDry, setKcalPer100gDry] = useState('400');
  const [gramsPerCupDry, setGramsPerCupDry] = useState('100');
  const [mealsPerDay, setMealsPerDay] = useState('2');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() =>
    calculateCatFoodQuantity({
      dailyKcal: 250,
      mode: 'mixed',
      wetSharePct: 50,
      kcalPerCan: 85,
      kcalPer100gDry: 400,
      gramsPerCupDry: 100,
      mealsPerDay: 2,
    })
  );

  const handleCalculate = () => {
    const dk = Number(dailyKcal);
    const wsp = Number(wetSharePct);
    const kpc = Number(kcalPerCan);
    const kp100 = Number(kcalPer100gDry);
    const gpc = Number(gramsPerCupDry);
    const meals = Number(mealsPerDay);

    if (Number.isNaN(dk) || dk < 40 || dk > 1200) {
      setError('Please enter a valid daily feline calorie target between 40 and 1,200 kcal.');
      return;
    }
    if (mode !== 'dry' && (Number.isNaN(kpc) || kpc < 20 || kpc > 500)) {
      setError('Please enter kcal per wet can/pouch from your food label (20–500).');
      return;
    }
    if (mode !== 'wet' && (Number.isNaN(kp100) || kp100 < 100 || kp100 > 700)) {
      setError('Please enter kcal per 100g dry kibble from your food label (100–700).');
      return;
    }

    setError(null);
    setResult(
      calculateCatFoodQuantity({
        dailyKcal: dk,
        mode,
        wetSharePct: wsp,
        kcalPerCan: kpc,
        kcalPer100gDry: kp100,
        gramsPerCupDry: gpc,
        mealsPerDay: meals,
      })
    );
  };

  const handleReset = () => {
    setDailyKcal('250');
    setMode('mixed');
    setWetSharePct('50');
    setKcalPerCan('85');
    setKcalPer100gDry('400');
    setGramsPerCupDry('100');
    setMealsPerDay('2');
    setError(null);
    setResult(
      calculateCatFoodQuantity({
        dailyKcal: 250,
        mode: 'mixed',
        wetSharePct: 50,
        kcalPerCan: 85,
        kcalPer100gDry: 400,
        gramsPerCupDry: 100,
        mealsPerDay: 2,
      })
    );
  };

  const copySummary = `Cat Food Quantity (Label-Based · RajPetBox)\nTarget: ${dailyKcal} kcal/day (${mode})\nWet Food: ${result.wetCansPerDay} cans/day (${result.wetKcal} kcal) → ${result.wetCansPerMeal} cans/meal\nDry Food: ${result.dryGramsPerDay} g/day (${result.dryCupsPerDay} cups · ${result.dryKcal} kcal) → ${result.dryGramsPerMeal} g/meal\n30-Day Supply: ${result.monthlyCans} cans + ${result.monthlyDryKg} kg dry`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="cf-kcal">Daily Calorie Target (kcal)</FieldLabel>
          <input
            id="cf-kcal"
            type="number"
            min="40"
            step="5"
            value={dailyKcal}
            onChange={(e) => setDailyKcal(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="cf-mode">Feeding Style</FieldLabel>
          <select
            id="cf-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as 'dry' | 'wet' | 'mixed')}
            className={INPUT_CLASS}
          >
            <option value="mixed">Mixed (Wet + Dry)</option>
            <option value="wet">Wet Food Only</option>
            <option value="dry">Dry Kibble Only</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="cf-meals">Meals per Day</FieldLabel>
          <select
            id="cf-meals"
            value={mealsPerDay}
            onChange={(e) => setMealsPerDay(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="2">2 meals / day</option>
            <option value="3">3 meals / day</option>
            <option value="4">4 meals / day</option>
            <option value="5">5 meals / day</option>
          </select>
        </div>

        {mode === 'mixed' && (
          <div>
            <FieldLabel htmlFor="cf-split" hint={`${100 - Number(wetSharePct)}% Dry`}>
              Wet Food Share ({wetSharePct}%)
            </FieldLabel>
            <input
              id="cf-split"
              type="range"
              min="10"
              max="90"
              step="10"
              value={wetSharePct}
              onChange={(e) => setWetSharePct(e.target.value)}
              className="w-full accent-[#047857] mt-2"
            />
          </div>
        )}

        {mode !== 'dry' && (
          <div>
            <FieldLabel htmlFor="cf-can-kcal" hint="From can/pouch label">
              Wet Food kcal / Can or Pouch
            </FieldLabel>
            <input
              id="cf-can-kcal"
              type="number"
              min="20"
              step="5"
              value={kcalPerCan}
              onChange={(e) => setKcalPerCan(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        )}

        {mode !== 'wet' && (
          <>
            <div>
              <FieldLabel htmlFor="cf-dry-kcal" hint="From dry bag label">
                Dry Food kcal / 100 g
              </FieldLabel>
              <input
                id="cf-dry-kcal"
                type="number"
                min="100"
                step="5"
                value={kcalPer100gDry}
                onChange={(e) => setKcalPer100gDry(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <FieldLabel htmlFor="cf-dry-gpc" hint="Optional cup ref">
                Dry Grams / Cup
              </FieldLabel>
              <input
                id="cf-dry-gpc"
                type="number"
                min="60"
                max="200"
                value={gramsPerCupDry}
                onChange={(e) => setGramsPerCupDry(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </>
        )}
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Cat Portions"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Wet Food / Day"
          value={mode === 'dry' ? '0 cans' : `${result.wetCansPerDay} cans`}
          subtext={
            mode === 'dry'
              ? 'Dry-only selected'
              : `${result.wetCansPerMeal} cans/meal · ${result.wetKcal} kcal`
          }
        />
        <ResultMetricCard
          accent={mode === 'dry'}
          label="Dry Kibble / Day"
          value={mode === 'wet' ? '0 g' : `${result.dryGramsPerDay} g`}
          subtext={
            mode === 'wet'
              ? 'Wet-only selected'
              : `${result.dryGramsPerMeal} g/meal (${result.dryCupsPerDay} cups)`
          }
        />
        <ResultMetricCard
          label="30-Day Wet Supply"
          value={`${result.monthlyCans} cans`}
          subtext="Rounded up to whole cans"
        />
        <ResultMetricCard
          label="30-Day Dry Supply"
          value={`${result.monthlyDryKg} kg`}
          subtext="Estimated monthly kibble"
        />
      </div>

      <EstimateDisclaimerBanner text="Label-Driven Calculation: Always verify wet can and dry kibble calories directly from your current packaging and confirm feline feeding amounts with your veterinarian." />
    </div>
  );
}

// ============================================================================
// 9. PET FEEDING SCHEDULE PLANNER
// ============================================================================
export function PetFeedingSchedulePlanner() {
  const [petName, setPetName] = useState('Milo');
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [mealsPerDay, setMealsPerDay] = useState('2');
  const [firstMealTime, setFirstMealTime] = useState('07:30');
  const [lastMealTime, setLastMealTime] = useState('19:30');
  const [dailyPortion, setDailyPortion] = useState('240');
  const [portionUnit, setPortionUnit] = useState('g');
  const [includeWater, setIncludeWater] = useState(true);
  const [includeActivity, setIncludeActivity] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [slots, setSlots] = useState(() =>
    buildFeedingSchedule({
      species: 'dog',
      mealsPerDay: 2,
      firstMealTime: '07:30',
      lastMealTime: '19:30',
      dailyPortion: 240,
      portionUnit: 'g',
      includeWaterRefresh: true,
      includeActivitySlot: true,
    })
  );

  const handleCalculate = () => {
    const dp = dailyPortion.trim() ? Number(dailyPortion) : undefined;
    if (dp !== undefined && (Number.isNaN(dp) || dp <= 0)) {
      setError('Optional daily portion must be a positive number.');
      return;
    }
    setError(null);
    setSlots(
      buildFeedingSchedule({
        species,
        mealsPerDay: Number(mealsPerDay),
        firstMealTime,
        lastMealTime,
        dailyPortion: dp,
        portionUnit,
        includeWaterRefresh: includeWater,
        includeActivitySlot: includeActivity,
      })
    );
  };

  const handleReset = () => {
    setPetName('Milo');
    setSpecies('dog');
    setMealsPerDay('2');
    setFirstMealTime('07:30');
    setLastMealTime('19:30');
    setDailyPortion('240');
    setPortionUnit('g');
    setIncludeWater(true);
    setIncludeActivity(true);
    setError(null);
    setSlots(
      buildFeedingSchedule({
        species: 'dog',
        mealsPerDay: 2,
        firstMealTime: '07:30',
        lastMealTime: '19:30',
        dailyPortion: 240,
        portionUnit: 'g',
        includeWaterRefresh: true,
        includeActivitySlot: true,
      })
    );
  };

  const copySummary = `Daily Feeding Schedule for ${petName || 'My Pet'} (${species === 'dog' ? 'Dog' : 'Cat'}) · RajPetBox\n${slots
    .map((s) => `${s.time} — ${s.label}: ${s.detail}`)
    .join('\n')}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="fs-name">Pet Name</FieldLabel>
          <input
            id="fs-name"
            type="text"
            value={petName}
            onChange={(e) => setPetName(e.target.value)}
            placeholder="e.g. Milo"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="fs-species">Species</FieldLabel>
          <select
            id="fs-species"
            value={species}
            onChange={(e) => setSpecies(e.target.value as 'dog' | 'cat')}
            className={INPUT_CLASS}
          >
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="fs-meals">Meals per Day</FieldLabel>
          <select
            id="fs-meals"
            value={mealsPerDay}
            onChange={(e) => setMealsPerDay(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="2">2 Meals / Day</option>
            <option value="3">3 Meals / Day</option>
            <option value="4">4 Meals / Day</option>
            <option value="5">5 Meals / Day</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="fs-start">First Meal Time</FieldLabel>
          <input
            id="fs-start"
            type="time"
            value={firstMealTime}
            onChange={(e) => setFirstMealTime(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="fs-end">Final Meal Time</FieldLabel>
          <input
            id="fs-end"
            type="time"
            value={lastMealTime}
            onChange={(e) => setLastMealTime(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <FieldLabel htmlFor="fs-portion" hint="Optional">
              Daily Total
            </FieldLabel>
            <input
              id="fs-portion"
              type="number"
              min="0"
              step="0.1"
              value={dailyPortion}
              onChange={(e) => setDailyPortion(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <FieldLabel htmlFor="fs-unit">Unit</FieldLabel>
            <select
              id="fs-unit"
              value={portionUnit}
              onChange={(e) => setPortionUnit(e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="g">grams (g)</option>
              <option value="cups">cups</option>
              <option value="cans">cans</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-5 text-sm text-[#16332B] dark:text-[#ECFDF5]">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={includeWater}
            onChange={(e) => setIncludeWater(e.target.checked)}
            className="h-4 w-4 rounded accent-[#047857]"
          />
          <span>Include midday water refresh</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={includeActivity}
            onChange={(e) => setIncludeActivity(e.target.checked)}
            className="h-4 w-4 rounded accent-[#047857]"
          />
          <span>Include walk / interactive play slot</span>
        </label>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Build Daily Schedule"
        copyText={copySummary}
      />

      <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] overflow-hidden">
        <div className="bg-[#F5FAF8] dark:bg-[#091A16] px-5 py-3 border-b border-[#DCEAE4] dark:border-[#1E4439] flex items-center justify-between">
          <span className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
            Daily Routine for {petName || 'Your Pet'}
          </span>
          <span className="text-xs text-[#64756E] dark:text-[#9AB5AC] tabular-nums">
            {slots.length} scheduled touchpoints
          </span>
        </div>
        <div className="divide-y divide-[#DCEAE4] dark:divide-[#1E4439] bg-white dark:bg-[#0F2721]">
          {slots.map((slot, idx) => (
            <div key={idx} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
              <div className="w-24 shrink-0 font-mono text-sm font-semibold text-[#047857] dark:text-[#2DD4BF] tabular-nums">
                {slot.time}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
                  {slot.label}
                </div>
                <div className="text-xs text-[#64756E] dark:text-[#9AB5AC] mt-0.5">
                  {slot.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. PUPPY GROWTH TRACKER
// ============================================================================
interface PuppyLogEntry {
  id: string;
  ageWeeks: number;
  weight: number;
  date: string;
}

const PUPPY_STORAGE_KEY = 'rajpetbox_puppy_growth_v1';

export function PuppyGrowthTracker() {
  const [puppyName, setPuppyName] = useState('Luna');
  const [breedSize, setBreedSize] = useState<PuppyBreedSize>('medium');
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [ageWeeks, setAgeWeeks] = useState('16');
  const [weight, setWeight] = useState('7.4');
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<PuppyLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(PUPPY_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 'seed-1', ageWeeks: 10, weight: 4.2, date: 'Week 10' },
      { id: 'seed-2', ageWeeks: 13, weight: 5.8, date: 'Week 13' },
      { id: 'seed-3', ageWeeks: 16, weight: 7.4, date: 'Week 16' },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(PUPPY_STORAGE_KEY, JSON.stringify(entries));
    } catch {}
  }, [entries]);

  const sorted = [...entries].sort((a, b) => a.ageWeeks - b.ageWeeks);
  const latest = sorted[sorted.length - 1];
  const activeWeeks = Number(ageWeeks) || (latest ? latest.ageWeeks : 16);
  const activeWeight = Number(weight) || (latest ? latest.weight : 7.4);
  const projection = estimatePuppyAdultWeight(activeWeight, activeWeeks, breedSize);

  const weeklyGain =
    sorted.length >= 2
      ? (sorted[sorted.length - 1].weight - sorted[0].weight) /
        Math.max(1, sorted[sorted.length - 1].ageWeeks - sorted[0].ageWeeks)
      : null;

  const handleAddEntry = () => {
    const w = Number(weight);
    const wks = Number(ageWeeks);
    if (Number.isNaN(wks) || wks < 4 || wks > 104) {
      setError('Please enter puppy age between 4 and 104 weeks.');
      return;
    }
    if (Number.isNaN(w) || w <= 0.2 || w > 120) {
      setError('Please enter a valid positive weight.');
      return;
    }
    setError(null);
    const today = new Date().toISOString().slice(0, 10);
    setEntries((prev) => [
      ...prev,
      { id: `p-${Date.now()}`, ageWeeks: wks, weight: w, date: today },
    ]);
  };

  const handleReset = () => {
    setEntries([]);
    setAgeWeeks('16');
    setWeight('7.4');
    setError(null);
  };

  const copySummary = `Puppy Growth Summary for ${puppyName || 'Puppy'} (RajPetBox)\nSize Class: ${breedSize} · Age: ${activeWeeks} wks · Weight: ${activeWeight} ${unit}\nEstimated Adult Weight Range: ${projection.projectedAdultLow}–${projection.projectedAdultHigh} ${unit} (~${projection.percentAdultEstimate}% of adult size)\nTypical Maturity Window: ${projection.maturityAgeLabel}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <FieldLabel htmlFor="pg-name">Puppy Name</FieldLabel>
          <input
            id="pg-name"
            type="text"
            value={puppyName}
            onChange={(e) => setPuppyName(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="pg-size">Expected Breed Size</FieldLabel>
          <select
            id="pg-size"
            value={breedSize}
            onChange={(e) => setBreedSize(e.target.value as PuppyBreedSize)}
            className={INPUT_CLASS}
          >
            <option value="toy">Toy (&lt; 5 kg adult)</option>
            <option value="small">Small (5–10 kg)</option>
            <option value="medium">Medium (10–25 kg)</option>
            <option value="large">Large (25–45 kg)</option>
            <option value="giant">Giant (&gt; 45 kg)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="pg-weeks" hint="4–104">
            Age (Weeks)
          </FieldLabel>
          <input
            id="pg-weeks"
            type="number"
            min="4"
            max="104"
            value={ageWeeks}
            onChange={(e) => setAgeWeeks(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="pg-weight">Weight</FieldLabel>
          <input
            id="pg-weight"
            type="number"
            min="0.2"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="pg-unit">Unit</FieldLabel>
          <select
            id="pg-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as WeightUnit)}
            className={INPUT_CLASS}
          >
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleAddEntry}
        onReset={handleReset}
        calculateLabel="Log Weigh-In & Project"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Projected Adult Weight"
          value={`${projection.projectedAdultLow}–${projection.projectedAdultHigh} ${unit}`}
          subtext={`Midpoint ~${projection.projectedAdultMid} ${unit} (broad estimate)`}
        />
        <ResultMetricCard
          label="Estimated Growth Progress"
          value={`~${projection.percentAdultEstimate}%`}
          subtext={`Full maturity typically ${projection.maturityAgeLabel}`}
        />
        <ResultMetricCard
          label="Logged Weekly Gain"
          value={weeklyGain !== null ? `${weeklyGain > 0 ? '+' : ''}${weeklyGain.toFixed(2)} ${unit}/wk` : 'Log 2+ entries'}
          subtext="Average across saved weigh-ins"
        />
      </div>

      <WeightTrendChart
        points={sorted.map((e) => ({ label: `Wk ${e.ageWeeks}`, value: e.weight }))}
        unit={unit}
      />

      {sorted.length > 0 && (
        <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5FAF8] dark:bg-[#091A16] text-xs text-[#64756E] dark:text-[#9AB5AC] border-b border-[#DCEAE4] dark:border-[#1E4439]">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Age</th>
                <th className="px-4 py-2.5 font-semibold">Weight</th>
                <th className="px-4 py-2.5 font-semibold">Recorded</th>
                <th className="px-4 py-2.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCEAE4] dark:divide-[#1E4439] bg-white dark:bg-[#0F2721]">
              {sorted.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-2.5 font-medium tabular-nums">Week {item.ageWeeks}</td>
                  <td className="px-4 py-2.5 font-semibold tabular-nums">
                    {item.weight} {unit}
                  </td>
                  <td className="px-4 py-2.5 text-[#64756E] dark:text-[#9AB5AC]">{item.date}</td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setEntries((prev) => prev.filter((x) => x.id !== item.id))}
                      className="inline-flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                      aria-label={`Remove week ${item.ageWeeks} entry`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <EstimateDisclaimerBanner text="Growth Projection Estimate: Mixed-breed and individual puppies grow on unique curves. Large- and giant-breed puppies require steady, controlled growth—consult your veterinarian on puppy nutrition." />
    </div>
  );
}

// ============================================================================
// 11. KITTEN GROWTH TRACKER
// ============================================================================
interface KittenLogEntry {
  id: string;
  ageWeeks: number;
  weightGrams: number;
  date: string;
}

const KITTEN_STORAGE_KEY = 'rajpetbox_kitten_growth_v1';

export function KittenGrowthTracker() {
  const [kittenName, setKittenName] = useState('Cleo');
  const [ageWeeks, setAgeWeeks] = useState('10');
  const [weightVal, setWeightVal] = useState('1050');
  const [unit, setUnit] = useState<'g' | 'oz' | 'lb'>('g');
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<KittenLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(KITTEN_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 'k-1', ageWeeks: 6, weightGrams: 640, date: 'Week 6' },
      { id: 'k-2', ageWeeks: 8, weightGrams: 850, date: 'Week 8' },
      { id: 'k-3', ageWeeks: 10, weightGrams: 1050, date: 'Week 10' },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(KITTEN_STORAGE_KEY, JSON.stringify(entries));
    } catch {}
  }, [entries]);

  const sorted = [...entries].sort((a, b) => a.ageWeeks - b.ageWeeks);
  const evaluation = evaluateKittenGrowth(
    Number(weightVal) || 1050,
    unit,
    Number(ageWeeks) || 10
  );

  const avgWeeklyGain =
    sorted.length >= 2
      ? Math.round(
          (sorted[sorted.length - 1].weightGrams - sorted[0].weightGrams) /
            Math.max(1, sorted[sorted.length - 1].ageWeeks - sorted[0].ageWeeks)
        )
      : null;

  const handleLog = () => {
    const wks = Number(ageWeeks);
    const val = Number(weightVal);
    if (Number.isNaN(wks) || wks < 1 || wks > 52) {
      setError('Please enter kitten age between 1 and 52 weeks.');
      return;
    }
    if (Number.isNaN(val) || val <= 0) {
      setError('Please enter a valid positive weight.');
      return;
    }
    const evalNow = evaluateKittenGrowth(val, unit, wks);
    if (evalNow.weightGrams < 40 || evalNow.weightGrams > 10000) {
      setError('Entered kitten weight appears outside realistic bounds (40 g – 10,000 g).');
      return;
    }
    setError(null);
    const today = new Date().toISOString().slice(0, 10);
    setEntries((prev) => [
      ...prev,
      { id: `k-${Date.now()}`, ageWeeks: wks, weightGrams: evalNow.weightGrams, date: today },
    ]);
  };

  const handleReset = () => {
    setEntries([]);
    setAgeWeeks('10');
    setWeightVal('1050');
    setUnit('g');
    setError(null);
  };

  const copySummary = `Kitten Growth Log for ${kittenName || 'Kitten'} (RajPetBox)\nAge: ${ageWeeks} weeks · Weight: ${evaluation.weightGrams} g\nReference Band: ${evaluation.expectedMinGrams}–${evaluation.expectedMaxGrams} g (${evaluation.statusLabel})`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="kg-name">Kitten Name</FieldLabel>
          <input
            id="kg-name"
            type="text"
            value={kittenName}
            onChange={(e) => setKittenName(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="kg-weeks" hint="1–52">
            Age (Weeks)
          </FieldLabel>
          <input
            id="kg-weeks"
            type="number"
            min="1"
            max="52"
            value={ageWeeks}
            onChange={(e) => setAgeWeeks(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="kg-weight">Current Weight</FieldLabel>
          <input
            id="kg-weight"
            type="number"
            min="1"
            step="any"
            value={weightVal}
            onChange={(e) => setWeightVal(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="kg-unit">Unit</FieldLabel>
          <select
            id="kg-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as 'g' | 'oz' | 'lb')}
            className={INPUT_CLASS}
          >
            <option value="g">Grams (g)</option>
            <option value="oz">Ounces (oz)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleLog}
        onReset={handleReset}
        calculateLabel="Evaluate & Log Weigh-In"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Current Weight (Grams)"
          value={`${evaluation.weightGrams} g`}
          subtext={evaluation.statusLabel}
        />
        <ResultMetricCard
          label="General Milestone Band"
          value={`${evaluation.expectedMinGrams}–${evaluation.expectedMaxGrams} g`}
          subtext={`Educational reference at ${ageWeeks} weeks`}
        />
        <ResultMetricCard
          label="Avg. Weekly Gain"
          value={avgWeeklyGain !== null ? `${avgWeeklyGain > 0 ? '+' : ''}${avgWeeklyGain} g/wk` : 'Log 2+ entries'}
          subtext="Typical early gain: ~70–110 g/wk"
        />
      </div>

      <p className="rounded-xl bg-[#F5FAF8] dark:bg-[#091A16] border border-[#DCEAE4] dark:border-[#1E4439] px-4 py-3 text-sm text-[#16332B] dark:text-[#ECFDF5]">
        {evaluation.guidanceNote}
      </p>

      <WeightTrendChart
        points={sorted.map((e) => ({ label: `Wk ${e.ageWeeks}`, value: e.weightGrams }))}
        unit="g"
      />

      {sorted.length > 0 && (
        <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5FAF8] dark:bg-[#091A16] text-xs text-[#64756E] dark:text-[#9AB5AC] border-b border-[#DCEAE4] dark:border-[#1E4439]">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Age</th>
                <th className="px-4 py-2.5 font-semibold">Weight</th>
                <th className="px-4 py-2.5 font-semibold">Recorded</th>
                <th className="px-4 py-2.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCEAE4] dark:divide-[#1E4439] bg-white dark:bg-[#0F2721]">
              {sorted.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-2.5 font-medium tabular-nums">Week {item.ageWeeks}</td>
                  <td className="px-4 py-2.5 font-semibold tabular-nums">{item.weightGrams} g</td>
                  <td className="px-4 py-2.5 text-[#64756E] dark:text-[#9AB5AC]">{item.date}</td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setEntries((prev) => prev.filter((x) => x.id !== item.id))}
                      className="inline-flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <EstimateDisclaimerBanner text="Kitten Safety Notice: Stalled weight gain, weight loss, or poor appetite in young kittens can escalate quickly. Contact a veterinarian promptly if your kitten is not steadily gaining weight." />
    </div>
  );
}

// ============================================================================
// 12. PET WEIGHT TRACKER
// ============================================================================
interface PetWeightEntry {
  id: string;
  date: string;
  weight: number;
  note: string;
}

const WEIGHT_STORAGE_KEY = 'rajpetbox_weight_log_v1';

export function PetWeightTracker() {
  const [petName, setPetName] = useState('Buddy');
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [targetWeight, setTargetWeight] = useState('14.0');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [weightInput, setWeightInput] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<PetWeightEntry[]>(() => {
    try {
      const raw = localStorage.getItem(WEIGHT_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 'w1', date: '2026-10-01', weight: 15.2, note: 'Initial vet check' },
      { id: 'w2', date: '2026-10-22', weight: 14.9, note: 'Measured kibble routine' },
      { id: 'w3', date: '2026-11-15', weight: 14.5, note: 'Morning weigh-in' },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(WEIGHT_STORAGE_KEY, JSON.stringify(entries));
    } catch {}
  }, [entries]);

  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const first = sorted[0];
  const latest = sorted[sorted.length - 1];
  const totalChange = first && latest ? Math.round((latest.weight - first.weight) * 100) / 100 : 0;
  const pctChange =
    first && latest && first.weight > 0
      ? Math.round(((latest.weight - first.weight) / first.weight) * 1000) / 10
      : 0;
  const parsedTarget = targetWeight.trim() ? Number(targetWeight) : null;
  const distToTarget =
    latest && parsedTarget && !Number.isNaN(parsedTarget)
      ? Math.round((latest.weight - parsedTarget) * 100) / 100
      : null;

  const handleAdd = () => {
    const w = Number(weightInput);
    if (!date) {
      setError('Please select a date for this weigh-in.');
      return;
    }
    if (Number.isNaN(w) || w <= 0 || w > 250) {
      setError('Please enter a valid positive weight.');
      return;
    }
    setError(null);
    setEntries((prev) => [
      ...prev,
      { id: `wt-${Date.now()}`, date, weight: w, note: note.trim() || 'Routine weigh-in' },
    ]);
    setWeightInput('');
    setNote('');
  };

  const handleReset = () => {
    setEntries([]);
    setWeightInput('');
    setNote('');
    setError(null);
  };

  const copySummary = `Pet Weight Log for ${petName || 'My Pet'} (RajPetBox)\nUnit: ${unit}${
    parsedTarget ? ` · Vet Target: ${parsedTarget} ${unit}` : ''
  }\n${sorted.map((e) => `${e.date}: ${e.weight} ${unit} (${e.note})`).join('\n')}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="pw-name">Pet Name</FieldLabel>
          <input
            id="pw-name"
            type="text"
            value={petName}
            onChange={(e) => setPetName(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="pw-unit">Unit</FieldLabel>
          <select
            id="pw-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as WeightUnit)}
            className={INPUT_CLASS}
          >
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="pw-target" hint="Optional">
            Vet Target Weight ({unit})
          </FieldLabel>
          <input
            id="pw-target"
            type="number"
            min="0"
            step="0.1"
            value={targetWeight}
            onChange={(e) => setTargetWeight(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#F5FAF8] dark:bg-[#091A16] p-4 space-y-4">
        <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
          Add New Weigh-In Entry
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={INPUT_CLASS}
            aria-label="Weigh-in date"
          />
          <input
            type="number"
            step="0.1"
            min="0.1"
            placeholder={`Weight (${unit})`}
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            className={INPUT_CLASS}
            aria-label="Weight value"
          />
          <input
            type="text"
            placeholder="Note (e.g. Vet visit)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className={INPUT_CLASS}
            aria-label="Weigh-in note"
          />
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#047857] hover:bg-[#065F46] px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Entry</span>
          </button>
        </div>
        <ValidationAlert message={error} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard
          accent
          label="Latest Weight"
          value={latest ? `${latest.weight} ${unit}` : '—'}
          subtext={latest ? `Recorded ${latest.date}` : 'No entries logged'}
        />
        <ResultMetricCard
          label="Total Change"
          value={sorted.length >= 2 ? `${totalChange > 0 ? '+' : ''}${totalChange} ${unit}` : '—'}
          subtext={sorted.length >= 2 ? `${pctChange > 0 ? '+' : ''}${pctChange}% since start` : 'Add 2+ entries'}
        />
        <ResultMetricCard
          label="Distance to Target"
          value={distToTarget !== null ? `${distToTarget > 0 ? '+' : ''}${distToTarget} ${unit}` : '—'}
          subtext={parsedTarget ? `Target: ${parsedTarget} ${unit}` : 'No target entered'}
        />
      </div>

      <WeightTrendChart
        points={sorted.map((e) => ({ label: e.date.slice(5), value: e.weight }))}
        unit={unit}
        targetValue={parsedTarget}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <CopyResultButton text={copySummary} label="Copy Vet Weight Log" />
        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-semibold text-[#64756E] dark:text-[#9AB5AC] hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
        >
          Clear All Saved Entries
        </button>
      </div>

      {sorted.length > 0 && (
        <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5FAF8] dark:bg-[#091A16] text-xs text-[#64756E] dark:text-[#9AB5AC] border-b border-[#DCEAE4] dark:border-[#1E4439]">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Date</th>
                <th className="px-4 py-2.5 font-semibold">Weight</th>
                <th className="px-4 py-2.5 font-semibold">Note</th>
                <th className="px-4 py-2.5 text-right font-semibold">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCEAE4] dark:divide-[#1E4439] bg-white dark:bg-[#0F2721]">
              {[...sorted].reverse().map((entry) => (
                <tr key={entry.id}>
                  <td className="px-4 py-2.5 tabular-nums">{entry.date}</td>
                  <td className="px-4 py-2.5 font-semibold tabular-nums">
                    {entry.weight} {unit}
                  </td>
                  <td className="px-4 py-2.5 text-[#64756E] dark:text-[#9AB5AC]">{entry.note}</td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setEntries((prev) => prev.filter((x) => x.id !== entry.id))}
                      className="text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <EstimateDisclaimerBanner text="Local Privacy & Care Note: Weight entries stay only in your browser. Unexplained weight gain or loss should be reviewed promptly with your veterinarian." />
    </div>
  );
}
