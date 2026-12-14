import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Calculator, AlertCircle, ShieldAlert } from 'lucide-react';

export function CopyResultButton({ text, label = 'Copy Result' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] px-4 py-2 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] hover:border-[#047857] dark:hover:border-[#2DD4BF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[#047857] dark:text-[#2DD4BF]" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[#64756E] dark:text-[#9AB5AC]" />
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
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#059669] dark:hover:bg-[#047857] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Calculator className="h-4 w-4" />
        <span>{calculateLabel}</span>
      </button>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] hover:bg-[#F5FAF8] dark:hover:bg-[#14332B] px-4 py-3 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RotateCcw className="h-4 w-4 text-[#64756E] dark:text-[#9AB5AC]" />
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
      className="flex items-start gap-2.5 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 text-sm text-amber-900 dark:text-amber-200"
    >
      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-amber-700 dark:text-amber-300" />
      <span>{message}</span>
    </div>
  );
}

export function EstimateDisclaimerBanner({ text }: { text?: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-[#E9D5A3]/70 dark:border-[#E9D5A3]/30 bg-[#FFFDF5] dark:bg-[#142D26] px-4 py-3 text-xs leading-relaxed text-[#4F5D57] dark:text-[#B8D0C8]">
      <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-[#9A742B] dark:text-[#E9D5A3]" />
      <span>
        {text ||
          'Estimate Only: Results are educational calculations and do not diagnose conditions, prescribe treatment, or replace advice from a licensed veterinarian.'}
      </span>
    </div>
  );
}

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
      <label
        htmlFor={htmlFor}
        className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]"
      >
        {children}
      </label>
      {hint && (
        <span className="text-xs text-[#64756E] dark:text-[#9AB5AC]">{hint}</span>
      )}
    </div>
  );
}

export const INPUT_CLASS =
  'w-full rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#091A16] px-4 py-2.5 text-sm text-[#16332B] dark:text-[#ECFDF5] placeholder:text-[#64756E]/60 focus:border-[#047857] dark:focus:border-[#2DD4BF] focus:outline-none transition-colors tabular-nums';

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
      className={`rounded-2xl p-4 border ${
        accent
          ? 'bg-[#047857] dark:bg-[#064E3B] border-[#047857] dark:border-[#0F6D54] text-white'
          : 'bg-[#F5FAF8] dark:bg-[#091A16] border-[#DCEAE4] dark:border-[#1E4439] text-[#16332B] dark:text-[#ECFDF5]'
      }`}
    >
      <div
        className={`text-xs font-medium ${
          accent ? 'text-[#A7F3D0]' : 'text-[#64756E] dark:text-[#9AB5AC]'
        }`}
      >
        {label}
      </div>
      <div className="mt-1 font-display text-2xl font-bold tracking-tight tabular-nums">
        {value}
      </div>
      {subtext && (
        <div
          className={`mt-1 text-xs ${
            accent ? 'text-white/85' : 'text-[#64756E] dark:text-[#9AB5AC]'
          }`}
        >
          {subtext}
        </div>
      )}
    </div>
  );
}

export interface SimpleChartPoint {
  label: string;
  value: number;
}

export function WeightTrendChart({
  points,
  unit,
  targetValue,
}: {
  points: SimpleChartPoint[];
  unit: string;
  targetValue?: number | null;
}) {
  if (points.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#DCEAE4] dark:border-[#1E4439] p-6 text-center text-sm text-[#64756E] dark:text-[#9AB5AC]">
        Add weigh-in entries to plot a visual growth or weight trend chart.
      </div>
    );
  }

  const width = 560;
  const height = 200;
  const padX = 44;
  const padY = 24;

  const allValues = points.map((p) => p.value);
  if (targetValue && targetValue > 0) allValues.push(targetValue);
  const minVal = Math.min(...allValues) * 0.9;
  const maxVal = Math.max(...allValues) * 1.1 || 1;
  const span = maxVal - minVal || 1;

  const coords = points.map((p, i) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (i / (points.length - 1)) * (width - padX * 2);
    const y = height - padY - ((p.value - minVal) / span) * (height - padY * 2);
    return { ...p, x, y };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const targetY =
    targetValue && targetValue > 0
      ? height - padY - ((targetValue - minVal) / span) * (height - padY * 2)
      : null;

  return (
    <div className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#091A16] p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-[#16332B] dark:text-[#ECFDF5]">
          Trend Visualization ({unit})
        </span>
        <span className="text-xs text-[#64756E] dark:text-[#9AB5AC] tabular-nums">
          {points.length} {points.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-48 min-w-[300px]"
          role="img"
          aria-label="Weight trend chart"
        >
          {/* Horizontal grid lines */}
          {[0, 0.5, 1].map((ratio, idx) => {
            const y = height - padY - ratio * (height - padY * 2);
            const val = minVal + ratio * span;
            return (
              <g key={idx}>
                <line
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="currentColor"
                  className="text-[#DCEAE4] dark:text-[#1E4439]"
                  strokeDasharray="4 4"
                />
                <text
                  x={padX - 6}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#64756E] dark:fill-[#9AB5AC] text-[10px] font-mono"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Optional target reference line */}
          {targetY !== null && targetValue && (
            <g>
              <line
                x1={padX}
                y1={targetY}
                x2={width - padX}
                y2={targetY}
                stroke="#B89347"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <text
                x={width - padX}
                y={targetY - 6}
                textAnchor="end"
                className="fill-[#9A742B] dark:fill-[#E9D5A3] text-[10px] font-medium"
              >
                Target: {targetValue} {unit}
              </text>
            </g>
          )}

          {coords.length > 1 && (
            <polyline
              fill="none"
              stroke="#047857"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polyline}
            />
          )}

          {coords.map((c, idx) => (
            <g key={idx}>
              <circle
                cx={c.x}
                cy={c.y}
                r="4.5"
                className="fill-[#2DD4BF] stroke-[#047857] dark:stroke-[#ECFDF5]"
                strokeWidth="2"
              />
              <text
                x={c.x}
                y={height - 6}
                textAnchor="middle"
                className="fill-[#64756E] dark:fill-[#9AB5AC] text-[10px]"
              >
                {c.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
