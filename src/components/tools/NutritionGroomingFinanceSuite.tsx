import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckSquare, Square } from 'lucide-react';
import {
  addDaysIso,
  buildFeedingSchedule,
  calculatePetCalories,
  calculateTreatPortion,
  calculateWaterIntake,
  CAT_CALORIE_PROFILES,
  CURRENCIES,
  CurrencyCode,
  DOG_CALORIE_PROFILES,
  formatCurrency,
  generateTravelChecklist,
  toKg,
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
} from './ToolUi';

// ============================================================================
// 16. PET CALORIE CALCULATOR
// ============================================================================
export function PetCalorieTool({ defaultUnit = 'kg' }: { defaultUnit?: WeightUnit }) {
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [weight, setWeight] = useState('14');
  const [unit, setUnit] = useState<WeightUnit>(defaultUnit);
  const [profileIdx, setProfileIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const profiles = species === 'dog' ? DOG_CALORIE_PROFILES : CAT_CALORIE_PROFILES;
  const activeProfile = profiles[profileIdx] || profiles[0];
  const [res, setRes] = useState(() => calculatePetCalories(14, defaultUnit, activeProfile.factor, activeProfile.label));

  const calc = () => {
    const w = Number(weight);
    if (Number.isNaN(w) || w <= 0.2 || w > 250) return setError('Enter a valid positive weight.');
    setError(null);
    setRes(calculatePetCalories(w, unit, activeProfile.factor, activeProfile.label));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Species</FieldLabel><select className={INPUT_CLASS} value={species} onChange={(e) => { setSpecies(e.target.value as 'dog' | 'cat'); setProfileIdx(0); }}><option value="dog">Dog</option><option value="cat">Cat</option></select></div>
        <div><FieldLabel>Weight</FieldLabel><input type="number" step="0.1" className={INPUT_CLASS} value={weight} onChange={(e) => setWeight(e.target.value)} /></div>
        <div><FieldLabel>Unit</FieldLabel><select className={INPUT_CLASS} value={unit} onChange={(e) => setUnit(e.target.value as WeightUnit)}><option value="kg">kg</option><option value="lb">lb</option></select></div>
        <div><FieldLabel>Life Stage</FieldLabel><select className={INPUT_CLASS} value={profileIdx} onChange={(e) => setProfileIdx(Number(e.target.value))}>{profiles.map((p, i) => <option key={p.id} value={i}>{p.label}</option>)}</select></div>
      </div>
      <ValidationAlert message={error} />
      <ToolActionButtons onCalculate={calc} onReset={() => { setSpecies('dog'); setWeight('14'); setProfileIdx(0); setError(null); }} calculateLabel="Calculate Calories" copyText={`Pet Calories (RER ${res.rer} kcal · DER ~${res.der} kcal/day · Max Treats ≤${res.maxTreatKcal} kcal)`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultMetricCard accent label="Est. Daily Calories (DER)" value={`${res.der} kcal`} subtext={`×${res.factor} multiplier`} />
        <ResultMetricCard label="Practical Range (±10%)" value={`${res.rangeMin}–${res.rangeMax}`} subtext="kcal / day" />
        <ResultMetricCard label="Resting Energy (RER)" value={`${res.rer} kcal`} subtext={`70 × (${res.weightKg}kg)^0.75`} />
        <ResultMetricCard label="Treat Cap (≤10%)" value={`≤ ${res.maxTreatKcal} kcal`} subtext="Inside total daily kcal" />
      </div>
      <EstimateDisclaimerBanner />
    </div>
  );
}

// ============================================================================
// 17. PET FEEDING SCHEDULE PLANNER
// ============================================================================
export function PetFeedingScheduleTool() {
  const [species, setSpecies] = useState<'dog' | 'cat' | 'small-pet'>('dog');
  const [meals, setMeals] = useState('2');
  const [first, setFirst] = useState('07:30');
  const [last, setLast] = useState('19:30');
  const [portion, setPortion] = useState('240');
  const [unit, setUnit] = useState('g');
  const [water, setWater] = useState(true);
  const [slots, setSlots] = useState(() => buildFeedingSchedule({ species: 'dog', mealsPerDay: 2, firstMealTime: '07:30', lastMealTime: '19:30', dailyPortion: 240, portionUnit: 'g', includeWaterRefresh: true }));

  const calc = () => setSlots(buildFeedingSchedule({ species, mealsPerDay: Number(meals), firstMealTime: first, lastMealTime: last, dailyPortion: Number(portion) || undefined, portionUnit: unit, includeWaterRefresh: water }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Pet Type</FieldLabel><select className={INPUT_CLASS} value={species} onChange={(e) => setSpecies(e.target.value as typeof species)}><option value="dog">Dog</option><option value="cat">Cat</option><option value="small-pet">Small Pet (Rabbit/Bird)</option></select></div>
        <div><FieldLabel>Meals / Day</FieldLabel><select className={INPUT_CLASS} value={meals} onChange={(e) => setMeals(e.target.value)}><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select></div>
        <div className="grid grid-cols-2 gap-2"><div><FieldLabel>First</FieldLabel><input type="time" className={INPUT_CLASS} value={first} onChange={(e) => setFirst(e.target.value)} /></div><div><FieldLabel>Last</FieldLabel><input type="time" className={INPUT_CLASS} value={last} onChange={(e) => setLast(e.target.value)} /></div></div>
        <div><FieldLabel>Daily Total (Optional)</FieldLabel><input type="number" className={INPUT_CLASS} value={portion} onChange={(e) => setPortion(e.target.value)} /></div>
        <div><FieldLabel>Unit</FieldLabel><select className={INPUT_CLASS} value={unit} onChange={(e) => setUnit(e.target.value)}><option value="g">g</option><option value="cups">cups</option><option value="cans">cans</option></select></div>
        <label className="flex items-center gap-2 text-sm text-[#241525] pt-6 cursor-pointer"><input type="checkbox" checked={water} onChange={(e) => setWater(e.target.checked)} className="h-4 w-4 accent-[#8B2F72]" />Include water check</label>
      </div>
      <ToolActionButtons onCalculate={calc} onReset={() => { setMeals('2'); setFirst('07:30'); setLast('19:30'); setPortion('240'); }} calculateLabel="Build Schedule" copyText={slots.map((s) => `${s.time} — ${s.label}: ${s.detail}`).join('\n')} />
      <div className="space-y-2.5">
        {slots.map((s, i) => (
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
// 18. PET FOOD COST CALCULATOR
// ============================================================================
export function PetFoodCostTool({ defaultCurrency = 'USD' }: { defaultCurrency?: CurrencyCode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);
  const [bagWeight, setBagWeight] = useState('10');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [bagPrice, setBagPrice] = useState('55');
  const [dailyGrams, setDailyGrams] = useState('220');
  const [tick, setTick] = useState(0);

  const bagGrams = toKg(Number(bagWeight) || 0, weightUnit) * 1000;
  const dg = Math.max(1, Number(dailyGrams) || 1);
  const days = bagGrams / dg;
  const costPerDay = days > 0 ? (Number(bagPrice) || 0) / days : 0;

  return (
    <div className="space-y-6" data-tick={tick}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Currency</FieldLabel><select className={INPUT_CLASS} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>{(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].label}</option>)}</select></div>
        <div className="grid grid-cols-2 gap-2"><div><FieldLabel>Bag Size</FieldLabel><input type="number" step="0.5" className={INPUT_CLASS} value={bagWeight} onChange={(e) => setBagWeight(e.target.value)} /></div><div><FieldLabel>Unit</FieldLabel><select className={INPUT_CLASS} value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')}><option value="kg">kg</option><option value="lb">lb</option></select></div></div>
        <div><FieldLabel>Bag Price</FieldLabel><input type="number" step="1" className={INPUT_CLASS} value={bagPrice} onChange={(e) => setBagPrice(e.target.value)} /></div>
        <div><FieldLabel>Daily Serving (g)</FieldLabel><input type="number" step="5" className={INPUT_CLASS} value={dailyGrams} onChange={(e) => setDailyGrams(e.target.value)} /></div>
      </div>
      <ToolActionButtons onCalculate={() => setTick((t) => t + 1)} onReset={() => { setBagWeight('10'); setBagPrice('55'); setDailyGrams('220'); }} calculateLabel="Calculate Food Cost" copyText={`Food Cost: ${formatCurrency(costPerDay, currency)}/day · ${formatCurrency(costPerDay * 30.44, currency)}/mo · ~${Math.floor(days)} days/bag`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultMetricCard accent label="Cost per Day" value={formatCurrency(costPerDay, currency)} subtext="Daily feeding spend" />
        <ResultMetricCard label="Cost per Month" value={formatCurrency(costPerDay * 30.44, currency)} subtext="Estimated 30.44 days" />
        <ResultMetricCard label="Annual Food Cost" value={formatCurrency(costPerDay * 365, currency)} subtext="Full year projection" />
        <ResultMetricCard label="Bag Duration" value={`~${Math.floor(days)} days`} subtext={`${bagWeight} ${weightUnit} bag`} />
      </div>
    </div>
  );
}

// ============================================================================
// 19. PET WATER INTAKE ESTIMATOR
// ============================================================================
export function PetWaterTool({ defaultUnit = 'kg' }: { defaultUnit?: WeightUnit }) {
  const [species, setSpecies] = useState<'dog' | 'cat' | 'small-pet'>('dog');
  const [weight, setWeight] = useState('12');
  const [unit, setUnit] = useState<WeightUnit>(defaultUnit);
  const [diet, setDiet] = useState<'dry' | 'mixed' | 'wet'>('dry');
  const [climate, setClimate] = useState<'normal' | 'warm_active'>('normal');
  const [res, setRes] = useState(() => calculateWaterIntake(12, defaultUnit, 'dog', 'dry', 'normal'));

  const calc = () => setRes(calculateWaterIntake(Math.max(0.2, Number(weight) || 12), unit, species, diet, climate));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div><FieldLabel>Species</FieldLabel><select className={INPUT_CLASS} value={species} onChange={(e) => setSpecies(e.target.value as typeof species)}><option value="dog">Dog</option><option value="cat">Cat</option><option value="small-pet">Small Pet</option></select></div>
        <div><FieldLabel>Weight</FieldLabel><input type="number" step="0.1" className={INPUT_CLASS} value={weight} onChange={(e) => setWeight(e.target.value)} /></div>
        <div><FieldLabel>Unit</FieldLabel><select className={INPUT_CLASS} value={unit} onChange={(e) => setUnit(e.target.value as WeightUnit)}><option value="kg">kg</option><option value="lb">lb</option></select></div>
        <div><FieldLabel>Diet</FieldLabel><select className={INPUT_CLASS} value={diet} onChange={(e) => setDiet(e.target.value as typeof diet)}><option value="dry">Dry</option><option value="mixed">Mixed</option><option value="wet">Wet / Fresh</option></select></div>
        <div><FieldLabel>Climate</FieldLabel><select className={INPUT_CLASS} value={climate} onChange={(e) => setClimate(e.target.value as typeof climate)}><option value="normal">Mild</option><option value="warm_active">Warm / Active</option></select></div>
      </div>
      <ToolActionButtons onCalculate={calc} onReset={() => { setWeight('12'); setDiet('dry'); setClimate('normal'); }} calculateLabel="Estimate Water" copyText={`Water Intake Estimate: ${res.totalMinMl}–${res.totalMaxMl} mL/day (${res.totalMinOz}–${res.totalMaxOz} fl oz)`} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Total Daily Water" value={`${res.totalMinMl}–${res.totalMaxMl} mL`} subtext={`${res.totalMinOz}–${res.totalMaxOz} fl oz (~${res.totalCups} cups)`} />
        <ResultMetricCard label="Est. Bowl Share" value={`${res.bowlMinMl}–${res.bowlMaxMl} mL`} subtext="After food moisture" />
        <ResultMetricCard label="Refresh Guide" value="2× Daily" subtext="Always provide clean water" />
      </div>
      <p className="rounded-2xl bg-[#FDF2F8] border border-[#EEDAF0] px-4 py-3 text-sm text-[#581C4D]">{res.note}</p>
      <EstimateDisclaimerBanner />
    </div>
  );
}

// ============================================================================
// 20. PET TREAT PORTION CALCULATOR
// ============================================================================
export function PetTreatTool() {
  const [dailyKcal, setDailyKcal] = useState('800');
  const [kcalPerTreat, setKcalPerTreat] = useState('12');
  const [sharePct, setSharePct] = useState('10');
  const [tick, setTick] = useState(0);

  const res = calculateTreatPortion(Math.max(50, Number(dailyKcal) || 800), Math.max(1, Number(kcalPerTreat) || 12), Number(sharePct));

  return (
    <div className="space-y-6" data-tick={tick}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Daily Calorie Target (kcal)</FieldLabel><input type="number" className={INPUT_CLASS} value={dailyKcal} onChange={(e) => setDailyKcal(e.target.value)} /></div>
        <div><FieldLabel hint="From packet">kcal per Treat Piece</FieldLabel><input type="number" min="1" className={INPUT_CLASS} value={kcalPerTreat} onChange={(e) => setKcalPerTreat(e.target.value)} /></div>
        <div><FieldLabel>Max Treat Share ({sharePct}%)</FieldLabel><input type="range" min="5" max="10" step="1" value={sharePct} onChange={(e) => setSharePct(e.target.value)} className="w-full accent-[#8B2F72] mt-2" /></div>
      </div>
      <ToolActionButtons onCalculate={() => setTick((t) => t + 1)} onReset={() => { setDailyKcal('800'); setKcalPerTreat('12'); setSharePct('10'); }} calculateLabel="Calculate Treats" copyText={`Max Treats: ${res.maxPieces} pieces/day (${res.maxTreatKcal} kcal). Main meals: ${res.mainMealKcal} kcal/day.`} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Max Treat Pieces / Day" value={`${res.maxPieces} pcs`} subtext={`${res.maxTreatKcal} kcal max allowance`} />
        <ResultMetricCard label="Treat Calorie Cap" value={`≤ ${res.maxTreatKcal} kcal`} subtext={`${sharePct}% of daily calories`} />
        <ResultMetricCard label="Main Balanced Meals" value={`${res.mainMealKcal} kcal`} subtext="Remaining complete food target" />
      </div>
      <EstimateDisclaimerBanner text="Safety Reminder: Keep treats under 10% of daily calories and never feed grapes, chocolate, onions, garlic or xylitol." />
    </div>
  );
}

// ============================================================================
// 21. PET GROOMING SCHEDULE PLANNER
// ============================================================================
export function PetGroomingTool() {
  const [species, setSpecies] = useState<'dog' | 'cat' | 'small-pet'>('dog');
  const [coat, setCoat] = useState<'short' | 'medium' | 'long_curly'>('medium');
  const [lifestyle, setLifestyle] = useState<'indoor' | 'outdoor'>('indoor');

  const rows = [
    { task: 'Brushing & Mat Check', freq: coat === 'long_curly' ? 'Every 1–2 days' : coat === 'medium' ? '2–3× per week' : 'Once per week' },
    { task: 'Nail Check & Trim', freq: lifestyle === 'indoor' ? 'Every 2–3 weeks' : 'Every 3–4 weeks' },
    { task: 'Ear Check (Gentle Wipe)', freq: species === 'dog' ? 'Weekly check' : 'Bi-weekly check' },
    { task: 'Dental Brushing / Care', freq: 'Daily or 3×/week (pet toothpaste)' },
    { task: 'Full Trim / Deshedding', freq: coat === 'long_curly' ? 'Every 6–8 weeks' : species === 'small-pet' ? 'Gentle brush only (avoid baths)' : 'Seasonal shedding checks' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Species</FieldLabel><select className={INPUT_CLASS} value={species} onChange={(e) => setSpecies(e.target.value as typeof species)}><option value="dog">Dog</option><option value="cat">Cat</option><option value="small-pet">Small Pet</option></select></div>
        <div><FieldLabel>Coat Type</FieldLabel><select className={INPUT_CLASS} value={coat} onChange={(e) => setCoat(e.target.value as typeof coat)}><option value="short">Short / Smooth</option><option value="medium">Medium / Double</option><option value="long_curly">Long / Curly</option></select></div>
        <div><FieldLabel>Lifestyle</FieldLabel><select className={INPUT_CLASS} value={lifestyle} onChange={(e) => setLifestyle(e.target.value as typeof lifestyle)}><option value="indoor">Mostly Indoor</option><option value="outdoor">Frequent Outdoor</option></select></div>
      </div>
      <div className="space-y-2.5">
        {rows.map((r) => (
          <div key={r.task} className="rounded-2xl border border-[#EEDAF0] bg-white px-5 py-3.5 flex items-center justify-between gap-3">
            <span className="font-semibold text-sm text-[#241525]">{r.task}</span>
            <span className="text-xs font-bold text-[#8B2F72]">{r.freq}</span>
          </div>
        ))}
      </div>
      <CopyResultButton text={`Grooming Schedule (${species}, ${coat})\n${rows.map((r) => `- ${r.task}: ${r.freq}`).join('\n')}`} />
    </div>
  );
}

// ============================================================================
// 22. PET BATHING SCHEDULE PLANNER
// ============================================================================
export function PetBathingTool() {
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [coat, setCoat] = useState<'short' | 'medium' | 'long'>('medium');
  const [skin, setSkin] = useState<'normal' | 'sensitive'>('normal');
  const [lastBath, setLastBath] = useState(() => new Date().toISOString().slice(0, 10));

  const weeks = species === 'cat' ? 12 : skin === 'sensitive' ? 5 : coat === 'short' ? 6 : coat === 'medium' ? 4 : 3;
  const nextDate = addDaysIso(lastBath, weeks * 7);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Species</FieldLabel><select className={INPUT_CLASS} value={species} onChange={(e) => setSpecies(e.target.value as 'dog' | 'cat')}><option value="dog">Dog</option><option value="cat">Cat</option></select></div>
        <div><FieldLabel>Coat</FieldLabel><select className={INPUT_CLASS} value={coat} onChange={(e) => setCoat(e.target.value as typeof coat)}><option value="short">Short</option><option value="medium">Medium</option><option value="long">Long / Fluffy</option></select></div>
        <div><FieldLabel>Skin Profile</FieldLabel><select className={INPUT_CLASS} value={skin} onChange={(e) => setSkin(e.target.value as typeof skin)}><option value="normal">Normal Skin</option><option value="sensitive">Sensitive / Dry</option></select></div>
        <div><FieldLabel>Last Bath Date</FieldLabel><input type="date" className={INPUT_CLASS} value={lastBath} onChange={(e) => setLastBath(e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ResultMetricCard accent label="Suggested Next Bath Date" value={nextDate} subtext={`Every ~${weeks} weeks`} />
        <ResultMetricCard label="Coat Tip" value={species === 'cat' ? 'Spot clean first' : 'Pet-safe shampoo only'} subtext={skin === 'sensitive' ? 'Ask vet about gentle formulas' : 'Brush out tangles before washing'} />
      </div>
      <CopyResultButton text={`Next Pet Bath Date: ${nextDate} (Every ~${weeks} weeks)`} />
    </div>
  );
}

// ============================================================================
// 23. PET EXERCISE PLANNER
// ============================================================================
export function PetExerciseTool() {
  const [species, setSpecies] = useState<'dog' | 'cat' | 'small-pet'>('dog');
  const [energy, setEnergy] = useState<'calm' | 'moderate' | 'high'>('moderate');
  const dailyMin =
    species === 'dog' ? (energy === 'calm' ? 35 : energy === 'moderate' ? 55 : 85) : species === 'cat' ? (energy === 'calm' ? 15 : energy === 'moderate' ? 25 : 35) : energy === 'calm' ? 30 : energy === 'moderate' ? 45 : 60;
  const physical = Math.round(dailyMin * 0.7);
  const mental = dailyMin - physical;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Species</FieldLabel><select className={INPUT_CLASS} value={species} onChange={(e) => setSpecies(e.target.value as typeof species)}><option value="dog">Dog</option><option value="cat">Cat</option><option value="small-pet">Small Pet (Safe Playpen)</option></select></div>
        <div><FieldLabel>Energy Level</FieldLabel><select className={INPUT_CLASS} value={energy} onChange={(e) => setEnergy(e.target.value as typeof energy)}><option value="calm">Calm / Senior</option><option value="moderate">Moderate Adult</option><option value="high">High / Playful</option></select></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Weekly Active Target" value={`${dailyMin * 7} min`} subtext={`~${dailyMin} min / day`} />
        <ResultMetricCard label="Physical Movement" value={`${physical} min/day`} subtext={species === 'dog' ? 'Walks & fetch' : 'Active play / climbing'} />
        <ResultMetricCard label="Mental Enrichment" value={`${mental} min/day`} subtext="Puzzles, sniffing & training" />
      </div>
      <EstimateDisclaimerBanner text="Adjust intensity to your pet’s joints, age and weather. Consult a veterinarian before major fitness changes." />
    </div>
  );
}

// ============================================================================
// 24. PET ACTIVITY TRACKER
// ============================================================================
interface ActLog {
  id: string;
  date: string;
  type: string;
  minutes: number;
}
const ACT_KEY = 'rajpetbox_activity_log_v1';

export function PetActivityTrackerTool() {
  const [goal, setGoal] = useState('280');
  const [type, setType] = useState('Morning Walk');
  const [mins, setMins] = useState('25');
  const [logs, setLogs] = useState<ActLog[]>(() => {
    try {
      const r = localStorage.getItem(ACT_KEY);
      if (r) return JSON.parse(r);
    } catch {}
    return [{ id: 'a1', date: new Date().toISOString().slice(0, 10), type: 'Morning Walk', minutes: 25 }];
  });

  useEffect(() => {
    try {
      localStorage.setItem(ACT_KEY, JSON.stringify(logs));
    } catch {}
  }, [logs]);

  const total = logs.reduce((s, l) => s + l.minutes, 0);
  const pct = Math.min(100, Math.round((total / Math.max(1, Number(goal) || 280)) * 100));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div><FieldLabel>Weekly Goal (min)</FieldLabel><input type="number" className={INPUT_CLASS} value={goal} onChange={(e) => setGoal(e.target.value)} /></div>
        <div><FieldLabel>Activity</FieldLabel><select className={INPUT_CLASS} value={type} onChange={(e) => setType(e.target.value)}><option>Morning Walk</option><option>Evening Walk</option><option>Play Session</option><option>Puzzle / Training</option><option>Playpen Time</option></select></div>
        <div><FieldLabel>Minutes</FieldLabel><input type="number" min="1" className={INPUT_CLASS} value={mins} onChange={(e) => setMins(e.target.value)} /></div>
        <div className="pt-6"><button type="button" onClick={() => setLogs((p) => [{ id: `a-${Date.now()}`, date: new Date().toISOString().slice(0, 10), type, minutes: Math.max(1, Number(mins) || 15) }, ...p])} className="mauve-pill-btn w-full rounded-full px-4 py-2.5 text-sm font-bold text-white cursor-pointer">Log Session</button></div>
      </div>

      <div className="rounded-3xl border border-[#EEDAF0] bg-[#FDF2F8] p-4">
        <div className="flex justify-between text-xs font-bold text-[#581C4D] mb-2 tabular-nums">
          <span>Logged Total: {total} / {goal} min</span>
          <span>{pct}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-white overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-[#8B2F72] to-[#A64D91]" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="space-y-2">
        {logs.map((l) => (
          <div key={l.id} className="rounded-2xl border border-[#EEDAF0] bg-white px-4 py-2.5 flex items-center justify-between text-sm">
            <span><strong>{l.type}</strong> · <span className="text-[#6E536D]">{l.date}</span></span>
            <div className="flex items-center gap-3 tabular-nums">
              <span className="font-bold text-[#8B2F72]">{l.minutes} min</span>
              <button type="button" onClick={() => setLogs((p) => p.filter((x) => x.id !== l.id))} className="text-rose-600 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 25. PET WEIGHT GOAL TRACKER
// ============================================================================
export function PetWeightGoalTool({ defaultUnit = 'kg' }: { defaultUnit?: WeightUnit }) {
  const [unit, setUnit] = useState<WeightUnit>(defaultUnit);
  const [startW, setStartW] = useState('22');
  const [currW, setCurrW] = useState('20.8');
  const [goalW, setGoalW] = useState('19');
  const [tick, setTick] = useState(0);

  const s = Number(startW) || 22;
  const c = Number(currW) || 20.8;
  const g = Number(goalW) || 19;
  const totalDelta = Math.abs(s - g);
  const doneDelta = Math.abs(s - c);
  const remaining = Math.round((c - g) * 100) / 100;
  const pct = totalDelta > 0 ? Math.max(0, Math.min(100, Math.round((doneDelta / totalDelta) * 100))) : 100;
  const slowWeeks = c > g ? Math.ceil(Math.abs(remaining) / (c * 0.0075)) : Math.ceil(Math.abs(remaining) / (c * 0.015));
  const fastWeeks = c > g ? Math.ceil(Math.abs(remaining) / (c * 0.015)) : Math.ceil(Math.abs(remaining) / (c * 0.025));

  return (
    <div className="space-y-6" data-tick={tick}>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div><FieldLabel>Unit</FieldLabel><select className={INPUT_CLASS} value={unit} onChange={(e) => setUnit(e.target.value as WeightUnit)}><option value="kg">kg</option><option value="lb">lb</option></select></div>
        <div><FieldLabel>Start Weight</FieldLabel><input type="number" step="0.1" className={INPUT_CLASS} value={startW} onChange={(e) => setStartW(e.target.value)} /></div>
        <div><FieldLabel>Current Weight</FieldLabel><input type="number" step="0.1" className={INPUT_CLASS} value={currW} onChange={(e) => setCurrW(e.target.value)} /></div>
        <div><FieldLabel>Vet Target Weight</FieldLabel><input type="number" step="0.1" className={INPUT_CLASS} value={goalW} onChange={(e) => setGoalW(e.target.value)} /></div>
      </div>
      <ToolActionButtons onCalculate={() => setTick((t) => t + 1)} onReset={() => { setStartW('22'); setCurrW('20.8'); setGoalW('19'); }} calculateLabel="Update Progress" copyText={`Weight Goal Progress: ${pct}% (${remaining} ${unit} to vet target)`} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Goal Progress" value={`${pct}%`} subtext={`${Math.abs(remaining)} ${unit} remaining`} />
        <ResultMetricCard label="Conservative Estimate" value={Math.abs(remaining) < 0.05 ? 'At Target' : `${Math.min(fastWeeks, slowWeeks)}–${Math.max(fastWeeks, slowWeeks)} wks`} subtext="Gradual vet-safe pacing" />
        <ResultMetricCard label="Difference to Goal" value={`${remaining > 0 ? '+' : ''}${remaining} ${unit}`} subtext={`Target: ${g} ${unit}`} />
      </div>
      <EstimateDisclaimerBanner text="Always confirm target weights and safe weekly pacing with your licensed veterinarian—especially for cats." />
    </div>
  );
}

// ============================================================================
// 26. PET MONTHLY BUDGET CALCULATOR
// ============================================================================
export function PetMonthlyBudgetTool({ defaultCurrency = 'USD' }: { defaultCurrency?: CurrencyCode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);
  const [items, setItems] = useState({ food: '75', hygiene: '20', preventives: '25', grooming: '45', vetReserve: '50', toys: '20' });
  const total = Object.values(items).reduce((s, v) => s + Math.max(0, Number(v) || 0), 0);

  return (
    <div className="space-y-6">
      <div className="max-w-xs"><FieldLabel>Currency</FieldLabel><select className={INPUT_CLASS} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>{(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].label}</option>)}</select></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Food &amp; Treats</FieldLabel><input type="number" className={INPUT_CLASS} value={items.food} onChange={(e) => setItems({ ...items, food: e.target.value })} /></div>
        <div><FieldLabel>Litter / Waste Bags</FieldLabel><input type="number" className={INPUT_CLASS} value={items.hygiene} onChange={(e) => setItems({ ...items, hygiene: e.target.value })} /></div>
        <div><FieldLabel>Preventives</FieldLabel><input type="number" className={INPUT_CLASS} value={items.preventives} onChange={(e) => setItems({ ...items, preventives: e.target.value })} /></div>
        <div><FieldLabel>Grooming</FieldLabel><input type="number" className={INPUT_CLASS} value={items.grooming} onChange={(e) => setItems({ ...items, grooming: e.target.value })} /></div>
        <div><FieldLabel>Vet Savings / Insurance</FieldLabel><input type="number" className={INPUT_CLASS} value={items.vetReserve} onChange={(e) => setItems({ ...items, vetReserve: e.target.value })} /></div>
        <div><FieldLabel>Toys &amp; Gear</FieldLabel><input type="number" className={INPUT_CLASS} value={items.toys} onChange={(e) => setItems({ ...items, toys: e.target.value })} /></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Monthly Total" value={formatCurrency(total, currency)} subtext="Recurring spend" />
        <ResultMetricCard label="Daily Average" value={formatCurrency(total / 30.44, currency)} subtext="Per calendar day" />
        <ResultMetricCard label="Annual Run Rate" value={formatCurrency(total * 12, currency)} subtext="Monthly × 12" />
      </div>
      <CopyResultButton text={`Monthly Pet Budget: ${formatCurrency(total, currency)}/mo (${formatCurrency(total * 12, currency)}/yr)`} />
    </div>
  );
}

// ============================================================================
// 27. PET ANNUAL EXPENSE CALCULATOR
// ============================================================================
export function PetAnnualExpenseTool({ defaultCurrency = 'USD' }: { defaultCurrency?: CurrencyCode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);
  const [pets, setPets] = useState('1');
  const [monthly, setMonthly] = useState('175');
  const [vet, setVet] = useState('320');
  const [dental, setDental] = useState('250');
  const [boarding, setBoarding] = useState('300');
  const [emergency, setEmergency] = useState('500');

  const annual = ((Number(monthly) || 0) * 12 + (Number(vet) || 0) + (Number(dental) || 0) + (Number(boarding) || 0) + (Number(emergency) || 0)) * Math.max(1, Number(pets) || 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Currency</FieldLabel><select className={INPUT_CLASS} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>{(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].label}</option>)}</select></div>
        <div><FieldLabel>Pets</FieldLabel><input type="number" min="1" className={INPUT_CLASS} value={pets} onChange={(e) => setPets(e.target.value)} /></div>
        <div><FieldLabel>Monthly / Pet</FieldLabel><input type="number" className={INPUT_CLASS} value={monthly} onChange={(e) => setMonthly(e.target.value)} /></div>
        <div><FieldLabel>Annual Vet Exam</FieldLabel><input type="number" className={INPUT_CLASS} value={vet} onChange={(e) => setVet(e.target.value)} /></div>
        <div><FieldLabel>Dental Reserve</FieldLabel><input type="number" className={INPUT_CLASS} value={dental} onChange={(e) => setDental(e.target.value)} /></div>
        <div><FieldLabel>Boarding / Travel</FieldLabel><input type="number" className={INPUT_CLASS} value={boarding} onChange={(e) => setBoarding(e.target.value)} /></div>
        <div><FieldLabel>Emergency Fund</FieldLabel><input type="number" className={INPUT_CLASS} value={emergency} onChange={(e) => setEmergency(e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Annual Total" value={formatCurrency(annual, currency)} subtext={`${pets} pet(s)`} />
        <ResultMetricCard label="Monthly Sinking Fund" value={formatCurrency(annual / 12, currency)} subtext="Save monthly for big bills" />
        <ResultMetricCard label="5-Year Projection" value={formatCurrency(annual * 5, currency)} subtext="Excludes inflation" />
      </div>
      <CopyResultButton text={`Annual Pet Expense Plan: ${formatCurrency(annual, currency)}/yr · Sinking Fund: ${formatCurrency(annual / 12, currency)}/mo`} />
    </div>
  );
}

// ============================================================================
// 28. PET ADOPTION COST CALCULATOR
// ============================================================================
export function PetAdoptionCostTool({ defaultCurrency = 'USD' }: { defaultCurrency?: CurrencyCode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);
  const [fee, setFee] = useState('200');
  const [vetSetup, setVetSetup] = useState('220');
  const [gear, setGear] = useState('250');
  const [proofing, setProofing] = useState('120');
  const [buffer, setBuffer] = useState('350');
  const [monthly, setMonthly] = useState('160');

  const dayOne = [fee, vetSetup, gear, proofing, buffer].reduce((s, v) => s + Math.max(0, Number(v) || 0), 0);
  const yearOne = dayOne + Math.max(0, Number(monthly) || 0) * 12;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Currency</FieldLabel><select className={INPUT_CLASS} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>{(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].label}</option>)}</select></div>
        <div><FieldLabel>Adoption / Rescue Fee</FieldLabel><input type="number" className={INPUT_CLASS} value={fee} onChange={(e) => setFee(e.target.value)} /></div>
        <div><FieldLabel>Initial Vet &amp; Microchip</FieldLabel><input type="number" className={INPUT_CLASS} value={vetSetup} onChange={(e) => setVetSetup(e.target.value)} /></div>
        <div><FieldLabel>Bed, Carrier, Bowls &amp; Gear</FieldLabel><input type="number" className={INPUT_CLASS} value={gear} onChange={(e) => setGear(e.target.value)} /></div>
        <div><FieldLabel>Pet-Proofing / Training</FieldLabel><input type="number" className={INPUT_CLASS} value={proofing} onChange={(e) => setProofing(e.target.value)} /></div>
        <div><FieldLabel>Emergency Buffer</FieldLabel><input type="number" className={INPUT_CLASS} value={buffer} onChange={(e) => setBuffer(e.target.value)} /></div>
        <div><FieldLabel>Ongoing Monthly Cost</FieldLabel><input type="number" className={INPUT_CLASS} value={monthly} onChange={(e) => setMonthly(e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Day-1 Startup Cash" value={formatCurrency(dayOne, currency)} subtext="Upfront items & buffer" />
        <ResultMetricCard label="12 Months Ongoing" value={formatCurrency((Number(monthly) || 0) * 12, currency)} subtext="Recurring first year" />
        <ResultMetricCard label="Estimated Year-1 Total" value={formatCurrency(yearOne, currency)} subtext="Complete first-year budget" />
      </div>
      <CopyResultButton text={`Adoption Budget: Day-1 ${formatCurrency(dayOne, currency)} · Year-1 Total ${formatCurrency(yearOne, currency)}`} />
    </div>
  );
}

// ============================================================================
// 29. PET INSURANCE BUDGET ESTIMATOR
// ============================================================================
export function PetInsuranceBudgetTool({ defaultCurrency = 'USD' }: { defaultCurrency?: CurrencyCode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);
  const [premiumMo, setPremiumMo] = useState('45');
  const [deductible, setDeductible] = useState('250');
  const [reimbursePct, setReimbursePct] = useState('80');
  const [vetBill, setVetBill] = useState('1800');

  const annualPremium = (Number(premiumMo) || 0) * 12;
  const ded = Number(deductible) || 0;
  const bill = Number(vetBill) || 0;
  const pct = Math.min(100, Math.max(0, Number(reimbursePct) || 80)) / 100;
  const outOfPocketVet = Math.min(bill, ded) + Math.max(0, bill - ded) * (1 - pct);
  const insuredTotal = annualPremium + outOfPocketVet;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div><FieldLabel>Currency</FieldLabel><select className={INPUT_CLASS} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>{(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].label}</option>)}</select></div>
        <div><FieldLabel>Monthly Premium</FieldLabel><input type="number" className={INPUT_CLASS} value={premiumMo} onChange={(e) => setPremiumMo(e.target.value)} /></div>
        <div><FieldLabel>Annual Deductible</FieldLabel><input type="number" className={INPUT_CLASS} value={deductible} onChange={(e) => setDeductible(e.target.value)} /></div>
        <div><FieldLabel>Reimbursement %</FieldLabel><input type="number" min="0" max="100" className={INPUT_CLASS} value={reimbursePct} onChange={(e) => setReimbursePct(e.target.value)} /></div>
        <div><FieldLabel>Test Vet Bill</FieldLabel><input type="number" className={INPUT_CLASS} value={vetBill} onChange={(e) => setVetBill(e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultMetricCard accent label="Insured Annual Cost" value={formatCurrency(insuredTotal, currency)} subtext={`Premiums + vet share`} />
        <ResultMetricCard label="Self-Insured Cost" value={formatCurrency(bill, currency)} subtext="Paid directly from savings" />
        <ResultMetricCard label="Difference" value={formatCurrency(Math.abs(bill - insuredTotal), currency)} subtext={insuredTotal <= bill ? 'Insured lower in this scenario' : 'Self-insured lower in this scenario'} />
      </div>
      <EstimateDisclaimerBanner text="Math Comparison Only — not insurance advice. Check actual policy exclusions, waiting periods, co-pays and annual payout caps." />
    </div>
  );
}

// ============================================================================
// 30. PET TRAVEL CHECKLIST PLANNER
// ============================================================================
export function PetTravelChecklistTool() {
  const [species, setSpecies] = useState<'dog' | 'cat' | 'small-pet'>('dog');
  const [mode, setMode] = useState<'car' | 'flight' | 'hotel'>('car');
  const [days, setDays] = useState('4');
  const [climate, setClimate] = useState<'mild' | 'warm' | 'cold'>('mild');
  const [hasMeds, setHasMeds] = useState(false);
  const [checked, setChecked] = useState<string[]>([]);
  const [items, setItems] = useState(() => generateTravelChecklist({ species: 'dog', mode: 'car', days: 4, climate: 'mild', hasMedication: false }));

  const generate = () => {
    setItems(generateTravelChecklist({ species, mode, days: Math.max(1, Number(days) || 4), climate, hasMedication: hasMeds }));
    setChecked([]);
  };

  const pct = items.length ? Math.round((checked.length / items.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Pet</FieldLabel><select className={INPUT_CLASS} value={species} onChange={(e) => setSpecies(e.target.value as typeof species)}><option value="dog">Dog</option><option value="cat">Cat</option><option value="small-pet">Small Pet</option></select></div>
        <div><FieldLabel>Mode</FieldLabel><select className={INPUT_CLASS} value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}><option value="car">Car Road Trip</option><option value="flight">Airline Flight</option><option value="hotel">Hotel Stay</option></select></div>
        <div><FieldLabel>Trip Days</FieldLabel><input type="number" min="1" max="60" className={INPUT_CLASS} value={days} onChange={(e) => setDays(e.target.value)} /></div>
        <div><FieldLabel>Climate</FieldLabel><select className={INPUT_CLASS} value={climate} onChange={(e) => setClimate(e.target.value as typeof climate)}><option value="mild">Mild</option><option value="warm">Warm</option><option value="cold">Cold</option></select></div>
      </div>
      <label className="inline-flex items-center gap-2 text-sm text-[#241525] cursor-pointer"><input type="checkbox" checked={hasMeds} onChange={(e) => setHasMeds(e.target.checked)} className="h-4 w-4 accent-[#8B2F72]" />Include vet-prescribed medications</label>
      <ToolActionButtons onCalculate={generate} onReset={() => { setSpecies('dog'); setMode('car'); setDays('4'); setClimate('mild'); setHasMeds(false); setChecked([]); }} calculateLabel="Generate Checklist" copyText={items.map((i) => `[${checked.includes(i.id) ? 'x' : ' '}] (${i.category}) ${i.text}`).join('\n')} />

      <div className="rounded-2xl bg-[#FDF2F8] border border-[#EEDAF0] p-4">
        <div className="flex justify-between text-xs font-bold text-[#581C4D] mb-2 tabular-nums"><span>Packing Progress</span><span>{checked.length}/{items.length} ({pct}%)</span></div>
        <div className="h-2.5 rounded-full bg-white overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-[#8B2F72] to-[#A64D91]" style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => {
          const done = checked.includes(item.id);
          return (
            <button key={item.id} type="button" onClick={() => setChecked((p) => (p.includes(item.id) ? p.filter((x) => x !== item.id) : [...p, item.id]))} className="text-left rounded-2xl border border-[#EEDAF0] bg-white px-4 py-3 flex items-start gap-2.5 text-sm cursor-pointer">
              {done ? <CheckSquare className="h-4 w-4 mt-0.5 text-[#8B2F72] shrink-0" /> : <Square className="h-4 w-4 mt-0.5 text-[#A64D91] shrink-0" />}
              <span><span className="block text-[11px] font-bold text-[#8B2F72]">{item.category}</span><span className={done ? 'line-through text-[#6E536D]' : 'text-[#241525]'}>{item.text}</span></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
