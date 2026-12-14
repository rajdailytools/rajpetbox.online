import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckSquare, Square, RotateCcw } from 'lucide-react';
import {
  CURRENCIES,
  CurrencyCode,
  formatCurrency,
  generateMedicationTimes,
  generateTravelChecklist,
  getVaccineDueStatus,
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
// 13. MONTHLY PET EXPENSE CALCULATOR
// ============================================================================
interface MonthlyBudgetState {
  food: string;
  litterWaste: string;
  preventives: string;
  grooming: string;
  insuranceVet: string;
  toysGear: string;
  daycareWalking: string;
  other: string;
}

const DEFAULT_MONTHLY: MonthlyBudgetState = {
  food: '75',
  litterWaste: '20',
  preventives: '25',
  grooming: '45',
  insuranceVet: '50',
  toysGear: '20',
  daycareWalking: '0',
  other: '10',
};

export function MonthlyPetExpenseCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [values, setValues] = useState<MonthlyBudgetState>(DEFAULT_MONTHLY);
  const [error, setError] = useState<string | null>(null);
  const [computed, setComputed] = useState(DEFAULT_MONTHLY);

  const labels: Array<{ key: keyof MonthlyBudgetState; label: string }> = [
    { key: 'food', label: 'Food & Treats' },
    { key: 'litterWaste', label: 'Litter / Waste Bags & Hygiene' },
    { key: 'preventives', label: 'Flea, Tick & Parasite Preventives' },
    { key: 'grooming', label: 'Grooming & Bathing' },
    { key: 'insuranceVet', label: 'Pet Insurance / Vet Savings' },
    { key: 'toysGear', label: 'Toys, Chews & Accessories' },
    { key: 'daycareWalking', label: 'Daycare, Walking or Sitting' },
    { key: 'other', label: 'Miscellaneous / Training' },
  ];

  const handleCalculate = () => {
    for (const item of labels) {
      const n = Number(values[item.key] || '0');
      if (Number.isNaN(n) || n < 0) {
        setError(`Please enter a non-negative number for ${item.label}.`);
        return;
      }
    }
    setError(null);
    setComputed(values);
  };

  const handleReset = () => {
    setValues(DEFAULT_MONTHLY);
    setComputed(DEFAULT_MONTHLY);
    setError(null);
  };

  const breakdown = labels.map((item) => ({
    label: item.label,
    amount: Math.max(0, Number(computed[item.key] || '0')),
  }));
  const monthlyTotal = breakdown.reduce((sum, x) => sum + x.amount, 0);
  const dailyCost = monthlyTotal / 30.44;
  const yearlyProjection = monthlyTotal * 12;

  const copySummary = `Monthly Pet Expense Budget (${currency} · RajPetBox)\n${breakdown
    .filter((b) => b.amount > 0)
    .map((b) => `- ${b.label}: ${formatCurrency(b.amount, currency)}`)
    .join('\n')}\nMonthly Total: ${formatCurrency(monthlyTotal, currency)}\nDaily Equivalent: ${formatCurrency(dailyCost, currency)}/day\n12-Month Projection: ${formatCurrency(yearlyProjection, currency)}`;

  return (
    <div className="space-y-6">
      <div className="max-w-xs">
        <FieldLabel htmlFor="me-curr">Currency</FieldLabel>
        <select
          id="me-curr"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          className={INPUT_CLASS}
        >
          {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
            <option key={code} value={code}>
              {CURRENCIES[code].label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {labels.map((item) => (
          <div key={item.key}>
            <FieldLabel htmlFor={`me-${item.key}`}>{item.label}</FieldLabel>
            <input
              id={`me-${item.key}`}
              type="number"
              min="0"
              step="1"
              value={values[item.key]}
              onChange={(e) => setValues((prev) => ({ ...prev, [item.key]: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        ))}
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Monthly Budget"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Total Monthly Cost"
          value={formatCurrency(monthlyTotal, currency)}
          subtext="Recurring monthly estimate"
        />
        <ResultMetricCard
          label="Daily Cost Equivalent"
          value={formatCurrency(dailyCost, currency)}
          subtext="Average per calendar day"
        />
        <ResultMetricCard
          label="12-Month Run Rate"
          value={formatCurrency(yearlyProjection, currency)}
          subtext="Recurring monthly × 12"
        />
      </div>

      {monthlyTotal > 0 && (
        <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#091A16] p-5 space-y-3">
          <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
            Category Breakdown
          </div>
          {breakdown
            .filter((b) => b.amount > 0)
            .sort((a, b) => b.amount - a.amount)
            .map((item) => {
              const pct = Math.round((item.amount / monthlyTotal) * 100);
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#16332B] dark:text-[#ECFDF5]">
                      {item.label}
                    </span>
                    <span className="text-[#64756E] dark:text-[#9AB5AC] tabular-nums">
                      {formatCurrency(item.amount, currency)} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#DCEAE4]/70 dark:bg-[#1C3E34] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#047857] dark:bg-[#2DD4BF]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 14. ANNUAL PET CARE COST CALCULATOR
// ============================================================================
export function AnnualPetCostCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [petCount, setPetCount] = useState('1');
  const [monthlyRecurring, setMonthlyRecurring] = useState('175');
  const [annualVetWellness, setAnnualVetWellness] = useState('320');
  const [annualDental, setAnnualDental] = useState('250');
  const [boardingTravel, setBoardingTravel] = useState('300');
  const [licenseGear, setLicenseGear] = useState('120');
  const [emergencyReserve, setEmergencyReserve] = useState('500');
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState({
    pets: 1,
    monthly: 175,
    vet: 320,
    dental: 250,
    travel: 300,
    gear: 120,
    emergency: 500,
  });

  const handleCalculate = () => {
    const pets = Number(petCount);
    const monthly = Number(monthlyRecurring || '0');
    const vet = Number(annualVetWellness || '0');
    const dental = Number(annualDental || '0');
    const travel = Number(boardingTravel || '0');
    const gear = Number(licenseGear || '0');
    const emergency = Number(emergencyReserve || '0');

    if (Number.isNaN(pets) || pets < 1 || pets > 20) {
      setError('Please enter a valid number of pets between 1 and 20.');
      return;
    }
    if ([monthly, vet, dental, travel, gear, emergency].some((n) => Number.isNaN(n) || n < 0)) {
      setError('All expense amounts must be zero or positive numbers.');
      return;
    }
    setError(null);
    setState({ pets, monthly, vet, dental, travel, gear, emergency });
  };

  const handleReset = () => {
    setPetCount('1');
    setMonthlyRecurring('175');
    setAnnualVetWellness('320');
    setAnnualDental('250');
    setBoardingTravel('300');
    setLicenseGear('120');
    setEmergencyReserve('500');
    setError(null);
    setState({
      pets: 1,
      monthly: 175,
      vet: 320,
      dental: 250,
      travel: 300,
      gear: 120,
      emergency: 500,
    });
  };

  const perPetAnnual =
    state.monthly * 12 + state.vet + state.dental + state.travel + state.gear + state.emergency;
  const totalAnnual = perPetAnnual * state.pets;
  const monthlySinkingFund = totalAnnual / 12;
  const fiveYearTotal = totalAnnual * 5;

  const copySummary = `Annual Pet Care Cost Plan (${currency} · RajPetBox)\nPets: ${state.pets}\nTotal Annual Care Budget: ${formatCurrency(totalAnnual, currency)}\nPer-Pet Annual Cost: ${formatCurrency(perPetAnnual, currency)}\nRecommended Monthly Sinking Fund: ${formatCurrency(monthlySinkingFund, currency)}/mo\n5-Year Cumulative Projection: ${formatCurrency(fiveYearTotal, currency)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="ac-curr">Currency</FieldLabel>
          <select
            id="ac-curr"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className={INPUT_CLASS}
          >
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <option key={code} value={code}>
                {CURRENCIES[code].label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="ac-pets" hint="1–20">
            Number of Pets
          </FieldLabel>
          <input
            id="ac-pets"
            type="number"
            min="1"
            max="20"
            value={petCount}
            onChange={(e) => setPetCount(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="ac-monthly" hint="Per pet / mo">
            Monthly Recurring Costs
          </FieldLabel>
          <input
            id="ac-monthly"
            type="number"
            min="0"
            value={monthlyRecurring}
            onChange={(e) => setMonthlyRecurring(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="ac-vet" hint="Per pet / yr">
            Annual Wellness &amp; Lab Exams
          </FieldLabel>
          <input
            id="ac-vet"
            type="number"
            min="0"
            value={annualVetWellness}
            onChange={(e) => setAnnualVetWellness(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="ac-dental" hint="Per pet / yr">
            Dental &amp; Preventive Reserve
          </FieldLabel>
          <input
            id="ac-dental"
            type="number"
            min="0"
            value={annualDental}
            onChange={(e) => setAnnualDental(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="ac-travel" hint="Per pet / yr">
            Boarding / Pet Sitting / Travel
          </FieldLabel>
          <input
            id="ac-travel"
            type="number"
            min="0"
            value={boardingTravel}
            onChange={(e) => setBoardingTravel(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="ac-gear" hint="Per pet / yr">
            Licensing &amp; Gear Replacement
          </FieldLabel>
          <input
            id="ac-gear"
            type="number"
            min="0"
            value={licenseGear}
            onChange={(e) => setLicenseGear(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel htmlFor="ac-emerg" hint="Per pet / yr">
            Emergency Vet Fund Target
          </FieldLabel>
          <input
            id="ac-emerg"
            type="number"
            min="0"
            value={emergencyReserve}
            onChange={(e) => setEmergencyReserve(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={handleReset}
        calculateLabel="Calculate Annual Cost"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Total Annual Cost"
          value={formatCurrency(totalAnnual, currency)}
          subtext={`${state.pets} ${state.pets === 1 ? 'pet' : 'pets'} combined`}
        />
        <ResultMetricCard
          label="Monthly Sinking Fund"
          value={formatCurrency(monthlySinkingFund, currency)}
          subtext="Set aside monthly to cover yearly bills"
        />
        <ResultMetricCard
          label="5-Year Projection"
          value={formatCurrency(fiveYearTotal, currency)}
          subtext="Excluding inflation or major illness"
        />
        <ResultMetricCard
          label="10-Year Projection"
          value={formatCurrency(totalAnnual * 10, currency)}
          subtext="Long-term ownership awareness"
        />
      </div>
    </div>
  );
}

// ============================================================================
// 15. PET ADOPTION BUDGET CALCULATOR
// ============================================================================
export function PetAdoptionBudgetCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [petPreset, setPetPreset] = useState<'dog' | 'cat'>('dog');
  const [adoptionFee, setAdoptionFee] = useState('200');
  const [initialVet, setInitialVet] = useState('220');
  const [bedCrate, setBedCrate] = useState('140');
  const [bowlsLeashLitter, setBowlsLeashLitter] = useState('95');
  const [groomingToys, setGroomingToys] = useState('65');
  const [trainingProofing, setTrainingProofing] = useState('150');
  const [starterBuffer, setStarterBuffer] = useState('350');
  const [monthlyOngoing, setMonthlyOngoing] = useState('175');
  const [error, setError] = useState<string | null>(null);
  const [calcTrigger, setCalcTrigger] = useState(0);

  const applyPreset = (type: 'dog' | 'cat') => {
    setPetPreset(type);
    if (type === 'dog') {
      setAdoptionFee('200');
      setInitialVet('220');
      setBedCrate('140');
      setBowlsLeashLitter('95');
      setGroomingToys('65');
      setTrainingProofing('150');
      setStarterBuffer('350');
      setMonthlyOngoing('175');
    } else {
      setAdoptionFee('120');
      setInitialVet('180');
      setBedCrate('95');
      setBowlsLeashLitter('85');
      setGroomingToys('55');
      setTrainingProofing('60');
      setStarterBuffer('300');
      setMonthlyOngoing('115');
    }
    setError(null);
  };

  const fields = [
    { label: 'Adoption / Rescue Fee', val: adoptionFee },
    { label: 'Initial Vet Checkup & Microchip', val: initialVet },
    { label: petPreset === 'dog' ? 'Crate, Carrier & Bed' : 'Carrier, Bed & Scratching Post', val: bedCrate },
    { label: petPreset === 'dog' ? 'Bowls, Collar, Harness & Leash' : 'Litter Box, Scoop, Bowls & ID Tag', val: bowlsLeashLitter },
    { label: 'Grooming Kit & Starter Toys', val: groomingToys },
    { label: 'Pet-Proofing & Starter Training', val: trainingProofing },
    { label: 'Starter Emergency Buffer', val: starterBuffer },
  ];

  const handleCalculate = () => {
    const allNums = [...fields.map((f) => Number(f.val || '0')), Number(monthlyOngoing || '0')];
    if (allNums.some((n) => Number.isNaN(n) || n < 0)) {
      setError('All adoption budget fields must be zero or positive numbers.');
      return;
    }
    setError(null);
    setCalcTrigger((n) => n + 1);
  };

  const dayOneTotal = fields.reduce((acc, f) => acc + Math.max(0, Number(f.val || '0')), 0);
  const firstYearOngoing = Math.max(0, Number(monthlyOngoing || '0')) * 12;
  const yearOneTotal = dayOneTotal + firstYearOngoing;

  const copySummary = `Pet Adoption Budget (${petPreset === 'dog' ? 'Dog' : 'Cat'} · ${currency} · RajPetBox)\n${fields
    .map((f) => `- ${f.label}: ${formatCurrency(Number(f.val || '0'), currency)}`)
    .join('\n')}\nDay-1 Startup Total: ${formatCurrency(dayOneTotal, currency)}\nFirst-Year Ongoing (12 mo): ${formatCurrency(firstYearOngoing, currency)}\nEstimated Total Year 1: ${formatCurrency(yearOneTotal, currency)}`;

  return (
    <div className="space-y-6" data-calc={calcTrigger}>
      <div className="flex flex-wrap items-end gap-4">
        <div className="w-44">
          <FieldLabel htmlFor="ab-curr">Currency</FieldLabel>
          <select
            id="ab-curr"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className={INPUT_CLASS}
          >
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <option key={code} value={code}>
                {CURRENCIES[code].label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Starter Preset</FieldLabel>
          <div className="inline-flex rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#F5FAF8] dark:bg-[#091A16] p-1">
            <button
              type="button"
              onClick={() => applyPreset('dog')}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                petPreset === 'dog'
                  ? 'bg-[#047857] text-white'
                  : 'text-[#64756E] dark:text-[#9AB5AC]'
              }`}
            >
              Dog Starter
            </button>
            <button
              type="button"
              onClick={() => applyPreset('cat')}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                petPreset === 'cat'
                  ? 'bg-[#047857] text-white'
                  : 'text-[#64756E] dark:text-[#9AB5AC]'
              }`}
            >
              Cat Starter
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="ab-fee">Adoption / Rescue Fee</FieldLabel>
          <input id="ab-fee" type="number" min="0" value={adoptionFee} onChange={(e) => setAdoptionFee(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="ab-vet">Initial Vet &amp; Microchip</FieldLabel>
          <input id="ab-vet" type="number" min="0" value={initialVet} onChange={(e) => setInitialVet(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="ab-bed">{petPreset === 'dog' ? 'Crate & Bed' : 'Carrier & Scratcher'}</FieldLabel>
          <input id="ab-bed" type="number" min="0" value={bedCrate} onChange={(e) => setBedCrate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="ab-gear">{petPreset === 'dog' ? 'Bowls, Leash & Harness' : 'Litter Box & Bowls'}</FieldLabel>
          <input id="ab-gear" type="number" min="0" value={bowlsLeashLitter} onChange={(e) => setBowlsLeashLitter(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="ab-toys">Grooming &amp; Toys</FieldLabel>
          <input id="ab-toys" type="number" min="0" value={groomingToys} onChange={(e) => setGroomingToys(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="ab-train">Pet-Proofing / Training</FieldLabel>
          <input id="ab-train" type="number" min="0" value={trainingProofing} onChange={(e) => setTrainingProofing(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="ab-buf">Emergency Starter Buffer</FieldLabel>
          <input id="ab-buf" type="number" min="0" value={starterBuffer} onChange={(e) => setStarterBuffer(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="ab-mo">Est. Monthly Ongoing Care</FieldLabel>
          <input id="ab-mo" type="number" min="0" value={monthlyOngoing} onChange={(e) => setMonthlyOngoing(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleCalculate}
        onReset={() => applyPreset(petPreset)}
        calculateLabel="Update Adoption Budget"
        copyText={copySummary}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <ResultMetricCard
          accent
          label="Day-1 Startup Cost"
          value={formatCurrency(dayOneTotal, currency)}
          subtext="Upfront fees, vet setup & starter gear"
        />
        <ResultMetricCard
          label="12 Months Ongoing"
          value={formatCurrency(firstYearOngoing, currency)}
          subtext={`${formatCurrency(Number(monthlyOngoing || '0'), currency)} × 12 months`}
        />
        <ResultMetricCard
          label="Estimated Total Year 1"
          value={formatCurrency(yearOneTotal, currency)}
          subtext="Day-1 startup + first 12 months"
        />
      </div>
    </div>
  );
}

// ============================================================================
// 16. PET VACCINATION SCHEDULE PLANNER (STRICTLY VET-RECORDED)
// ============================================================================
interface VaccineRecord {
  id: string;
  vaccineName: string;
  dateGiven: string;
  nextDueDate: string;
  clinicNote: string;
}

const VACCINE_STORAGE_KEY = 'rajpetbox_vet_vaccines_v1';

export function PetVaccinationPlanner() {
  const [petName, setPetName] = useState('Max');
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [clinicName, setClinicName] = useState('');
  const [vaccineName, setVaccineName] = useState('');
  const [dateGiven, setDateGiven] = useState(() => new Date().toISOString().slice(0, 10));
  const [nextDueDate, setNextDueDate] = useState('');
  const [clinicNote, setClinicNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<VaccineRecord[]>(() => {
    try {
      const raw = localStorage.getItem(VACCINE_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(VACCINE_STORAGE_KEY, JSON.stringify(records));
    } catch {}
  }, [records]);

  const handleAddRecord = () => {
    if (!vaccineName.trim()) {
      setError('Please enter the vaccine name from your veterinary certificate.');
      return;
    }
    if (!nextDueDate) {
      setError('Please enter the next due date assigned by your veterinarian.');
      return;
    }
    setError(null);
    setRecords((prev) => [
      ...prev,
      {
        id: `vac-${Date.now()}`,
        vaccineName: vaccineName.trim(),
        dateGiven,
        nextDueDate,
        clinicNote: clinicNote.trim() || clinicName.trim() || 'Recorded from vet certificate',
      },
    ]);
    setVaccineName('');
    setNextDueDate('');
    setClinicNote('');
  };

  const sorted = [...records].sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate));
  const copySummary = `Veterinary Vaccination Log for ${petName || 'Pet'} (${species}) · RajPetBox${
    clinicName ? `\nClinic: ${clinicName}` : ''
  }\n${
    sorted.length > 0
      ? sorted
          .map(
            (r) =>
              `- ${r.vaccineName} | Given: ${r.dateGiven || 'N/A'} | Vet Next Due: ${r.nextDueDate} (${getVaccineDueStatus(r.nextDueDate).label}) | Note: ${r.clinicNote}`
          )
          .join('\n')
      : 'No records logged yet.'
  }`;

  return (
    <div className="space-y-6">
      <EstimateDisclaimerBanner text="Important Veterinary Notice: RajPetBox never invents or prescribes vaccination schedules. Only enter vaccine names and next due dates directly from your licensed veterinarian's official certificate." />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="vp-pet">Pet Name</FieldLabel>
          <input id="vp-pet" type="text" value={petName} onChange={(e) => setPetName(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="vp-species">Species</FieldLabel>
          <select id="vp-species" value={species} onChange={(e) => setSpecies(e.target.value as 'dog' | 'cat')} className={INPUT_CLASS}>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="vp-clinic" hint="Optional">
            Veterinary Clinic / Doctor
          </FieldLabel>
          <input
            id="vp-clinic"
            type="text"
            placeholder="e.g. Green Valley Vet Clinic"
            value={clinicName}
            onChange={(e) => setClinicName(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#F5FAF8] dark:bg-[#091A16] p-4 space-y-4">
        <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
          Log Official Vet-Issued Vaccine Record
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <FieldLabel htmlFor="vp-vname">Vaccine Name (Per Vet)</FieldLabel>
            <input
              id="vp-vname"
              type="text"
              placeholder="e.g. Rabies (per certificate)"
              value={vaccineName}
              onChange={(e) => setVaccineName(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <FieldLabel htmlFor="vp-given">Date Administered</FieldLabel>
            <input
              id="vp-given"
              type="date"
              value={dateGiven}
              onChange={(e) => setDateGiven(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <FieldLabel htmlFor="vp-due">Next Due Date (Per Vet)</FieldLabel>
            <input
              id="vp-due"
              type="date"
              value={nextDueDate}
              onChange={(e) => setNextDueDate(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <FieldLabel htmlFor="vp-note" hint="Optional">
              Lot # / Vet Note
            </FieldLabel>
            <input
              id="vp-note"
              type="text"
              placeholder="Certificate # or clinic"
              value={clinicNote}
              onChange={(e) => setClinicNote(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>
        <ValidationAlert message={error} />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAddRecord}
            className="inline-flex items-center gap-2 rounded-xl bg-[#047857] hover:bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Vet Record</span>
          </button>
          <CopyResultButton text={copySummary} label="Copy Vaccine Log" />
          {records.length > 0 && (
            <button
              type="button"
              onClick={() => setRecords([])}
              className="text-xs font-semibold text-[#64756E] dark:text-[#9AB5AC] hover:text-rose-600 cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DCEAE4] dark:border-[#1E4439] p-8 text-center text-sm text-[#64756E] dark:text-[#9AB5AC]">
          No vaccination records added yet. Enter your veterinarian’s official certificate details above to track upcoming due dates privately in your browser.
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((rec) => {
            const st = getVaccineDueStatus(rec.nextDueDate);
            return (
              <div
                key={rec.id}
                className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">
                    {rec.vaccineName}
                  </div>
                  <div className="text-xs text-[#64756E] dark:text-[#9AB5AC] mt-1 tabular-nums">
                    Given: {rec.dateGiven || '—'} · Vet Next Due: <strong className="text-[#16332B] dark:text-[#ECFDF5]">{rec.nextDueDate}</strong> · {rec.clinicNote}
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span
                    className={`text-xs font-semibold ${
                      st.status === 'overdue'
                        ? 'text-rose-700 dark:text-rose-400'
                        : st.status === 'due_soon'
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-[#047857] dark:text-[#2DD4BF]'
                    }`}
                  >
                    {st.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRecords((prev) => prev.filter((x) => x.id !== rec.id))}
                    className="text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    aria-label={`Remove ${rec.vaccineName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 17. PET MEDICATION SCHEDULE REMINDER (VET-PRESCRIBED INSTRUCTIONS)
// ============================================================================
interface MedItem {
  id: string;
  petName: string;
  medName: string;
  vetInstructions: string;
  frequency: 'once' | 'twice' | 'three_times' | 'every_6h';
  startTime: string;
  withFood: string;
  times: string[];
  checkedSlots: string[];
}

const MED_STORAGE_KEY = 'rajpetbox_vet_meds_v1';

export function PetMedicationReminder() {
  const [petName, setPetName] = useState('Bella');
  const [medName, setMedName] = useState('');
  const [vetInstructions, setVetInstructions] = useState('');
  const [frequency, setFrequency] = useState<'once' | 'twice' | 'three_times' | 'every_6h'>('twice');
  const [startTime, setStartTime] = useState('08:00');
  const [withFood, setWithFood] = useState('Follow vet label');
  const [error, setError] = useState<string | null>(null);
  const [meds, setMeds] = useState<MedItem[]>(() => {
    try {
      const raw = localStorage.getItem(MED_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(MED_STORAGE_KEY, JSON.stringify(meds));
    } catch {}
  }, [meds]);

  const handleAddMed = () => {
    if (!medName.trim()) {
      setError('Please enter the medication name from your veterinarian’s label.');
      return;
    }
    if (!vetInstructions.trim()) {
      setError('Please copy the exact dose instructions provided by your veterinarian.');
      return;
    }
    setError(null);
    const times = generateMedicationTimes(startTime, frequency);
    setMeds((prev) => [
      ...prev,
      {
        id: `med-${Date.now()}`,
        petName: petName.trim() || 'My Pet',
        medName: medName.trim(),
        vetInstructions: vetInstructions.trim(),
        frequency,
        startTime,
        withFood,
        times,
        checkedSlots: [],
      },
    ]);
    setMedName('');
    setVetInstructions('');
  };

  const toggleSlot = (medId: string, timeLabel: string) => {
    setMeds((prev) =>
      prev.map((m) => {
        if (m.id !== medId) return m;
        const exists = m.checkedSlots.includes(timeLabel);
        return {
          ...m,
          checkedSlots: exists
            ? m.checkedSlots.filter((t) => t !== timeLabel)
            : [...m.checkedSlots, timeLabel],
        };
      })
    );
  };

  const resetTodayChecks = () => {
    setMeds((prev) => prev.map((m) => ({ ...m, checkedSlots: [] })));
  };

  const copySummary = `Veterinarian-Prescribed Medication Schedule (RajPetBox)\n${
    meds.length > 0
      ? meds
          .map(
            (m) =>
              `- ${m.petName}: ${m.medName} | Vet Instructions: ${m.vetInstructions} (${m.withFood}) | Times: ${m.times.join(', ')}`
          )
          .join('\n')
      : 'No medications added yet.'
  }`;

  return (
    <div className="space-y-6">
      <EstimateDisclaimerBanner text="Strict Medication Safety Notice: RajPetBox never prescribes medications or calculates drug dosages. Enter only exact instructions from your licensed veterinarian's prescription label. Contact your vet immediately if a dose is missed." />

      <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#F5FAF8] dark:bg-[#091A16] p-4 space-y-4">
        <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
          Add Vet-Prescribed Medication Schedule
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div>
            <FieldLabel htmlFor="mr-pet">Pet Name</FieldLabel>
            <input id="mr-pet" type="text" value={petName} onChange={(e) => setPetName(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <FieldLabel htmlFor="mr-med">Medication Name (From Label)</FieldLabel>
            <input
              id="mr-med"
              type="text"
              placeholder="Enter prescribed name"
              value={medName}
              onChange={(e) => setMedName(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <FieldLabel htmlFor="mr-dose">Vet-Prescribed Instructions</FieldLabel>
            <input
              id="mr-dose"
              type="text"
              placeholder="Copy exact vet label dose"
              value={vetInstructions}
              onChange={(e) => setVetInstructions(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <FieldLabel htmlFor="mr-freq">Prescribed Frequency</FieldLabel>
            <select
              id="mr-freq"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as MedItem['frequency'])}
              className={INPUT_CLASS}
            >
              <option value="once">Once daily (every 24 hrs)</option>
              <option value="twice">Twice daily (every 12 hrs)</option>
              <option value="three_times">3 times daily (every 8 hrs)</option>
              <option value="every_6h">4 times daily (every 6 hrs)</option>
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="mr-time">First Daily Dose Time</FieldLabel>
            <input id="mr-time" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <FieldLabel htmlFor="mr-food">Meal Instruction</FieldLabel>
            <select id="mr-food" value={withFood} onChange={(e) => setWithFood(e.target.value)} className={INPUT_CLASS}>
              <option value="Follow vet label">Follow vet label</option>
              <option value="Give with food">Give with food</option>
              <option value="Empty stomach (per vet)">Empty stomach (per vet)</option>
            </select>
          </div>
        </div>

        <ValidationAlert message={error} />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAddMed}
            className="inline-flex items-center gap-2 rounded-xl bg-[#047857] hover:bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add to Schedule</span>
          </button>
          <CopyResultButton text={copySummary} label="Copy Caregiver Sheet" />
          {meds.length > 0 && (
            <button
              type="button"
              onClick={resetTodayChecks}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] px-3.5 py-2 text-xs font-semibold text-[#16332B] dark:text-[#ECFDF5] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Today’s Checkoffs
            </button>
          )}
        </div>
      </div>

      {meds.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DCEAE4] dark:border-[#1E4439] p-8 text-center text-sm text-[#64756E] dark:text-[#9AB5AC]">
          No active medications listed. Add your veterinarian’s prescription label instructions above to build today’s dose check-off sheet.
        </div>
      ) : (
        <div className="space-y-4">
          {meds.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-bold text-[#16332B] dark:text-[#ECFDF5]">
                    {m.medName}{' '}
                    <span className="text-sm font-normal text-[#64756E] dark:text-[#9AB5AC]">
                      · {m.petName}
                    </span>
                  </div>
                  <div className="text-sm text-[#64756E] dark:text-[#9AB5AC] mt-0.5">
                    Vet Label: <span className="font-medium text-[#16332B] dark:text-[#ECFDF5]">{m.vetInstructions}</span> · {m.withFood}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMeds((prev) => prev.filter((x) => x.id !== m.id))}
                  className="text-rose-600 dark:text-rose-400 hover:opacity-80 cursor-pointer"
                  aria-label={`Delete ${m.medName}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {m.times.map((t) => {
                  const done = m.checkedSlots.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleSlot(m.id, t)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        done
                          ? 'bg-[#047857] border-[#047857] text-white'
                          : 'bg-[#F5FAF8] dark:bg-[#091A16] border-[#DCEAE4] dark:border-[#1E4439] text-[#16332B] dark:text-[#ECFDF5] hover:border-[#047857]'
                      }`}
                    >
                      {done ? <CheckSquare className="h-4 w-4" /> : <Square className="h-4 w-4" />}
                      <span>{t}</span>
                      <span>{done ? 'Given' : 'Mark Given'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 18. PET TRAVEL CHECKLIST GENERATOR
// ============================================================================
export function PetTravelChecklistGenerator() {
  const [species, setSpecies] = useState<'dog' | 'cat' | 'both'>('dog');
  const [mode, setMode] = useState<'car' | 'flight' | 'hotel'>('car');
  const [days, setDays] = useState('4');
  const [climate, setClimate] = useState<'mild' | 'warm' | 'cold'>('mild');
  const [hasMedication, setHasMedication] = useState(false);
  const [motionSensitive, setMotionSensitive] = useState(false);
  const [puppyOrSenior, setPuppyOrSenior] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [customItems, setCustomItems] = useState<string[]>([]);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState(() =>
    generateTravelChecklist({
      species: 'dog',
      mode: 'car',
      days: 4,
      climate: 'mild',
      hasMedication: false,
      motionSensitive: false,
      puppyOrSenior: false,
    })
  );

  const handleGenerate = () => {
    const d = Number(days);
    if (Number.isNaN(d) || d < 1 || d > 60) {
      setError('Please enter a trip duration between 1 and 60 days.');
      return;
    }
    setError(null);
    setItems(
      generateTravelChecklist({
        species,
        mode,
        days: d,
        climate,
        hasMedication,
        motionSensitive,
        puppyOrSenior,
      })
    );
    setCheckedIds([]);
  };

  const handleReset = () => {
    setSpecies('dog');
    setMode('car');
    setDays('4');
    setClimate('mild');
    setHasMedication(false);
    setMotionSensitive(false);
    setPuppyOrSenior(false);
    setCustomItems([]);
    setCheckedIds([]);
    setError(null);
    setItems(
      generateTravelChecklist({
        species: 'dog',
        mode: 'car',
        days: 4,
        climate: 'mild',
        hasMedication: false,
        motionSensitive: false,
        puppyOrSenior: false,
      })
    );
  };

  const allItems = [
    ...items,
    ...customItems.map((text, i) => ({ id: `custom-${i}`, category: 'Custom Items', text })),
  ];

  const grouped = allItems.reduce<Record<string, typeof allItems>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addCustom = () => {
    if (!customInput.trim()) return;
    setCustomItems((prev) => [...prev, customInput.trim()]);
    setCustomInput('');
  };

  const pctPacked = allItems.length > 0 ? Math.round((checkedIds.length / allItems.length) * 100) : 0;

  const copySummary = `Pet Travel Packing Checklist (${species.toUpperCase()} · ${mode.toUpperCase()} · ${days} days · RajPetBox)\n${Object.entries(
    grouped
  )
    .map(
      ([cat, list]) =>
        `\n${cat}:\n${list.map((i) => `[${checkedIds.includes(i.id) ? 'x' : ' '}] ${i.text}`).join('\n')}`
    )
    .join('\n')}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="tc-species">Traveling Pet(s)</FieldLabel>
          <select id="tc-species" value={species} onChange={(e) => setSpecies(e.target.value as 'dog' | 'cat' | 'both')} className={INPUT_CLASS}>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="both">Dog &amp; Cat</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="tc-mode">Travel Mode</FieldLabel>
          <select id="tc-mode" value={mode} onChange={(e) => setMode(e.target.value as 'car' | 'flight' | 'hotel')} className={INPUT_CLASS}>
            <option value="car">Car Road Trip</option>
            <option value="flight">Airline Flight</option>
            <option value="hotel">Overnight Hotel Stay</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="tc-days" hint="1–60">
            Trip Duration (Days)
          </FieldLabel>
          <input id="tc-days" type="number" min="1" max="60" value={days} onChange={(e) => setDays(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel htmlFor="tc-climate">Destination Climate</FieldLabel>
          <select id="tc-climate" value={climate} onChange={(e) => setClimate(e.target.value as 'mild' | 'warm' | 'cold')} className={INPUT_CLASS}>
            <option value="mild">Mild / Temperate</option>
            <option value="warm">Warm / Sunny</option>
            <option value="cold">Cold / Winter</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-5 text-sm text-[#16332B] dark:text-[#ECFDF5]">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={hasMedication} onChange={(e) => setHasMedication(e.target.checked)} className="h-4 w-4 accent-[#047857]" />
          <span>Requires prescribed medications</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={motionSensitive} onChange={(e) => setMotionSensitive(e.target.checked)} className="h-4 w-4 accent-[#047857]" />
          <span>Motion-sensitive traveler</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={puppyOrSenior} onChange={(e) => setPuppyOrSenior(e.target.checked)} className="h-4 w-4 accent-[#047857]" />
          <span>Puppy, kitten, or senior pet</span>
        </label>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleGenerate}
        onReset={handleReset}
        calculateLabel="Generate Travel Checklist"
        copyText={copySummary}
      />

      {/* Progress Bar */}
      <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#F5FAF8] dark:bg-[#091A16] p-4">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span className="text-[#16332B] dark:text-[#ECFDF5]">Packing Progress</span>
          <span className="text-[#047857] dark:text-[#2DD4BF] tabular-nums">
            {checkedIds.length} / {allItems.length} packed ({pctPacked}%)
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-[#DCEAE4] dark:bg-[#1C3E34] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#047857] dark:bg-[#2DD4BF] transition-all duration-200"
            style={{ width: `${pctPacked}%` }}
          />
        </div>
      </div>

      {/* Add Custom Item */}
      <div className="flex gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addCustom()}
          placeholder="Add a custom packing item (e.g. Favorite plush toy)"
          className={INPUT_CLASS}
          aria-label="Custom packing item"
        />
        <button
          type="button"
          onClick={addCustom}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] px-4 py-2 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] hover:border-[#047857] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Item
        </button>
      </div>

      {/* Categorized Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(grouped).map(([category, list]) => (
          <div
            key={category}
            className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-4 space-y-2.5"
          >
            <h4 className="font-display text-sm font-bold text-[#047857] dark:text-[#2DD4BF]">
              {category}
            </h4>
            <ul className="space-y-2">
              {list.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left flex items-start gap-2.5 text-sm cursor-pointer group"
                    >
                      {isChecked ? (
                        <CheckSquare className="h-4 w-4 mt-0.5 shrink-0 text-[#047857] dark:text-[#2DD4BF]" />
                      ) : (
                        <Square className="h-4 w-4 mt-0.5 shrink-0 text-[#64756E] group-hover:text-[#047857]" />
                      )}
                      <span
                        className={
                          isChecked
                            ? 'line-through text-[#64756E] dark:text-[#9AB5AC]'
                            : 'text-[#16332B] dark:text-[#ECFDF5]'
                        }
                      >
                        {item.text}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
