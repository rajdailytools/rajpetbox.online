import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckSquare, Square, RotateCcw } from 'lucide-react';
import { generateMedicationTimes, getVaccineDueStatus } from '../../utils/petCalculations';
import {
  CopyResultButton,
  EstimateDisclaimerBanner,
  FieldLabel,
  INPUT_CLASS,
  ToolActionButtons,
  ValidationAlert,
} from './ToolUi';

// ============================================================================
// 1. PET HEALTH RECORD ORGANIZER
// ============================================================================
interface HealthRecord {
  id: string;
  petName: string;
  species: string;
  breed: string;
  dob: string;
  microchip: string;
  vetClinic: string;
  vetPhone: string;
  allergies: string;
  notes: string;
}

const HR_KEY = 'rajpetbox_health_records_v2';

export function PetHealthRecordOrganizer() {
  const [form, setForm] = useState<Omit<HealthRecord, 'id'>>({
    petName: '',
    species: 'Dog',
    breed: '',
    dob: '',
    microchip: '',
    vetClinic: '',
    vetPhone: '',
    allergies: '',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<HealthRecord[]>(() => {
    try {
      const raw = localStorage.getItem(HR_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(HR_KEY, JSON.stringify(records));
    } catch {}
  }, [records]);

  const handleSave = () => {
    if (!form.petName.trim()) {
      setError('Please enter your pet’s name before saving the record.');
      return;
    }
    setError(null);
    setRecords((prev) => [{ id: `hr-${Date.now()}`, ...form, petName: form.petName.trim() }, ...prev]);
    setForm({ petName: '', species: 'Dog', breed: '', dob: '', microchip: '', vetClinic: '', vetPhone: '', allergies: '', notes: '' });
  };

  const summary = records.length
    ? records
        .map(
          (r) =>
            `${r.petName} (${r.species}${r.breed ? `, ${r.breed}` : ''})\nDOB: ${r.dob || '—'} | Microchip: ${r.microchip || '—'}\nVet: ${r.vetClinic || '—'} ${r.vetPhone ? `(${r.vetPhone})` : ''}\nAllergies: ${r.allergies || 'None noted'}\nNotes: ${r.notes || '—'}`
        )
        .join('\n\n')
    : 'No pet health records saved yet.';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="hr-name">Pet Name *</FieldLabel>
          <input id="hr-name" className={INPUT_CLASS} value={form.petName} onChange={(e) => setForm({ ...form, petName: e.target.value })} placeholder="e.g. Coco" />
        </div>
        <div>
          <FieldLabel htmlFor="hr-sp">Species</FieldLabel>
          <select id="hr-sp" className={INPUT_CLASS} value={form.species} onChange={(e) => setForm({ ...form, species: e.target.value })}>
            <option>Dog</option>
            <option>Cat</option>
            <option>Rabbit</option>
            <option>Bird</option>
            <option>Guinea Pig / Small Pet</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="hr-breed">Breed / Color</FieldLabel>
          <input id="hr-breed" className={INPUT_CLASS} value={form.breed} onChange={(e) => setForm({ ...form, breed: e.target.value })} placeholder="e.g. Golden Retriever" />
        </div>
        <div>
          <FieldLabel htmlFor="hr-dob">Date of Birth / Adopt Date</FieldLabel>
          <input id="hr-dob" type="date" className={INPUT_CLASS} value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
        </div>
        <div>
          <FieldLabel htmlFor="hr-chip">Microchip ID</FieldLabel>
          <input id="hr-chip" className={INPUT_CLASS} value={form.microchip} onChange={(e) => setForm({ ...form, microchip: e.target.value })} placeholder="15-digit ID number" />
        </div>
        <div>
          <FieldLabel htmlFor="hr-vet">Vet Clinic Name</FieldLabel>
          <input id="hr-vet" className={INPUT_CLASS} value={form.vetClinic} onChange={(e) => setForm({ ...form, vetClinic: e.target.value })} placeholder="Primary vet clinic" />
        </div>
        <div>
          <FieldLabel htmlFor="hr-phone">Clinic Phone</FieldLabel>
          <input id="hr-phone" className={INPUT_CLASS} value={form.vetPhone} onChange={(e) => setForm({ ...form, vetPhone: e.target.value })} placeholder="Emergency / desk phone" />
        </div>
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="hr-allergy">Known Allergies / Sensitivities</FieldLabel>
          <input id="hr-allergy" className={INPUT_CLASS} value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} placeholder="e.g. Chicken protein sensitivity, none noted" />
        </div>
        <div className="sm:col-span-2 lg:col-span-3">
          <FieldLabel htmlFor="hr-notes">Additional Care Notes</FieldLabel>
          <textarea id="hr-notes" rows={2} className={INPUT_CLASS} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Insurance policy #, spay/neuter status, special diet note..." />
        </div>
      </div>

      <ValidationAlert message={error} />

      <ToolActionButtons
        onCalculate={handleSave}
        onReset={() => setForm({ petName: '', species: 'Dog', breed: '', dob: '', microchip: '', vetClinic: '', vetPhone: '', allergies: '', notes: '' })}
        calculateLabel="Save Health Record"
        copyText={records.length ? summary : undefined}
      />

      {records.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E8BBE2] p-6 text-center text-sm text-[#6E536D]">
          No profiles saved yet. Records are stored privately in your browser only.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {records.map((rec) => (
            <div key={rec.id} className="rounded-3xl border border-[#EEDAF0] bg-white p-5 space-y-2 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-display text-lg font-bold text-[#581C4D]">{rec.petName}</h4>
                  <p className="text-xs text-[#6E536D]">{rec.species}{rec.breed ? ` · ${rec.breed}` : ''}</p>
                </div>
                <button type="button" onClick={() => setRecords((prev) => prev.filter((x) => x.id !== rec.id))} className="text-rose-600 hover:opacity-80 cursor-pointer" aria-label={`Delete ${rec.petName}`}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="text-xs text-[#241525] space-y-1 pt-2 border-t border-[#FCE7F3]">
                <div><span className="font-semibold text-[#6E536D]">DOB:</span> {rec.dob || '—'} · <span className="font-semibold text-[#6E536D]">Chip:</span> {rec.microchip || '—'}</div>
                <div><span className="font-semibold text-[#6E536D]">Vet:</span> {rec.vetClinic || '—'} {rec.vetPhone ? `(${rec.vetPhone})` : ''}</div>
                <div><span className="font-semibold text-[#6E536D]">Allergies:</span> {rec.allergies || 'None noted'}</div>
                {rec.notes && <div className="text-[#6E536D]">{rec.notes}</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      <EstimateDisclaimerBanner text="Local Privacy Note: Health records remain strictly in your device’s browser storage. Always carry official signed veterinary certificates for travel or boarding." />
    </div>
  );
}

// ============================================================================
// 2. PET VACCINATION TRACKER
// ============================================================================
interface VaccineEntry {
  id: string;
  vaccineName: string;
  dateGiven: string;
  nextDueDate: string;
  clinic: string;
}

const VAC_KEY = 'rajpetbox_vet_vaccines_v1';

export function PetVaccinationTracker() {
  const [petName, setPetName] = useState('Max');
  const [vaccineName, setVaccineName] = useState('');
  const [dateGiven, setDateGiven] = useState(() => new Date().toISOString().slice(0, 10));
  const [nextDueDate, setNextDueDate] = useState('');
  const [clinic, setClinic] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<VaccineEntry[]>(() => {
    try {
      const raw = localStorage.getItem(VAC_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(VAC_KEY, JSON.stringify(records));
    } catch {}
  }, [records]);

  const handleAdd = () => {
    if (!vaccineName.trim()) return setError('Enter the vaccine name from your veterinary certificate.');
    if (!nextDueDate) return setError('Enter the next due date provided by your veterinarian.');
    setError(null);
    setRecords((prev) => [...prev, { id: `vac-${Date.now()}`, vaccineName: vaccineName.trim(), dateGiven, nextDueDate, clinic: clinic.trim() || 'Vet certificate' }]);
    setVaccineName('');
    setNextDueDate('');
    setClinic('');
  };

  const sorted = [...records].sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate));
  const copyText = `Vaccination Log for ${petName} (RajPetBox)\n${sorted.map((r) => `- ${r.vaccineName} | Given: ${r.dateGiven} | Vet Due: ${r.nextDueDate} (${getVaccineDueStatus(r.nextDueDate).label})`).join('\n')}`;

  return (
    <div className="space-y-6">
      <EstimateDisclaimerBanner text="Veterinary Safety Rule: RajPetBox does NOT invent or prescribe vaccination schedules. Enter only vaccine names and due dates issued by your licensed veterinarian." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="vt-pet">Pet Name</FieldLabel>
          <input id="vt-pet" className={INPUT_CLASS} value={petName} onChange={(e) => setPetName(e.target.value)} />
        </div>
        <div>
          <FieldLabel htmlFor="vt-name">Vaccine Name (From Cert)</FieldLabel>
          <input id="vt-name" className={INPUT_CLASS} value={vaccineName} onChange={(e) => setVaccineName(e.target.value)} placeholder="e.g. Rabies (per cert)" />
        </div>
        <div>
          <FieldLabel htmlFor="vt-given">Date Given</FieldLabel>
          <input id="vt-given" type="date" className={INPUT_CLASS} value={dateGiven} onChange={(e) => setDateGiven(e.target.value)} />
        </div>
        <div>
          <FieldLabel htmlFor="vt-due">Next Due Date (Per Vet)</FieldLabel>
          <input id="vt-due" type="date" className={INPUT_CLASS} value={nextDueDate} onChange={(e) => setNextDueDate(e.target.value)} />
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="vt-clinic" hint="Optional">Clinic / Lot Note</FieldLabel>
        <input id="vt-clinic" className={INPUT_CLASS} value={clinic} onChange={(e) => setClinic(e.target.value)} placeholder="Clinic name or certificate number" />
      </div>

      <ValidationAlert message={error} />

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={handleAdd} className="mauve-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white cursor-pointer">
          <Plus className="h-4 w-4" />
          Add Vet Record
        </button>
        {sorted.length > 0 && <CopyResultButton text={copyText} label="Copy Vaccine Log" />}
        {sorted.length > 0 && (
          <button type="button" onClick={() => setRecords([])} className="text-xs font-semibold text-[#6E536D] hover:text-rose-600 cursor-pointer">
            Clear All
          </button>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E8BBE2] p-6 text-center text-sm text-[#6E536D]">
          No vaccines logged yet. Transcribe official records from your veterinarian above.
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((rec) => {
            const st = getVaccineDueStatus(rec.nextDueDate);
            return (
              <div key={rec.id} className="rounded-2xl border border-[#EEDAF0] bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-[#241525]">{rec.vaccineName}</div>
                  <div className="text-xs text-[#6E536D] tabular-nums">Given: {rec.dateGiven} · Vet Next Due: <strong className="text-[#581C4D]">{rec.nextDueDate}</strong> · {rec.clinic}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold ${st.status === 'overdue' ? 'text-rose-600' : st.status === 'due_soon' ? 'text-amber-700' : 'text-[#8B2F72]'}`}>
                    {st.label}
                  </span>
                  <button type="button" onClick={() => setRecords((prev) => prev.filter((x) => x.id !== rec.id))} className="text-rose-600 cursor-pointer" aria-label="Delete">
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
// 3. PET MEDICATION SCHEDULE PLANNER
// ============================================================================
interface MedEntry {
  id: string;
  petName: string;
  medName: string;
  instructions: string;
  withFood: string;
  times: string[];
  checked: string[];
}

const MED_KEY = 'rajpetbox_vet_meds_v1';

export function PetMedicationSchedulePlanner() {
  const [petName, setPetName] = useState('Bella');
  const [medName, setMedName] = useState('');
  const [instructions, setInstructions] = useState('');
  const [freq, setFreq] = useState<'once' | 'twice' | 'three_times' | 'every_6h'>('twice');
  const [startTime, setStartTime] = useState('08:00');
  const [withFood, setWithFood] = useState('Follow vet label');
  const [error, setError] = useState<string | null>(null);
  const [meds, setMeds] = useState<MedEntry[]>(() => {
    try {
      const raw = localStorage.getItem(MED_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(MED_KEY, JSON.stringify(meds));
    } catch {}
  }, [meds]);

  const handleAdd = () => {
    if (!medName.trim() || !instructions.trim()) {
      return setError('Enter both the medication name and exact instructions from your vet’s label.');
    }
    setError(null);
    setMeds((prev) => [
      ...prev,
      {
        id: `med-${Date.now()}`,
        petName: petName.trim() || 'My Pet',
        medName: medName.trim(),
        instructions: instructions.trim(),
        withFood,
        times: generateMedicationTimes(startTime, freq),
        checked: [],
      },
    ]);
    setMedName('');
    setInstructions('');
  };

  const toggleSlot = (id: string, slot: string) => {
    setMeds((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, checked: m.checked.includes(slot) ? m.checked.filter((x) => x !== slot) : [...m.checked, slot] }
          : m
      )
    );
  };

  const copyText = `Medication Timetable (RajPetBox)\n${meds.map((m) => `- ${m.petName}: ${m.medName} (${m.instructions}, ${m.withFood}) at ${m.times.join(', ')}`).join('\n')}`;

  return (
    <div className="space-y-6">
      <EstimateDisclaimerBanner text="Strict Medication Safety Notice: Never change prescribed doses or give human medication without veterinary approval. Copy exact wording from your prescription bottle." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="ms-pet">Pet Name</FieldLabel>
          <input id="ms-pet" className={INPUT_CLASS} value={petName} onChange={(e) => setPetName(e.target.value)} />
        </div>
        <div>
          <FieldLabel htmlFor="ms-name">Medication Name</FieldLabel>
          <input id="ms-name" className={INPUT_CLASS} value={medName} onChange={(e) => setMedName(e.target.value)} placeholder="From prescription label" />
        </div>
        <div>
          <FieldLabel htmlFor="ms-inst">Exact Vet Instructions</FieldLabel>
          <input id="ms-inst" className={INPUT_CLASS} value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Copy dose verbatim" />
        </div>
        <div>
          <FieldLabel htmlFor="ms-freq">Frequency</FieldLabel>
          <select id="ms-freq" className={INPUT_CLASS} value={freq} onChange={(e) => setFreq(e.target.value as typeof freq)}>
            <option value="once">Once daily (24h)</option>
            <option value="twice">Twice daily (12h)</option>
            <option value="three_times">3× daily (8h)</option>
            <option value="every_6h">4× daily (6h)</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="ms-time">First Dose Time</FieldLabel>
          <input id="ms-time" type="time" className={INPUT_CLASS} value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </div>
        <div>
          <FieldLabel htmlFor="ms-food">Meal Note</FieldLabel>
          <select id="ms-food" className={INPUT_CLASS} value={withFood} onChange={(e) => setWithFood(e.target.value)}>
            <option>Follow vet label</option>
            <option>Give with food</option>
            <option>Empty stomach (per vet)</option>
          </select>
        </div>
      </div>

      <ValidationAlert message={error} />

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={handleAdd} className="mauve-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white cursor-pointer">
          <Plus className="h-4 w-4" />
          Add Schedule
        </button>
        {meds.length > 0 && <CopyResultButton text={copyText} label="Copy Caregiver Sheet" />}
        {meds.length > 0 && (
          <button type="button" onClick={() => setMeds((prev) => prev.map((m) => ({ ...m, checked: [] })))} className="inline-flex items-center gap-1.5 rounded-full border border-[#EEDAF0] bg-white px-4 py-2.5 text-xs font-semibold text-[#581C4D] cursor-pointer">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Today
          </button>
        )}
      </div>

      {meds.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E8BBE2] p-6 text-center text-sm text-[#6E536D]">
          No active prescriptions listed yet.
        </div>
      ) : (
        <div className="space-y-3">
          {meds.map((m) => (
            <div key={m.id} className="rounded-3xl border border-[#EEDAF0] bg-white p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display font-bold text-[#581C4D]">{m.medName} <span className="text-sm font-normal text-[#6E536D]">· {m.petName}</span></div>
                  <div className="text-xs text-[#6E536D] mt-0.5">{m.instructions} · {m.withFood}</div>
                </div>
                <button type="button" onClick={() => setMeds((prev) => prev.filter((x) => x.id !== m.id))} className="text-rose-600 cursor-pointer" aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {m.times.map((t) => {
                  const done = m.checked.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleSlot(m.id, t)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tabular-nums cursor-pointer transition-colors ${
                        done ? 'bg-[#8B2F72] text-white' : 'bg-[#FDF2F8] border border-[#EEDAF0] text-[#581C4D] hover:border-[#8B2F72]'
                      }`}
                    >
                      {done ? <CheckSquare className="h-3.5 w-3.5" /> : <Square className="h-3.5 w-3.5" />}
                      {t} · {done ? 'Given' : 'Mark'}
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
// 4. PET SYMPTOM JOURNAL (NON-DIAGNOSTIC)
// ============================================================================
interface SymptomLog {
  id: string;
  date: string;
  area: string;
  level: 'Mild Note' | 'Moderate Change' | 'Vet Call Planned';
  note: string;
}

const SYM_KEY = 'rajpetbox_symptom_journal_v1';

export function PetSymptomJournal() {
  const [petName, setPetName] = useState('Milo');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [area, setArea] = useState('Appetite / Drinking');
  const [level, setLevel] = useState<SymptomLog['level']>('Mild Note');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<SymptomLog[]>(() => {
    try {
      const raw = localStorage.getItem(SYM_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(SYM_KEY, JSON.stringify(logs));
    } catch {}
  }, [logs]);

  const handleAdd = () => {
    if (!note.trim()) return setError('Write a brief factual observation before adding to the journal.');
    setError(null);
    setLogs((prev) => [{ id: `sym-${Date.now()}`, date, area, level, note: note.trim() }, ...prev]);
    setNote('');
  };

  const copyText = `Pet Observation Journal for ${petName} (RajPetBox)\n${logs.map((l) => `${l.date} [${l.area} · ${l.level}]: ${l.note}`).join('\n')}`;

  return (
    <div className="space-y-6">
      <EstimateDisclaimerBanner text="Non-Diagnostic Journal: This tool only organizes your factual notes for a licensed veterinarian. For breathing trouble, collapse, seizures, or repeated vomiting, seek emergency vet care immediately." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="sj-pet">Pet Name</FieldLabel>
          <input id="sj-pet" className={INPUT_CLASS} value={petName} onChange={(e) => setPetName(e.target.value)} />
        </div>
        <div>
          <FieldLabel htmlFor="sj-date">Date</FieldLabel>
          <input id="sj-date" type="date" className={INPUT_CLASS} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <FieldLabel htmlFor="sj-area">Category</FieldLabel>
          <select id="sj-area" className={INPUT_CLASS} value={area} onChange={(e) => setArea(e.target.value)}>
            <option>Appetite / Drinking</option>
            <option>Energy / Mobility</option>
            <option>Digestion / Litter Box</option>
            <option>Skin / Coat / Ears</option>
            <option>Sleep / Behavior</option>
            <option>Other Observation</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="sj-lvl">Personal Note Level</FieldLabel>
          <select id="sj-lvl" className={INPUT_CLASS} value={level} onChange={(e) => setLevel(e.target.value as SymptomLog['level'])}>
            <option value="Mild Note">Mild Note</option>
            <option value="Moderate Change">Moderate Change</option>
            <option value="Vet Call Planned">Vet Call Planned</option>
          </select>
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="sj-note">Factual Observation</FieldLabel>
        <textarea id="sj-note" rows={2} className={INPUT_CLASS} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Ate half of morning bowl, playful in the afternoon..." />
      </div>

      <ValidationAlert message={error} />

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={handleAdd} className="mauve-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white cursor-pointer">
          <Plus className="h-4 w-4" />
          Add Observation
        </button>
        {logs.length > 0 && <CopyResultButton text={copyText} label="Copy Journal for Vet" />}
        {logs.length > 0 && (
          <button type="button" onClick={() => setLogs([])} className="text-xs font-semibold text-[#6E536D] hover:text-rose-600 cursor-pointer">
            Clear All
          </button>
        )}
      </div>

      {logs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E8BBE2] p-6 text-center text-sm text-[#6E536D]">
          No observations logged yet.
        </div>
      ) : (
        <div className="space-y-2.5">
          {logs.map((l) => (
            <div key={l.id} className="rounded-2xl border border-[#EEDAF0] bg-white p-4 flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#8B2F72] tabular-nums">{l.date} · {l.area} · {l.level}</div>
                <p className="text-sm text-[#241525] mt-1">{l.note}</p>
              </div>
              <button type="button" onClick={() => setLogs((prev) => prev.filter((x) => x.id !== l.id))} className="text-rose-600 cursor-pointer" aria-label="Delete">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. PET VET VISIT PLANNER
// ============================================================================
const DEFAULT_VET_CHECKS = [
  'Bring official vaccination certificate & health folder',
  'Snap a clear photo of current food & treat calorie labels',
  'Pack current medication or supplement bottles',
  'Bring leash/harness or secured lined carrier',
  'Write down any recent weight, appetite or litter-box notes',
];

export function PetVetVisitPlanner() {
  const [clinic, setClinic] = useState('');
  const [visitDate, setVisitDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [reason, setReason] = useState('Annual Wellness Checkup');
  const [questionInput, setQuestionInput] = useState('');
  const [questions, setQuestions] = useState<string[]>([
    'Is my pet’s current body condition and daily calorie target ideal?',
    'Which preventive checks are due over the next 12 months?',
  ]);
  const [checked, setChecked] = useState<number[]>([]);

  const addQuestion = () => {
    if (!questionInput.trim()) return;
    setQuestions((prev) => [...prev, questionInput.trim()]);
    setQuestionInput('');
  };

  const toggleCheck = (idx: number) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const copyText = `Vet Visit Brief (RajPetBox)\nClinic: ${clinic || '—'} | Date: ${visitDate}\nReason: ${reason}\n\nQuestions:\n${questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}\n\nChecklist:\n${DEFAULT_VET_CHECKS.map((c, i) => `[${checked.includes(i) ? 'x' : ' '}] ${c}`).join('\n')}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel htmlFor="vv-clinic">Vet Clinic</FieldLabel>
          <input id="vv-clinic" className={INPUT_CLASS} value={clinic} onChange={(e) => setClinic(e.target.value)} placeholder="Clinic name" />
        </div>
        <div>
          <FieldLabel htmlFor="vv-date">Appointment Date</FieldLabel>
          <input id="vv-date" type="date" className={INPUT_CLASS} value={visitDate} onChange={(e) => setVisitDate(e.target.value)} />
        </div>
        <div>
          <FieldLabel htmlFor="vv-reason">Visit Reason</FieldLabel>
          <select id="vv-reason" className={INPUT_CLASS} value={reason} onChange={(e) => setReason(e.target.value)}>
            <option>Annual Wellness Checkup</option>
            <option>New Pet First Exam</option>
            <option>Booster / Preventive Visit</option>
            <option>Dental / Weight Check</option>
            <option>Specific Concern Follow-Up</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-3xl border border-[#EEDAF0] bg-white p-5 space-y-3">
          <h4 className="font-display text-sm font-bold text-[#581C4D]">Questions to Ask Your Vet</h4>
          <div className="flex gap-2">
            <input className={INPUT_CLASS} value={questionInput} onChange={(e) => setQuestionInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addQuestion()} placeholder="Add a question..." />
            <button type="button" onClick={addQuestion} className="mauve-pill-btn rounded-full px-4 py-2 text-xs font-bold text-white whitespace-nowrap cursor-pointer">Add</button>
          </div>
          <ul className="space-y-2 text-sm">
            {questions.map((q, i) => (
              <li key={i} className="flex items-start justify-between gap-2 rounded-xl bg-[#FDF2F8] px-3 py-2">
                <span>{q}</span>
                <button type="button" onClick={() => setQuestions((prev) => prev.filter((_, idx) => idx !== i))} className="text-rose-600 cursor-pointer shrink-0">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-[#EEDAF0] bg-white p-5 space-y-3">
          <h4 className="font-display text-sm font-bold text-[#581C4D]">Before You Leave Checklist</h4>
          <ul className="space-y-2">
            {DEFAULT_VET_CHECKS.map((item, i) => {
              const done = checked.includes(i);
              return (
                <li key={i}>
                  <button type="button" onClick={() => toggleCheck(i)} className="w-full text-left flex items-start gap-2.5 text-sm cursor-pointer">
                    {done ? <CheckSquare className="h-4 w-4 mt-0.5 text-[#8B2F72] shrink-0" /> : <Square className="h-4 w-4 mt-0.5 text-[#A64D91] shrink-0" />}
                    <span className={done ? 'line-through text-[#6E536D]' : 'text-[#241525]'}>{item}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <CopyResultButton text={copyText} label="Copy Vet Visit Brief" />
    </div>
  );
}
