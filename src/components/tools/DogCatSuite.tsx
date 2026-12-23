import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckSquare, Square, RotateCcw } from 'lucide-react';
import {
  buildDogWalkingPlan,
  calculateCatAge,
  calculateCatFoodQuantity,
  calculateDogAge,
  calculateDogFoodQuantity,
  calculateDogPregnancy,
  CURRENCIES,
  CurrencyCode,
  DogSize,
  formatCurrency,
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

// Shared reusable weight tracker for Dog Weight Tracker & Cat Weight Tracker
function SimplePetWeightLog({ storageKey, defaultName, defaultStart, defaultTarget, defaultUnit }: {
  storageKey: string;
  defaultName: string;
  defaultStart: number;
  defaultTarget: number;
  defaultUnit: WeightUnit;
}) {
  const [name, setName] = useState(defaultName);
  const [unit, setUnit] = useState<WeightUnit>(defaultUnit);
  const [target, setTarget] = useState(String(defaultTarget));
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [weight, setWeight] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<Array<{ id: string; date: string; weight: number; note: string }>>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 's1', date: '2026-10-15', weight: defaultStart, note: 'Starting check' },
      { id: 's2', date: '2026-11-18', weight: Number((defaultStart * 0.98).toFixed(2)), note: 'Follow-up weigh-in' },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries));
    } catch {}
  }, [entries, storageKey]);

  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const first = sorted[0];
  const latest = sorted[sorted.length - 1];
  const diff = first && latest ? Math.round((latest.weight - first.weight) * 100) / 100 : 0;
  const targetNum = target.trim() ? Number(target) : null;

  const handleAdd = () => {
    const w = Number(weight);
    if (!date || Number.isNaN(w) || w <= 0 || w > 250) return setError('Enter a valid date and positive weight.');
    setError(null);
    setEntries((prev) => [...prev, { id: `wt-${Date.now()}`, date, weight: w, note: note.trim() || 'Routine weigh-in' }]);
    setWeight('');
    setNote('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Pet Name</FieldLabel>
          <input className={INPUT_CLASS} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <FieldLabel>Unit</FieldLabel>
          <select className={INPUT_CLASS} value={unit} onChange={(e) => setUnit(e.target.value as WeightUnit)}>
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
        <div>
          <FieldLabel hint="Optional">Vet Target ({unit})</FieldLabel>
          <input type="number" step="0.1" className={INPUT_CLASS} value={target} onChange={(e) => setTarget(e.target.value)} />
        </div>
      </div>

      <div className="rounded-3xl border border-[#EEDAF0] bg-[#FDF2F8]/60 p-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input type="date" className={INPUT_CLASS} value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="number" step="0.1" placeholder={`Weight (${unit})`} className={INPUT_CLASS} value={weight} onChange={(e) => setWeight(e.target.value)} />
        <input type="text" placeholder="Short note" className={INPUT_CLASS} value={note} onChange={(e) => setNote(e.target.value)} />
        <button type="button" onClick={handleAdd} className="mauve-pill-btn inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold text-white cursor-pointer">
          <Plus className="h-4 w-4" />
          Add Entry
        </button>
      </div>
      <ValidationAlert message={error} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Latest Weight" value={latest ? `${latest.weight} ${unit}` : '—'} subtext={latest?.date || 'Add entry'} />
        <ResultMetricCard label="Total Change" value={sorted.length >= 2 ? `${diff > 0 ? '+' : ''}${diff} ${unit}` : '—'} subtext="Start to latest entry" />
        <ResultMetricCard label="Vs. Vet Target" value={latest && targetNum ? `${(latest.weight - targetNum) > 0 ? '+' : ''}${(latest.weight - targetNum).toFixed(2)} ${unit}` : '—'} subtext={targetNum ? `Target: ${targetNum} ${unit}` : 'Optional target'} />
      </div>

      <WeightTrendChart points={sorted.map((e) => ({ label: e.date.slice(5), value: e.weight }))} unit={unit} targetValue={targetNum} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <CopyResultButton text={`Weight Log for ${name} (RajPetBox)\n${sorted.map((e) => `${e.date}: ${e.weight} ${unit} (${e.note})`).join('\n')}`} label="Copy Weight Log" />
        <button type="button" onClick={() => setEntries([])} className="text-xs font-semibold text-[#6E536D] hover:text-rose-600 cursor-pointer">Clear Saved Entries</button>
      </div>

      <EstimateDisclaimerBanner text="Unexplained weight changes should always be discussed with a licensed veterinarian." />
    </div>
  );
}

