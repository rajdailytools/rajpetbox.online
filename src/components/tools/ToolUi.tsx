import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Calculator, AlertCircle, ShieldAlert } from 'lucide-react';

export const INPUT_CLASS =
  'w-full rounded-2xl border border-[#EEDAF0] bg-white px-4 py-2.5 text-sm text-[#241525] placeholder:text-[#6E536D]/60 focus:border-[#8B2F72] focus:outline-none focus:ring-2 focus:ring-[#FCE7F3] transition-all tabular-nums';

export function FieldLabel({
  htmlFor,
  children,
  hint,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-2 mb-1.5">
      <label htmlFor={htmlFor} className="text-xs sm:text-sm font-bold text-[#241525]">
        {children}
      </label>
      {hint && <span className="text-[11px] text-[#6E536D]">{hint}</span>}
    </div>
  );
}

export function CopyResultButton({ text, label = 'Copy Summary' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-full border border-[#EEDAF0] bg-white hover:bg-[#FDF2F8] px-4 py-2.5 text-sm font-semibold text-[#581C4D] transition-all whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[#8B2F72]" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[#8B2F72]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function ToolActionButtons({
  onCalculate,
  onReset,
  calculateLabel = 'Calculate',
  copyText,
}: {
  onCalculate: () => void;
  onReset: () => void;
  calculateLabel?: string;
  copyText?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        onClick={onCalculate}
        className="mauve-pill-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Calculator className="h-4 w-4" />
        <span>{calculateLabel}</span>
      </button>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EEDAF0] bg-white hover:bg-[#F3E8FF]/60 px-5 py-3 text-sm font-semibold text-[#581C4D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RotateCcw className="h-4 w-4 text-[#8B2F72]" />
        <span>Reset</span>
      </button>
      {copyText && <CopyResultButton text={copyText} />}
    </div>
  );
}

export function ValidationAlert({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
    >
      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-rose-600" />
      <span>{message}</span>
    </div>
  );
}

export function EstimateDisclaimerBanner({ text }: { text?: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-2xl border border-[#EEDAF0] bg-gradient-to-r from-[#FDF2F8] to-[#F3E8FF]/70 px-4 py-3 text-xs leading-relaxed text-[#581C4D]">
      <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-[#8B2F72]" />
      <span>
        {text ||
          'Estimate Only: Health, nutrition, age and weight calculations are educational estimates and never replace professional veterinary advice or diagnosis.'}
      </span>
    </div>
  );
}

export function ResultMetricCard({
  label,
  value,
  subtext,
  accent = false,
}: {
  label: string;
  value: string;
  subtext?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl p-4 sm:p-5 border transition-all ${
        accent
          ? 'bg-gradient-to-br from-[#8B2F72] via-[#7A2663] to-[#581C4D] border-[#8B2F72] text-white shadow-[0_8px_22px_rgba(139,47,114,0.25)]'
          : 'bg-gradient-to-br from-[#FFFAFD] to-[#F3E8FF]/45 border-[#EEDAF0] text-[#241525]'
      }`}
    >
      <div className={`text-xs font-semibold ${accent ? 'text-[#FCE7F3]' : 'text-[#6E536D]'}`}>
        {label}
      </div>
      <div className="mt-1 font-display text-2xl font-extrabold tracking-tight tabular-nums">
        {value}
      </div>
      {subtext && (
        <div className={`mt-1 text-xs ${accent ? 'text-white/85' : 'text-[#6E536D]'}`}>
          {subtext}
        </div>
      )}
    </div>
  );
}

export function WeightTrendChart({
  points,
  unit,
  targetValue,
}: {
  points: Array<{ label: string; value: number }>;
  unit: string;
  targetValue?: number | null;
}) {
  if (points.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#E8BBE2] bg-[#FFFAFD] p-6 text-center text-sm text-[#6E536D]">
        Add weigh-in entries to plot a visual trend chart.
      </div>
    );
  }
  const width = 560;
  const height = 190;
  const padX = 44;
  const padY = 22;
  const allVals = points.map((p) => p.value);
  if (targetValue && targetValue > 0) allVals.push(targetValue);
  const minVal = Math.min(...allVals) * 0.9;
  const maxVal = Math.max(...allVals) * 1.1 || 1;
  const span = maxVal - minVal || 1;

  const coords = points.map((p, i) => ({
    ...p,
    x: points.length === 1 ? width / 2 : padX + (i / (points.length - 1)) * (width - padX * 2),
    y: height - padY - ((p.value - minVal) / span) * (height - padY * 2),
  }));

  const targetY =
    targetValue && targetValue > 0
      ? height - padY - ((targetValue - minVal) / span) * (height - padY * 2)
      : null;

  return (
    <div className="rounded-3xl border border-[#EEDAF0] bg-white p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#581C4D]">Trend Chart ({unit})</span>
        <span className="text-xs text-[#6E536D] tabular-nums">{points.length} entries</span>
      </div>
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 min-w-[280px]" role="img" aria-label="Weight trend chart">
          {[0, 0.5, 1].map((ratio, idx) => {
            const y = height - padY - ratio * (height - padY * 2);
            return (
              <g key={idx}>
                <line x1={padX} y1={y} x2={width - padX} y2={y} stroke="#F3E8FF" strokeDasharray="4 4" />
                <text x={padX - 6} y={y + 4} textAnchor="end" className="fill-[#6E536D] text-[10px] font-mono">
                  {(minVal + ratio * span).toFixed(1)}
                </text>
              </g>
            );
          })}
          {targetY !== null && targetValue && (
            <g>
              <line x1={padX} y1={targetY} x2={width - padX} y2={targetY} stroke="#A64D91" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x={width - padX} y={targetY - 6} textAnchor="end" className="fill-[#8B2F72] text-[10px] font-semibold">
                Target: {targetValue} {unit}
              </text>
            </g>
          )}
          {coords.length > 1 && (
            <polyline
              fill="none"
              stroke="#8B2F72"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={coords.map((c) => `${c.x},${c.y}`).join(' ')}
            />
          )}
          {coords.map((c, idx) => (
            <g key={idx}>
              <circle cx={c.x} cy={c.y} r="5" fill="#FCE7F3" stroke="#8B2F72" strokeWidth="2.5" />
              <text x={c.x} y={height - 6} textAnchor="middle" className="fill-[#6E536D] text-[10px]">
                {c.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
