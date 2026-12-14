import React, { useState } from 'react';
import {
  calculateDogAge,
  calculateCatAge,
  calculatePetBcs,
  calculatePetCalories,
  calculateWaterIntake,
  DOG_CALORIE_PROFILES,
  CAT_CALORIE_PROFILES,
  DogSize,
  WeightUnit,
} from '../../utils/petCalculations';
import {
  EstimateDisclaimerBanner,
  FieldLabel,
  INPUT_CLASS,
  ResultMetricCard,
  ToolActionButtons,
  ValidationAlert,
} from './ToolUi';

// ============================================================================
// 1. DOG AGE CALCULATOR
// ============================================================================
export function DogAgeCalculator() {
  const [years, setYears] = useState('4');
  const [months, setMonths] = useState('0');
  const [size, setSize] = useState<DogSize>('medium');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() => calculateDogAge(4, 0, 'medium'));

  const handleCalculate = () => {
    const y = Number(years);
    const m = Number(months);
    if (Number.isNaN(y) || Number.isNaN(m) || y < 0 || y > 30 || m < 0 || m > 11) {
      setError('Please enter a valid age between 0 and 30 years and 0 to 11 months.');
      return;
    }
    if (y === 0 && m === 0) {
      setError('Please enter at least 1 month of age to calculate a human-year estimate.');
      return;
    }
    setError(null);
    setResult(calculateDogAge(y, m, size));
  };

  const handleReset = () => {
    setYears('4');
    setMonths('0');
    setSize('medium');
    setError(null);
    setResult(calculateDogAge(4, 0, 'medium'));
  };

  const copySummary = `Dog Age Estimate (RajPetBox)\nDog Age: ${years} yr ${months} mo (${result.sizeLabel})\nEstimated Human Equivalent: ~${result.humanYearsEstimate} years\nLife Stage: ${result.lifeStage}${
    result.epigeneticHumanYears
      ? `\nEpigenetic Logarithmic Reference: ~${result.epigeneticHumanYears} years`
      : ''
  }`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="dog-age-years" hint="0–30">
            Age (Years)
          </FieldLabel>
          <input
            id="dog-age-years"
            type="number"
            min="0"
            max="30"
            step="1"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="dog-age-months" hint="0–11">
            Additional Months
          </FieldLabel>
          <input
            id="dog-age-months"
            type="number"
            min="0"
            max="11"
            step="1"
            value={months}
            onChange={(e) => setMonths(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="dog-size">Adult Breed Size</FieldLabel>
          <select
            id="dog-size"
            value={size}
            onChange={(e) => setSize(e.target.value as DogSize)}
            className={INPUT_CLASS}
          >
            <option value="small">Small (&lt; 9 kg / 20 lb)</option>
            <option value="medium">Medium (9–23 kg / 20–50 lb)</option>
            <option value="large">Large (23–41 kg / 50–90 lb)</option>
            <option value="giant">Giant (&gt; 41 kg / 90 lb)</option>
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Dog Age"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Estimated Human Age"
          value={`${result.humanYearsEstimate} yrs`}
          subtext={`Size-adjusted (${result.sizeLabel.split(' ')[0]})`}
        />
        <ResultMetricCard
          label="Canine Life Stage"
          value={result.lifeStage}
          subtext={`Typical senior onset: ~${result.seniorThresholdYears} yrs`}
        />
        <ResultMetricCard
          label="Epigenetic Reference"
          value={result.epigeneticHumanYears ? `${result.epigeneticHumanYears} yrs` : 'Age 1+ yr'}
          subtext="16 × ln(age) + 31 (UCSD study)"
        />
      </div>

      <EstimateDisclaimerBanner />
    </div>
  );
}