// ============================================================================
// 6. DOG AGE CALCULATOR
// ============================================================================
export function DogAgeTool() {
  const [years, setYears] = useState('4');
  const [months, setMonths] = useState('0');
  const [size, setSize] = useState<DogSize>('medium');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState(() => calculateDogAge(4, 0, 'medium'));

  const calc = () => {
    const y = Number(years);
    const m = Number(months);
    if (Number.isNaN(y) || Number.isNaN(m) || y < 0 || y > 30 || m < 0 || m > 11 || (y === 0 && m === 0)) {
      return setError('Enter 0–30 years and 0–11 months (at least 1 month total).');
    }
    setError(null);
    setRes(calculateDogAge(y, m, size));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Age (Years)</FieldLabel><input type="number" min="0" max="30" className={INPUT_CLASS} value={years} onChange={(e) => setYears(e.target.value)} /></div>
        <div><FieldLabel>Additional Months</FieldLabel><input type="number" min="0" max="11" className={INPUT_CLASS} value={months} onChange={(e) => setMonths(e.target.value)} /></div>
        <div>
          <FieldLabel>Breed Size</FieldLabel>
          <select className={INPUT_CLASS} value={size} onChange={(e) => setSize(e.target.value as DogSize)}>
            <option value="small">Small (&lt; 9 kg / 20 lb)</option>
            <option value="medium">Medium (9–23 kg / 20–50 lb)</option>
            <option value="large">Large (23–41 kg / 50–90 lb)</option>
            <option value="giant">Giant (&gt; 41 kg / 90 lb)</option>
          </select>
        </div>
      </div>
      <ValidationAlert message={error} />
      <ToolActionButtons onCalculate={calc} onReset={() => { setYears('4'); setMonths('0'); setSize('medium'); setError(null); setRes(calculateDogAge(4, 0, 'medium')); }} calculateLabel="Calculate Dog Age" copyText={`Dog Age Estimate: ~${res.humanYearsEstimate} human yrs (${res.lifeStage})`} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Estimated Human Age" value={`${res.humanYearsEstimate} yrs`} subtext={res.sizeLabel} />
        <ResultMetricCard label="Life Stage" value={res.lifeStage} subtext={`Senior onset ~${res.seniorThresholdYears} yrs`} />
        <ResultMetricCard label="Epigenetic Reference" value={res.epigeneticHumanYears ? `${res.epigeneticHumanYears} yrs` : 'Age 1+'} subtext="16 × ln(age) + 31" />
      </div>
      <EstimateDisclaimerBanner />
    </div>
  );
}

