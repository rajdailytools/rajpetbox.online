import React from 'react';
import {
  Dog,
  Cat,
  Activity,
  Flame,
  Droplets,
  Utensils,
  UtensilsCrossed,
  Clock,
  TrendingUp,
  Sparkles,
  Scale,
  Wallet,
  Calculator,
  Home,
  ShieldCheck,
  Pill,
  Luggage,
  HeartPulse,
  CalendarCheck,
  PawPrint,
} from 'lucide-react';

export function BrandLogoMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims =
    size === 'sm' ? 'h-8 w-8 rounded-lg' : size === 'lg' ? 'h-11 w-11 rounded-2xl' : 'h-9 w-9 rounded-xl';
  return (
    <span
      className={`${dims} inline-flex items-center justify-center bg-gradient-to-br from-[#047857] to-[#064E3B] text-white shadow-sm shrink-0 relative overflow-hidden`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
        {/* Stylized Pet Care Toolbox matching RajToolBox emblem geometry */}
        <path
          d="M12 9V7.5C12 6.67 12.67 6 13.5 6H18.5C19.33 6 20 6.67 20 7.5V9"
          stroke="#E9D5A3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="5.5"
          y="9.5"
          width="21"
          height="16.5"
          rx="4"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
        {/* Clean Paw emblem centered inside the box */}
        <circle cx="12.2" cy="15.3" r="1.35" fill="#047857" />
        <circle cx="16" cy="13.9" r="1.45" fill="#047857" />
        <circle cx="19.8" cy="15.3" r="1.35" fill="#047857" />
        <path
          d="M16 17.2C14.1 17.2 12.6 18.7 12.6 20.3C12.6 21.4 13.5 22 14.5 22C15.1 22 15.5 21.8 16 21.8C16.5 21.8 16.9 22 17.5 22C18.5 22 19.4 21.4 19.4 20.3C19.4 18.7 17.9 17.2 16 17.2Z"
          fill="#064E3B"
        />
        <rect x="13" y="9" width="6" height="2" rx="1" fill="#E9D5A3" />
      </svg>
    </span>
  );
}

export function BrandWordmark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const textClass =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg sm:text-xl';
  return (
    <span className={`font-display font-extrabold tracking-tight whitespace-nowrap shrink-0 ${textClass}`}>
      <span className="text-[#16332B] dark:text-[#ECFDF5]">Raj</span>
      <span className="text-[#047857] dark:text-[#2DD4BF]">PetBox</span>
    </span>
  );
}

export function PetIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'dog':
      return <Dog className={className} />;
    case 'cat':
      return <Cat className={className} />;
    case 'activity':
      return <Activity className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'droplets':
      return <Droplets className={className} />;
    case 'utensils':
      return <Utensils className={className} />;
    case 'utensils-crossed':
      return <UtensilsCrossed className={className} />;
    case 'clock':
      return <Clock className={className} />;
    case 'trending-up':
      return <TrendingUp className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'shield-check':
      return <ShieldCheck className={className} />;
    case 'pill':
      return <Pill className={className} />;
    case 'luggage':
      return <Luggage className={className} />;
    case 'heart-pulse':
      return <HeartPulse className={className} />;
    case 'calendar-check':
      return <CalendarCheck className={className} />;
    default:
      return <PawPrint className={className} />;
  }
}