// ============================================================================
// 2. CAT AGE CALCULATOR
// ============================================================================
export function CatAgeCalculator() {
  const [years, setYears] = useState('5');
  const [months, setMonths] = useState('0');
  const [lifestyle, setLifestyle] = useState<'indoor' | 'outdoor'>('indoor');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() => calculateCatAge(5, 0, 'indoor'));

  const handleCalculate = () => {
    const y = Number(years);
    const m = Number(months);
    if (Number.isNaN(y) || Number.isNaN(m) || y < 0 || y > 32 || m < 0 || m > 11) {
      setError('Please enter a valid age between 0 and 32 years and 0 to 11 months.');
      return;
    }
    if (y === 0 && m === 0) {
      setError('Please enter at least 1 month of age.');
      return;
    }
    setError(null);
    setResult(calculateCatAge(y, m, lifestyle));
  };

  const handleReset = () => {
    setYears('5');
    setMonths('0');
    setLifestyle('indoor');
    setError(null);
    setResult(calculateCatAge(5, 0, 'indoor'));
  };

  const copySummary = `Cat Age Estimate (RajPetBox)\nCat Age: ${years} yr ${months} mo (${lifestyle})\nEstimated Human Equivalent: ~${result.humanYearsEstimate} years\nAAHA Life Stage: ${result.lifeStage}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="cat-age-years" hint="0–32">
            Age (Years)
          </FieldLabel>
          <input
            id="cat-age-years"
            type="number"
            min="0"
            max="32"
            step="1"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="cat-age-months" hint="0–11">
            Additional Months
          </FieldLabel>
          <input
            id="cat-age-months"
            type="number"
            min="0"
            max="11"
            step="1"
            value={months}
            onChange={(e) => setMonths(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="cat-lifestyle">Primary Lifestyle</FieldLabel>
          <select
            id="cat-lifestyle"
            value={lifestyle}
            onChange={(e) => setLifestyle(e.target.value as 'indoor' | 'outdoor')}
            className={INPUT_CLASS}
          >
            <option value="indoor">Strictly Indoor</option>
            <option value="outdoor">Indoor / Outdoor Access</option>
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Cat Age"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Estimated Human Age"
          value={`${result.humanYearsEstimate} yrs`}
          subtext="AAHA / AAFP feline life-stage curve"
        />
        <ResultMetricCard
          label="Feline Life Stage"
          value={result.lifeStage}
          subtext={result.lifestyleNote}
        />
      </div>

      <EstimateDisclaimerBanner />
    </div>
  );
}

// ============================================================================
// 3. PET BMI / BODY CONDITION ESTIMATOR
// ============================================================================
export function PetBcsEstimator() {
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [currentWeight, setCurrentWeight] = useState('16');
  const [targetWeight, setTargetWeight] = useState('15');
  const [ribScore, setRibScore] = useState(5);
  const [waistScore, setWaistScore] = useState(5);
  const [tuckScore, setTuckScore] = useState(5);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() => calculatePetBcs(5, 5, 5, 16, 15));

  const handleCalculate = () => {
    const cw = Number(currentWeight);
    const tw = targetWeight.trim() ? Number(targetWeight) : undefined;
    if (Number.isNaN(cw) || cw <= 0 || cw > 250) {
      setError('Please enter a valid positive current weight.');
      return;
    }
    if (tw !== undefined && (Number.isNaN(tw) || tw <= 0 || tw > 250)) {
      setError('Optional target reference weight must be a positive number.');
      return;
    }
    setError(null);
    setResult(calculatePetBcs(ribScore, waistScore, tuckScore, cw, tw));
  };

  const handleReset = () => {
    setSpecies('dog');
    setUnit('kg');
    setCurrentWeight('16');
    setTargetWeight('15');
    setRibScore(5);
    setWaistScore(5);
    setTuckScore(5);
    setError(null);
    setResult(calculatePetBcs(5, 5, 5, 16, 15));
  };

  const copySummary = `Pet Body Condition Estimate (RajPetBox)\nSpecies: ${species === 'dog' ? 'Dog' : 'Cat'}\nCurrent Weight: ${currentWeight} ${unit}\nEstimated WSAVA BCS: ${result.bcsScore} / 9 (${result.category})\nEstimated Body Fat Band: ${result.bodyFatEstimate}${
    result.weightVariancePct !== null
      ? `\nDifference vs. Target Weight: ${result.weightDifference! > 0 ? '+' : ''}${result.weightDifference} ${unit} (${result.weightVariancePct > 0 ? '+' : ''}${result.weightVariancePct}%)`
      : ''
  }`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="bcs-species">Pet Species</FieldLabel>
          <select
            id="bcs-species"
            value={species}
            onChange={(e) => setSpecies(e.target.value as 'dog' | 'cat')}
            className={INPUT_CLASS}
          >
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="bcs-unit">Weight Unit</FieldLabel>
          <select
            id="bcs-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as WeightUnit)}
            className={INPUT_CLASS}
          >
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="bcs-weight">Current Weight ({unit})</FieldLabel>
          <input
            id="bcs-weight"
            type="number"
            min="0.5"
            step="0.1"
            value={currentWeight}
            onChange={(e) => setCurrentWeight(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="bcs-target" hint="Optional">
            Vet Target ({unit})
          </FieldLabel>
          <input
            id="bcs-target"
            type="number"
            min="0.5"
            step="0.1"
            value={targetWeight}
            onChange={(e) => setTargetWeight(e.target.value)}
            placeholder="e.g. 15"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="bcs-ribs">1. Gentle Rib Palpation</FieldLabel>
          <select
            id="bcs-ribs"
            value={ribScore}
            onChange={(e) => setRibScore(Number(e.target.value))}
            className={INPUT_CLASS}
          >
            <option value={2}>Ribs sharply visible, no fat cover (2)</option>
            <option value={3}>Ribs easily felt, minimal fat cover (3)</option>
            <option value={5}>Ribs easily felt with light fat cover (5 · Ideal)</option>
            <option value={6}>Ribs palpable with slight excess fat (6)</option>
            <option value={7}>Ribs hard to feel under heavy fat (7)</option>
            <option value={9}>Ribs not palpable under thick fat (9)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="bcs-waist">2. Waist (Viewed From Above)</FieldLabel>
          <select
            id="bcs-waist"
            value={waistScore}
            onChange={(e) => setWaistScore(Number(e.target.value))}
            className={INPUT_CLASS}
          >
            <option value={2}>Severe hourglass / prominent pelvic bones (2)</option>
            <option value={3}>Obvious narrow waist (3)</option>
            <option value={5}>Well-proportioned visible waist (5 · Ideal)</option>
            <option value={6}>Waist discernible but not prominent (6)</option>
            <option value={7}>Waist absent or barely visible (7)</option>
            <option value={9}>Broad back, visibly rounded waist (9)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="bcs-tuck">3. Abdominal Tuck (Side View)</FieldLabel>
          <select
            id="bcs-tuck"
            value={tuckScore}
            onChange={(e) => setTuckScore(Number(e.target.value))}
            className={INPUT_CLASS}
          >
            <option value={2}>Severe upward abdominal tuck (2)</option>
            <option value={3}>Pronounced abdominal tuck (3)</option>
            <option value={5}>Smooth upward tuck behind ribs (5 · Ideal)</option>
            <option value={6}>Slight abdominal tuck present (6)</option>
            <option value={7}>Flat or slightly rounded belly (7)</option>
            <option value={9}>Marked abdominal distension / fat pad (9)</option>
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Estimate Body Condition"
        copyText={copySummary}
      />

      {/* 1–9 Scale Indicator */}
      <div className="space-y-4 pt-2">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultMetricCard
            accent
            label="Estimated WSAVA BCS"
            value={`${result.bcsScore} / 9`}
            subtext={result.category}
          />
          <ResultMetricCard
            label="Estimated Body Fat Band"
            value={result.bodyFatEstimate.split(' ')[0] + ' ' + result.bodyFatEstimate.split(' ')[1]}
            subtext="Ideal range is BCS 4–5 (~15–25%)"
          />
          <ResultMetricCard
            label="Vs. Reference Weight"
            value={
              result.weightVariancePct !== null
                ? `${result.weightVariancePct > 0 ? '+' : ''}${result.weightVariancePct}%`
                : 'Not entered'
            }
            subtext={
              result.weightDifference !== null
                ? `${result.weightDifference > 0 ? '+' : ''}${result.weightDifference} ${unit} from target`
                : 'Enter vet target weight above'
            }
          />
        </div>

        <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#F5FAF8] dark:bg-[#091A16] p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[#64756E] dark:text-[#9AB5AC] mb-2">
            <span>1 · Underweight</span>
            <span className="text-[#047857] dark:text-[#2DD4BF] font-semibold">4–5 · Ideal</span>
            <span>9 · Heavy Excess</span>
          </div>
          <div className="grid grid-cols-9 gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <div
                key={n}
                className={`h-8 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums transition-colors ${
                  n === result.bcsScore
                    ? 'bg-[#047857] text-white ring-2 ring-[#2DD4BF] ring-offset-1 dark:ring-offset-[#091A16]'
                    : n === 4 || n === 5
                      ? 'bg-[#A7F3D0]/60 dark:bg-[#064E3B] text-[#064E3B] dark:text-[#A7F3D0]'
                      : 'bg-white dark:bg-[#0F2721] text-[#64756E] dark:text-[#9AB5AC] border border-[#DCEAE4] dark:border-[#1E4439]'
                }`}
              >
                {n}
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#16332B] dark:text-[#ECFDF5] leading-relaxed">
            {result.summaryNote}
          </p>
        </div>
      </div>

      <EstimateDisclaimerBanner text="Non-Diagnostic Estimate: Visual and rib-palpation checks cannot diagnose obesity, fluid retention, or endocrine conditions. Always have a licensed veterinarian verify your pet's Body Condition Score before changing diet portions." />
    </div>
  );
}

// ============================================================================
// 4. DOG DAILY CALORIE CALCULATOR
// ============================================================================
export function DogCalorieCalculator() {
  const [weight, setWeight] = useState('15');
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [profileId, setProfileId] = useState<string>(DOG_CALORIE_PROFILES[0].id);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() =>
    calculatePetCalories(15, 'kg', DOG_CALORIE_PROFILES[0].factor, DOG_CALORIE_PROFILES[0].label)
  );

  const handleCalculate = () => {
    const w = Number(weight);
    if (Number.isNaN(w) || w <= 0.3 || w > 250) {
      setError('Please enter a valid dog weight between 0.4 and 250.');
      return;
    }
    const profile =
      DOG_CALORIE_PROFILES.find((p) => p.id === profileId) || DOG_CALORIE_PROFILES[0];
    setError(null);
    setResult(calculatePetCalories(w, unit, profile.factor, profile.label));
  };

  const handleReset = () => {
    setWeight('15');
    setUnit('kg');
    setProfileId(DOG_CALORIE_PROFILES[0].id);
    setError(null);
    setResult(
      calculatePetCalories(15, 'kg', DOG_CALORIE_PROFILES[0].factor, DOG_CALORIE_PROFILES[0].label)
    );
  };

  const copySummary = `Dog Daily Calorie Estimate (RajPetBox)\nWeight: ${weight} ${unit} (${result.weightKg} kg)\nProfile: ${result.profileLabel} (×${result.factor})\nResting Energy Requirement (RER): ${result.rer} kcal/day\nEstimated Daily Calories (DER): ${result.der} kcal/day (Range: ${result.rangeMin}–${result.rangeMax} kcal/day)\nMax Suggested Treats (≤10%): ${result.maxTreatKcal} kcal/day`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="dog-cal-weight">Dog Weight</FieldLabel>
          <input
            id="dog-cal-weight"
            type="number"
            min="0.5"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="dog-cal-unit">Weight Unit</FieldLabel>
          <select
            id="dog-cal-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as WeightUnit)}
            className={INPUT_CLASS}
          >
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="dog-cal-profile">Life Stage &amp; Activity</FieldLabel>
          <select
            id="dog-cal-profile"
            value={profileId}
            onChange={(e) => setProfileId(e.target.value)}
            className={INPUT_CLASS}
          >
            {DOG_CALORIE_PROFILES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} (×{p.factor})
              </option>
            ))}
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Daily Calories"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Estimated Daily Calories (DER)"
          value={`${result.der} kcal`}
          subtext={`Multiplier ×${result.factor} of RER`}
        />
        <ResultMetricCard
          label="Practical Daily Range (±10%)"
          value={`${result.rangeMin}–${result.rangeMax}`}
          subtext="kcal/day starting estimate"
        />
        <ResultMetricCard
          label="Resting Energy (RER)"
          value={`${result.rer} kcal`}
          subtext={`70 × (${result.weightKg} kg)^0.75`}
        />
        <ResultMetricCard
          label="Treat Allowance (≤10%)"
          value={`≤ ${result.maxTreatKcal} kcal`}
          subtext="Included inside total daily DER"
        />
      </div>

      <EstimateDisclaimerBanner text="Calorie Estimate Only: Individual dogs can need up to 20% more or less than standard RER/DER equations. Confirm calorie plans with your veterinarian, especially for puppies, seniors, or weight management." />
    </div>
  );
}

// ============================================================================
// 5. CAT DAILY CALORIE CALCULATOR
// ============================================================================
export function CatCalorieCalculator() {
  const [weight, setWeight] = useState('4.5');
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [profileId, setProfileId] = useState<string>(CAT_CALORIE_PROFILES[0].id);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() =>
    calculatePetCalories(4.5, 'kg', CAT_CALORIE_PROFILES[0].factor, CAT_CALORIE_PROFILES[0].label)
  );

  const handleCalculate = () => {
    const w = Number(weight);
    if (Number.isNaN(w) || w <= 0.2 || w > 40) {
      setError('Please enter a valid cat weight between 0.3 and 40.');
      return;
    }
    const profile =
      CAT_CALORIE_PROFILES.find((p) => p.id === profileId) || CAT_CALORIE_PROFILES[0];
    setError(null);
    setResult(calculatePetCalories(w, unit, profile.factor, profile.label));
  };

  const handleReset = () => {
    setWeight('4.5');
    setUnit('kg');
    setProfileId(CAT_CALORIE_PROFILES[0].id);
    setError(null);
    setResult(
      calculatePetCalories(4.5, 'kg', CAT_CALORIE_PROFILES[0].factor, CAT_CALORIE_PROFILES[0].label)
    );
  };

  const copySummary = `Cat Daily Calorie Estimate (RajPetBox)\nWeight: ${weight} ${unit} (${result.weightKg} kg)\nProfile: ${result.profileLabel} (×${result.factor})\nResting Energy Requirement (RER): ${result.rer} kcal/day\nEstimated Daily Calories (DER): ${result.der} kcal/day (Range: ${result.rangeMin}–${result.rangeMax} kcal/day)\nMax Suggested Treats (≤10%): ${result.maxTreatKcal} kcal/day`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="cat-cal-weight">Cat Weight</FieldLabel>
          <input
            id="cat-cal-weight"
            type="number"
            min="0.3"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="cat-cal-unit">Weight Unit</FieldLabel>
          <select
            id="cat-cal-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as WeightUnit)}
            className={INPUT_CLASS}
          >
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="cat-cal-profile">Feline Life Stage</FieldLabel>
          <select
            id="cat-cal-profile"
            value={profileId}
            onChange={(e) => setProfileId(e.target.value)}
            className={INPUT_CLASS}
          >
            {CAT_CALORIE_PROFILES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} (×{p.factor})
              </option>
            ))}
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Cat Calories"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Estimated Daily Calories (DER)"
          value={`${result.der} kcal`}
          subtext={`Multiplier ×${result.factor} of RER`}
        />
        <ResultMetricCard
          label="Practical Daily Range (±10%)"
          value={`${result.rangeMin}–${result.rangeMax}`}
          subtext="kcal/day starting estimate"
        />
        <ResultMetricCard
          label="Resting Energy (RER)"
          value={`${result.rer} kcal`}
          subtext={`70 × (${result.weightKg} kg)^0.75`}
        />
        <ResultMetricCard
          label="Treat Allowance (≤10%)"
          value={`≤ ${result.maxTreatKcal} kcal`}
          subtext="Keep treats below 10% of daily kcal"
        />
      </div>

      <EstimateDisclaimerBanner text="Feline Safety Notice: Calorie values are starting estimates only. Never place an overweight cat on a sudden strict diet or fast—rapid calorie cuts can cause feline hepatic lipidosis. Always plan feline weight loss with a veterinarian." />
    </div>
  );
}

// ============================================================================
// 6. PET WATER INTAKE ESTIMATOR
// ============================================================================
export function PetWaterIntakeEstimator() {
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [weight, setWeight] = useState('12');
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [diet, setDiet] = useState<'dry' | 'mixed' | 'wet'>('dry');
  const [climate, setClimate] = useState<'normal' | 'warm_active'>('normal');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() =>
    calculateWaterIntake(12, 'kg', 'dog', 'dry', 'normal')
  );

  const handleCalculate = () => {
    const w = Number(weight);
    if (Number.isNaN(w) || w <= 0.2 || w > 250) {
      setError('Please enter a valid positive weight between 0.3 and 250.');
      return;
    }
    setError(null);
    setResult(calculateWaterIntake(w, unit, species, diet, climate));
  };

  const handleReset = () => {
    setSpecies('dog');
    setWeight('12');
    setUnit('kg');
    setDiet('dry');
    setClimate('normal');
    setError(null);
    setResult(calculateWaterIntake(12, 'kg', 'dog', 'dry', 'normal'));
  };

  const copySummary = `Pet Daily Water Intake Estimate (RajPetBox)\nPet: ${species === 'dog' ? 'Dog' : 'Cat'} (${weight} ${unit}), Diet: ${diet}, Climate: ${climate === 'normal' ? 'Mild/Normal' : 'Warm/Active'}\nEstimated Total Daily Water: ${result.totalMinMl}–${result.totalMaxMl} mL (${result.totalMinOz}–${result.totalMaxOz} fl oz / ~${result.totalCups} cups)\nEstimated Drinking Bowl Volume: ~${result.bowlMinMl}–${result.bowlMaxMl} mL/day`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <FieldLabel htmlFor="water-species">Species</FieldLabel>
          <select
            id="water-species"
            value={species}
            onChange={(e) => setSpecies(e.target.value as 'dog' | 'cat')}
            className={INPUT_CLASS}
          >
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="water-weight">Weight</FieldLabel>
          <input
            id="water-weight"
            type="number"
            min="0.3"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="water-unit">Unit</FieldLabel>
          <select
            id="water-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as WeightUnit)}
            className={INPUT_CLASS}
          >
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="water-diet">Diet Type</FieldLabel>
          <select
            id="water-diet"
            value={diet}
            onChange={(e) => setDiet(e.target.value as 'dry' | 'mixed' | 'wet')}
            className={INPUT_CLASS}
          >
            <option value="dry">Dry Kibble</option>
            <option value="mixed">Mixed Wet &amp; Dry</option>
            <option value="wet">Canned / Wet Food</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="water-climate">Climate / Activity</FieldLabel>
          <select
            id="water-climate"
            value={climate}
            onChange={(e) => setClimate(e.target.value as 'normal' | 'warm_active')}
            className={INPUT_CLASS}
          >
            <option value="normal">Mild / Normal</option>
            <option value="warm_active">Warm Weather / Active</option>
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Estimate Water Intake"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Total Daily Water Estimate"
          value={`${result.totalMinMl}–${result.totalMaxMl} mL`}
          subtext={`${result.totalMinOz}–${result.totalMaxOz} fl oz (~${result.totalCups} US cups)`}
        />
        <ResultMetricCard
          label="Est. Drinking Bowl Share"
          value={`${result.bowlMinMl}–${result.bowlMaxMl} mL`}
          subtext="After accounting for meal moisture"
        />
        <ResultMetricCard
          label="Fresh Bowl Refill Tip"
          value="2× Daily"
          subtext="Provide unlimited clean water at all times"
        />
      </div>

      <p className="rounded-xl bg-[#F5FAF8] dark:bg-[#091A16] border border-[#DCEAE4] dark:border-[#1E4439] px-4 py-3 text-sm text-[#16332B] dark:text-[#ECFDF5]">
        {result.dietMoistureNote}
      </p>

      <EstimateDisclaimerBanner text="Hydration Estimate Only: Always allow free access to clean water. Sudden excessive drinking, increased urination, or refusal to drink are important clinical signs—consult a veterinarian promptly." />
    </div>
  );
}