// ============================================================================
// 7. DOG FOOD CALCULATOR
// ============================================================================
export function DogFoodTool() {
  const [dailyKcal, setDailyKcal] = useState('850');
  const [labelMode, setLabelMode] = useState<'per_cup' | 'per_100g'>('per_cup');
  const [kcalPerCup, setKcalPerCup] = useState('380');
  const [kcalPer100g, setKcalPer100g] = useState('365');
  const [gramsPerCup, setGramsPerCup] = useState('105');
  const [meals, setMeals] = useState('2');
  const [bagKg, setBagKg] = useState('12');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState(() => calculateDogFoodQuantity({ dailyKcal: 850, labelMode: 'per_cup', kcalPerCup: 380, kcalPer100g: 365, gramsPerCup: 105, mealsPerDay: 2, bagWeightKg: 12 }));

  const calc = () => {
    const dk = Number(dailyKcal);
    if (Number.isNaN(dk) || dk < 50 || dk > 8000) return setError('Enter a realistic daily calorie goal (50–8,000 kcal).');
    setError(null);
    setRes(calculateDogFoodQuantity({ dailyKcal: dk, labelMode, kcalPerCup: Number(kcalPerCup) || 380, kcalPer100g: Number(kcalPer100g) || 365, gramsPerCup: Number(gramsPerCup) || 105, mealsPerDay: Number(meals), bagWeightKg: Number(bagKg) || undefined }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Daily Calorie Target (kcal)</FieldLabel><input type="number" className={INPUT_CLASS} value={dailyKcal} onChange={(e) => setDailyKcal(e.target.value)} /></div>
        <div><FieldLabel>Label Format</FieldLabel><select className={INPUT_CLASS} value={labelMode} onChange={(e) => setLabelMode(e.target.value as 'per_cup' | 'per_100g')}><option value="per_cup">kcal per cup</option><option value="per_100g">kcal per 100 g</option></select></div>
        {labelMode === 'per_cup' ? (
          <div><FieldLabel hint="From bag">kcal / Cup</FieldLabel><input type="number" className={INPUT_CLASS} value={kcalPerCup} onChange={(e) => setKcalPerCup(e.target.value)} /></div>
        ) : (
          <div><FieldLabel hint="From bag">kcal / 100 g</FieldLabel><input type="number" className={INPUT_CLASS} value={kcalPer100g} onChange={(e) => setKcalPer100g(e.target.value)} /></div>
        )}
        <div><FieldLabel>Grams / Cup</FieldLabel><input type="number" className={INPUT_CLASS} value={gramsPerCup} onChange={(e) => setGramsPerCup(e.target.value)} /></div>
        <div><FieldLabel>Meals / Day</FieldLabel><select className={INPUT_CLASS} value={meals} onChange={(e) => setMeals(e.target.value)}><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></div>
        <div><FieldLabel hint="Optional">Bag Size (kg)</FieldLabel><input type="number" className={INPUT_CLASS} value={bagKg} onChange={(e) => setBagKg(e.target.value)} /></div>
      </div>
      <ValidationAlert message={error} />
      <ToolActionButtons onCalculate={calc} onReset={() => { setDailyKcal('850'); setLabelMode('per_cup'); setKcalPerCup('380'); setMeals('2'); setBagKg('12'); setError(null); }} calculateLabel="Calculate Portions" copyText={`Dog Food: ${res.dailyCups} cups (${res.dailyGrams} g)/day · ${res.perMealGrams} g/meal`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultMetricCard accent label="Daily Total" value={`${res.dailyCups} cups`} subtext={`${res.dailyGrams} g / day`} />
        <ResultMetricCard label="Per Meal" value={`${res.perMealCups} cups`} subtext={`${res.perMealGrams} g / meal`} />
        <ResultMetricCard label="Monthly Supply" value={`${res.monthlyKg} kg`} subtext="Estimated 30-day need" />
        <ResultMetricCard label="Days per Bag" value={res.daysPerBag ? `~${res.daysPerBag} days` : '—'} subtext={`For ${bagKg} kg bag`} />
      </div>
      <EstimateDisclaimerBanner text="Label-Based Calculation: Portions reflect the food label values you enter—always confirm with your dog’s body condition and veterinarian." />
    </div>
  );
}

// ============================================================================
// 8. DOG WEIGHT TRACKER
// ============================================================================
export function DogWeightTrackerTool({ defaultUnit = 'kg' }: { defaultUnit?: WeightUnit }) {
  return <SimplePetWeightLog storageKey="rajpetbox_weight_log_v1" defaultName="Bruno" defaultStart={16.4} defaultTarget={15.5} defaultUnit={defaultUnit} />;
}

// ============================================================================
// 9. DOG PREGNANCY CALCULATOR
// ============================================================================
export function DogPregnancyTool() {
  const [matingDate, setMatingDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [res, setRes] = useState(() => calculateDogPregnancy(new Date().toISOString().slice(0, 10)));

  const calc = () => setRes(calculateDogPregnancy(matingDate));

  return (
    <div className="space-y-6">
      <div className="max-w-sm">
        <FieldLabel htmlFor="dp-date">Breeding / Mating Date</FieldLabel>
        <input id="dp-date" type="date" className={INPUT_CLASS} value={matingDate} onChange={(e) => setMatingDate(e.target.value)} />
      </div>
      <ToolActionButtons onCalculate={calc} onReset={() => { const t = new Date().toISOString().slice(0, 10); setMatingDate(t); setRes(calculateDogPregnancy(t)); }} calculateLabel="Calculate Timeline" copyText={`Dog Gestation Estimate (Avg 63 days): ${res.averageDue} (Window: ${res.earliestDue} to ${res.latestDue})`} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Average Due Estimate (Day 63)" value={res.averageDue} subtext="Approximate midpoint" />
        <ResultMetricCard label="Earliest Window (Day 58)" value={res.earliestDue} subtext="Start close monitoring" />
        <ResultMetricCard label="Latest Window (Day 68)" value={res.latestDue} subtext="Consult vet if overdue" />
      </div>
      <div className="space-y-2.5">
        {res.milestones.map((m, i) => (
          <div key={i} className="rounded-2xl border border-[#EEDAF0] bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-[#8B2F72]">{m.day} · {m.date}</div>
              <div className="font-semibold text-sm text-[#241525]">{m.title}</div>
              <div className="text-xs text-[#6E536D] mt-0.5">{m.note}</div>
            </div>
          </div>
        ))}
      </div>
      <EstimateDisclaimerBanner text="Gestation Estimate Only: This tool cannot confirm pregnancy or predict litter size. Always arrange prenatal exams and whelping guidance with a licensed veterinarian." />
    </div>
  );
}

// ============================================================================
// 10. DOG WALKING PLANNER
// ============================================================================
export function DogWalkingPlannerTool() {
  const [ageGroup, setAgeGroup] = useState<'puppy' | 'adult' | 'senior'>('adult');
  const [energy, setEnergy] = useState<'low' | 'moderate' | 'high'>('moderate');
  const [weather, setWeather] = useState<'mild' | 'hot' | 'cold'>('mild');
  const [startTime, setStartTime] = useState('07:30');
  const [plan, setPlan] = useState(() => buildDogWalkingPlan('adult', 'moderate', 'mild', '07:30'));

  const calc = () => setPlan(buildDogWalkingPlan(ageGroup, energy, weather, startTime));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Life Stage</FieldLabel><select className={INPUT_CLASS} value={ageGroup} onChange={(e) => setAgeGroup(e.target.value as typeof ageGroup)}><option value="puppy">Puppy</option><option value="adult">Adult</option><option value="senior">Senior</option></select></div>
        <div><FieldLabel>Energy Level</FieldLabel><select className={INPUT_CLASS} value={energy} onChange={(e) => setEnergy(e.target.value as typeof energy)}><option value="low">Low / Calm</option><option value="moderate">Moderate</option><option value="high">High / Active</option></select></div>
        <div><FieldLabel>Weather</FieldLabel><select className={INPUT_CLASS} value={weather} onChange={(e) => setWeather(e.target.value as typeof weather)}><option value="mild">Mild</option><option value="hot">Hot / Sunny</option><option value="cold">Cold / Chilly</option></select></div>
        <div><FieldLabel>First Walk Time</FieldLabel><input type="time" className={INPUT_CLASS} value={startTime} onChange={(e) => setStartTime(e.target.value)} /></div>
      </div>
      <ToolActionButtons onCalculate={calc} onReset={() => { setAgeGroup('adult'); setEnergy('moderate'); setWeather('mild'); setStartTime('07:30'); setPlan(buildDogWalkingPlan('adult', 'moderate', 'mild', '07:30')); }} calculateLabel="Build Walking Plan" copyText={`Daily Dog Walk Plan (${plan.totalMinutes} min)\n${plan.slots.map((s) => `${s.time}: ${s.label} — ${s.detail}`).join('\n')}`} />
      <ResultMetricCard accent label="Suggested Daily Walk Total" value={`${plan.totalMinutes} min/day`} subtext={plan.weatherTip} />
      <div className="space-y-2.5">
        {plan.slots.map((s, i) => (
          <div key={i} className="rounded-2xl border border-[#EEDAF0] bg-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <span className="font-mono text-sm font-bold text-[#8B2F72] w-24 shrink-0 tabular-nums">{s.time}</span>
            <div><div className="text-sm font-bold text-[#241525]">{s.label}</div><div className="text-xs text-[#6E536D]">{s.detail}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 11. CAT AGE CALCULATOR
// ============================================================================
export function CatAgeTool() {
  const [years, setYears] = useState('5');
  const [months, setMonths] = useState('0');
  const [lifestyle, setLifestyle] = useState<'indoor' | 'outdoor'>('indoor');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState(() => calculateCatAge(5, 0, 'indoor'));

  const calc = () => {
    const y = Number(years);
    const m = Number(months);
    if (Number.isNaN(y) || Number.isNaN(m) || y < 0 || y > 32 || m < 0 || m > 11 || (y === 0 && m === 0)) {
      return setError('Enter 0–32 years and 0–11 months (at least 1 month).');
    }
    setError(null);
    setRes(calculateCatAge(y, m, lifestyle));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Age (Years)</FieldLabel><input type="number" min="0" max="32" className={INPUT_CLASS} value={years} onChange={(e) => setYears(e.target.value)} /></div>
        <div><FieldLabel>Additional Months</FieldLabel><input type="number" min="0" max="11" className={INPUT_CLASS} value={months} onChange={(e) => setMonths(e.target.value)} /></div>
        <div><FieldLabel>Lifestyle</FieldLabel><select className={INPUT_CLASS} value={lifestyle} onChange={(e) => setLifestyle(e.target.value as 'indoor' | 'outdoor')}><option value="indoor">Strictly Indoor</option><option value="outdoor">Outdoor Access</option></select></div>
      </div>
      <ValidationAlert message={error} />
      <ToolActionButtons onCalculate={calc} onReset={() => { setYears('5'); setMonths('0'); setLifestyle('indoor'); setError(null); setRes(calculateCatAge(5, 0, 'indoor')); }} calculateLabel="Calculate Cat Age" copyText={`Cat Age Estimate: ~${res.humanYearsEstimate} human yrs (${res.lifeStage})`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ResultMetricCard accent label="Estimated Human Age" value={`${res.humanYearsEstimate} yrs`} subtext="AAHA feline curve" />
        <ResultMetricCard label="Life Stage" value={res.lifeStage} subtext={res.lifestyleNote} />
      </div>
      <EstimateDisclaimerBanner />
    </div>
  );
}

// ============================================================================
// 12. CAT FOOD CALCULATOR
// ============================================================================
export function CatFoodTool() {
  const [kcal, setKcal] = useState('250');
  const [mode, setMode] = useState<'mixed' | 'wet' | 'dry'>('mixed');
  const [wetPct, setWetPct] = useState('50');
  const [kcalPerCan, setKcalPerCan] = useState('85');
  const [kcalPer100g, setKcalPer100g] = useState('400');
  const [meals, setMeals] = useState('2');
  const [res, setRes] = useState(() => calculateCatFoodQuantity({ dailyKcal: 250, mode: 'mixed', wetSharePct: 50, kcalPerCan: 85, kcalPer100gDry: 400, gramsPerCupDry: 100, mealsPerDay: 2 }));

  const calc = () => setRes(calculateCatFoodQuantity({ dailyKcal: Math.max(40, Number(kcal) || 250), mode, wetSharePct: Number(wetPct), kcalPerCan: Math.max(20, Number(kcalPerCan) || 85), kcalPer100gDry: Math.max(100, Number(kcalPer100g) || 400), gramsPerCupDry: 100, mealsPerDay: Number(meals) }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Daily Calories (kcal)</FieldLabel><input type="number" className={INPUT_CLASS} value={kcal} onChange={(e) => setKcal(e.target.value)} /></div>
        <div><FieldLabel>Feeding Style</FieldLabel><select className={INPUT_CLASS} value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}><option value="mixed">Mixed Wet + Dry</option><option value="wet">Wet Only</option><option value="dry">Dry Only</option></select></div>
        <div><FieldLabel>Meals / Day</FieldLabel><select className={INPUT_CLASS} value={meals} onChange={(e) => setMeals(e.target.value)}><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></div>
        {mode === 'mixed' && <div><FieldLabel>Wet Share ({wetPct}%)</FieldLabel><input type="range" min="10" max="90" step="10" value={wetPct} onChange={(e) => setWetPct(e.target.value)} className="w-full accent-[#8B2F72] mt-2" /></div>}
        {mode !== 'dry' && <div><FieldLabel hint="From label">Wet kcal / Can</FieldLabel><input type="number" className={INPUT_CLASS} value={kcalPerCan} onChange={(e) => setKcalPerCan(e.target.value)} /></div>}
        {mode !== 'wet' && <div><FieldLabel hint="From label">Dry kcal / 100 g</FieldLabel><input type="number" className={INPUT_CLASS} value={kcalPer100g} onChange={(e) => setKcalPer100g(e.target.value)} /></div>}
      </div>
      <ToolActionButtons onCalculate={calc} onReset={() => { setKcal('250'); setMode('mixed'); setWetPct('50'); }} calculateLabel="Calculate Cat Portions" copyText={`Cat Food: ${res.wetCansPerDay} wet cans + ${res.dryGramsPerDay} g dry per day`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultMetricCard accent label="Wet Food / Day" value={mode === 'dry' ? '0 cans' : `${res.wetCansPerDay} cans`} subtext={`${res.wetCansPerMeal} / meal`} />
        <ResultMetricCard label="Dry Kibble / Day" value={mode === 'wet' ? '0 g' : `${res.dryGramsPerDay} g`} subtext={`${res.dryGramsPerMeal} g / meal`} />
        <ResultMetricCard label="30-Day Wet Supply" value={`${res.monthlyCans} cans`} subtext="Monthly estimate" />
        <ResultMetricCard label="30-Day Dry Supply" value={`${res.monthlyDryKg} kg`} subtext="Monthly estimate" />
      </div>
      <EstimateDisclaimerBanner text="Feline Safety: Never sharply restrict a cat’s daily food without veterinary guidance." />
    </div>
  );
}

// ============================================================================
// 13. CAT WEIGHT TRACKER
// ============================================================================
export function CatWeightTrackerTool({ defaultUnit = 'kg' }: { defaultUnit?: WeightUnit }) {
  return <SimplePetWeightLog storageKey="rajpetbox_cat_weight_v1" defaultName="Cleo" defaultStart={4.6} defaultTarget={4.3} defaultUnit={defaultUnit} />;
}

// ============================================================================
// 14. CAT LITTER COST CALCULATOR
// ============================================================================
export function CatLitterCostTool({ defaultCurrency = 'USD' }: { defaultCurrency?: CurrencyCode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);
  const [boxes, setBoxes] = useState('2');
  const [fillKg, setFillKg] = useState('3.5');
  const [changesMo, setChangesMo] = useState('1');
  const [weeklyTopUp, setWeeklyTopUp] = useState('0.8');
  const [bagKg, setBagKg] = useState('10');
  const [bagPrice, setBagPrice] = useState('18');
  const [calcTick, setCalcTick] = useState(0);

  const monthlyKg = (Number(fillKg) || 0) * (Number(changesMo) || 0) * (Number(boxes) || 1) + (Number(weeklyTopUp) || 0) * 4.33 * (Number(boxes) || 1);
  const bagsPerMo = (Number(bagKg) || 1) > 0 ? monthlyKg / Number(bagKg) : 0;
  const monthlyCost = bagsPerMo * (Number(bagPrice) || 0);

  return (
    <div className="space-y-6" data-tick={calcTick}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Currency</FieldLabel><select className={INPUT_CLASS} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>{(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].label}</option>)}</select></div>
        <div><FieldLabel>Number of Boxes</FieldLabel><input type="number" min="1" className={INPUT_CLASS} value={boxes} onChange={(e) => setBoxes(e.target.value)} /></div>
        <div><FieldLabel>Fill per Box (kg)</FieldLabel><input type="number" step="0.5" className={INPUT_CLASS} value={fillKg} onChange={(e) => setFillKg(e.target.value)} /></div>
        <div><FieldLabel>Full Changes / Month</FieldLabel><input type="number" min="0" className={INPUT_CLASS} value={changesMo} onChange={(e) => setChangesMo(e.target.value)} /></div>
        <div><FieldLabel>Weekly Top-Up / Box (kg)</FieldLabel><input type="number" step="0.1" className={INPUT_CLASS} value={weeklyTopUp} onChange={(e) => setWeeklyTopUp(e.target.value)} /></div>
        <div className="grid grid-cols-2 gap-2">
          <div><FieldLabel>Bag (kg)</FieldLabel><input type="number" step="0.5" className={INPUT_CLASS} value={bagKg} onChange={(e) => setBagKg(e.target.value)} /></div>
          <div><FieldLabel>Bag Price</FieldLabel><input type="number" step="1" className={INPUT_CLASS} value={bagPrice} onChange={(e) => setBagPrice(e.target.value)} /></div>
        </div>
      </div>
      <ToolActionButtons onCalculate={() => setCalcTick((t) => t + 1)} onReset={() => { setBoxes('2'); setFillKg('3.5'); setChangesMo('1'); setWeeklyTopUp('0.8'); setBagKg('10'); setBagPrice('18'); }} calculateLabel="Calculate Litter Cost" copyText={`Cat Litter Budget: ${formatCurrency(monthlyCost, currency)}/mo · ${formatCurrency(monthlyCost * 12, currency)}/yr`} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Monthly Litter Cost" value={formatCurrency(monthlyCost, currency)} subtext={`~${bagsPerMo.toFixed(1)} bags / month`} />
        <ResultMetricCard label="Annual Litter Cost" value={formatCurrency(monthlyCost * 12, currency)} subtext="12-month estimate" />
        <ResultMetricCard label="Monthly Usage" value={`${monthlyKg.toFixed(1)} kg`} subtext={`Across ${boxes} box(es)`} />
      </div>
    </div>
  );
}

// ============================================================================
// 15. CAT CARE PLANNER
// ============================================================================
const DEFAULT_CAT_TASKS = [
  'Morning measured meal & rinse food bowl',
  'Refresh clean water bowl / fountain level',
  'Scoop litter box(es) cleanly',
  '15 minutes interactive wand-toy play',
  'Evening measured meal & quick coat brush',
  'Evening litter scoop & calm cozy check',
];

export function CatCarePlannerTool() {
  const [catName, setCatName] = useState('Mochi');
  const [checked, setChecked] = useState<number[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [customTasks, setCustomTasks] = useState<string[]>([]);

  const all = [...DEFAULT_CAT_TASKS, ...customTasks];
  const pct = all.length ? Math.round((checked.length / all.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="max-w-xs">
        <FieldLabel>Cat Name</FieldLabel>
        <input className={INPUT_CLASS} value={catName} onChange={(e) => setCatName(e.target.value)} />
      </div>
      <div className="rounded-2xl bg-[#FDF2F8] border border-[#EEDAF0] p-4">
        <div className="flex justify-between text-xs font-bold text-[#581C4D] mb-2">
          <span>Today’s Care for {catName || 'Your Cat'}</span>
          <span className="tabular-nums">{checked.length}/{all.length} ({pct}%)</span>
        </div>
        <div className="h-2.5 rounded-full bg-white overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-[#8B2F72] to-[#A64D91] transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="space-y-2">
        {all.map((task, idx) => {
          const done = checked.includes(idx);
          return (
            <button key={idx} type="button" onClick={() => setChecked((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]))} className="w-full text-left rounded-2xl border border-[#EEDAF0] bg-white px-4 py-3 flex items-center gap-3 cursor-pointer">
              {done ? <CheckSquare className="h-4 w-4 text-[#8B2F72] shrink-0" /> : <Square className="h-4 w-4 text-[#A64D91] shrink-0" />}
              <span className={`text-sm ${done ? 'line-through text-[#6E536D]' : 'text-[#241525] font-medium'}`}>{task}</span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2">
        <input className={INPUT_CLASS} value={customInput} onChange={(e) => setCustomInput(e.target.value)} placeholder="Add custom daily task..." />
        <button type="button" onClick={() => { if (customInput.trim()) { setCustomTasks((p) => [...p, customInput.trim()]); setCustomInput(''); } }} className="mauve-pill-btn rounded-full px-5 py-2 text-xs font-bold text-white whitespace-nowrap cursor-pointer">Add</button>
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setChecked([])} className="inline-flex items-center gap-1.5 rounded-full border border-[#EEDAF0] bg-white px-4 py-2.5 text-xs font-semibold text-[#581C4D] cursor-pointer">
          <RotateCcw className="h-3.5 w-3.5" />Reset Day
        </button>
        <CopyResultButton text={`Daily Cat Care Checklist for ${catName}\n${all.map((t, i) => `[${checked.includes(i) ? 'x' : ' '}] ${t}`).join('\n')}`} />
      </div>
    </div>
  );
}
