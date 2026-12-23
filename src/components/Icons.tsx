import React from 'react';
import {
  Activity,
  Baby,
  Bath,
  Bone,
  Calculator,
  CalendarClock,
  Cat,
  ClipboardList,
  Clock,
  Cookie,
  Dog,
  Droplets,
  Dumbbell,
  Flame,
  Footprints,
  Heart,
  HeartPulse,
  Home,
  Luggage,
  NotebookPen,
  PawPrint,
  Pill,
  Rabbit,
  Receipt,
  Scale,
  Scissors,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Target,
  Utensils,
  Wallet,
} from 'lucide-react';

export function BrandLogoMark({
  size = 38,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rpbMauveGrad" x1="8" y1="6" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A64D91" />
          <stop offset="52%" stopColor="#8B2F72" />
          <stop offset="100%" stopColor="#581C4D" />
        </linearGradient>
      </defs>
      {/* Cute rounded paw emblem matching reference mauve aesthetic */}
      <ellipse cx="14" cy="18" rx="4.5" ry="6" transform="rotate(-18 14 18)" fill="url(#rpbMauveGrad)" />
      <ellipse cx="21.5" cy="11.5" rx="4.4" ry="6" transform="rotate(-5 21.5 11.5)" fill="url(#rpbMauveGrad)" />
      <ellipse cx="30" cy="13" rx="4.3" ry="5.8" transform="rotate(10 30 13)" fill="url(#rpbMauveGrad)" />
      <ellipse cx="36" cy="21" rx="4.2" ry="5.5" transform="rotate(26 36 21)" fill="url(#rpbMauveGrad)" />
      <path
        d="M24.2 21.5C18.6 21.5 13 26.8 13.5 32.8C13.9 37.3 17.6 39.2 20.8 38.4C22.4 38 23.3 37.2 24.4 37.2C25.5 37.2 26.4 38 28.2 38.4C31.3 39.1 35 37 35.1 32.3C35.2 26.5 29.9 21.5 24.2 21.5Z"
        fill="url(#rpbMauveGrad)"
      />
      <path
        d="M24.2 27.6C23.5 26.4 21.8 25.9 20.5 26.8C19.3 27.7 19.3 29.6 20.5 30.8L24.2 34.1L27.9 30.8C29.1 29.6 29.1 27.7 27.9 26.8C26.6 25.9 24.9 26.4 24.2 27.6Z"
        fill="#FCE7F3"
        fillOpacity="0.92"
      />
    </svg>
  );
}

export function BrandWordmark({
  compact = false,
  className = '',
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex flex-col items-start leading-none ${className}`}>
      <span
        className={`font-display font-extrabold tracking-tight text-[#581C4D] ${
          compact ? 'text-[1.12rem] sm:text-xl' : 'text-[1.22rem] sm:text-[1.45rem]'
        }`}
      >
        Raj<span className="text-[#8B2F72]">Pet</span>Box
      </span>
      {!compact && (
        <span className="hidden sm:block text-[9.5px] font-bold tracking-[0.14em] uppercase text-[#8B2F72]/80 mt-0.5 whitespace-nowrap">
          Smart Pet Care. Happier Pets.
        </span>
      )}
    </span>
  );
}

export function PetIcon({
  name,
  className = 'w-5 h-5',
  strokeWidth = 2,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const props = { className, strokeWidth, 'aria-hidden': true as const };

  switch (name) {
    case 'dog':
      return <Dog {...props} />;
    case 'cat':
      return <Cat {...props} />;
    case 'rabbit':
      return <Rabbit {...props} />;
    case 'heart-pulse':
      return <HeartPulse {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'utensils':
      return <Utensils {...props} />;
    case 'calendar-clock':
      return <CalendarClock {...props} />;
    case 'scissors':
      return <Scissors {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'footprints':
      return <Footprints {...props} />;
    case 'baby':
      return <Baby {...props} />;
    case 'wallet':
      return <Wallet {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'clipboard-list':
      return <ClipboardList {...props} />;
    case 'pill':
      return <Pill {...props} />;
    case 'notebook-pen':
      return <NotebookPen {...props} />;
    case 'stethoscope':
      return <Stethoscope {...props} />;
    case 'bone':
      return <Bone {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'receipt':
      return <Receipt {...props} />;
    case 'droplets':
      return <Droplets {...props} />;
    case 'cookie':
      return <Cookie {...props} />;
    case 'bath':
      return <Bath {...props} />;
    case 'dumbbell':
      return <Dumbbell {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'calculator':
      return <Calculator {...props} />;
    case 'shield-plus':
      return <ShieldPlus {...props} />;
    case 'luggage':
      return <Luggage {...props} />;
    case 'paw-print':
    default:
      return <PawPrint {...props} />;
  }
}
