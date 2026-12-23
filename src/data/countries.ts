import type { CurrencyCode, WeightUnit } from '../utils/petCalculations.ts';

export interface CountryMeta {
  slug: string;
  name: string;
  flag: string;
  currency: CurrencyCode;
  currencySymbol: string;
  weightUnit: WeightUnit;
  volumeUnit: 'mL' | 'fl oz';
  region: string;
  shortNote: string;
  seoTitle: string;
  seoDescription: string;
}

export const COUNTRIES: CountryMeta[] = [
  {
    slug: 'india',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'South Asia',
    shortNote: 'Uses INR (₹), kilograms (kg), and milliliters (mL) for everyday pet budgets and nutrition estimates.',
    seoTitle: 'Pet Care Tools for India (INR & kg) | RajPetBox',
    seoDescription: 'Free pet care calculators, feeding planners and budget tools localized for India using INR (₹) and metric kg/mL units.',
  },
  {
    slug: 'usa',
    name: 'USA',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    weightUnit: 'lb',
    volumeUnit: 'fl oz',
    region: 'North America',
    shortNote: 'Uses USD ($), pounds (lb), and US fluid ounces (fl oz) for everyday pet cost and calorie planning.',
    seoTitle: 'Pet Care Tools for USA (USD & lb) | RajPetBox',
    seoDescription: 'Free dog, cat and small pet calculators localized for the United States using USD ($), pounds (lb) and fl oz units.',
  },
  {
    slug: 'uk',
    name: 'UK',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'Europe',
    shortNote: 'Uses GBP (£), kilograms (kg), and milliliters (mL) across RajPetBox cost and portion planners.',
    seoTitle: 'Pet Care Tools for UK (GBP & kg) | RajPetBox',
    seoDescription: 'Free pet care calculators, food planners and cost estimators localized for the United Kingdom with GBP (£) and kg units.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'C$',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'North America',
    shortNote: 'Uses CAD (C$), kilograms (kg), and milliliters (mL) for convenient Canadian pet ownership planning.',
    seoTitle: 'Pet Care Tools for Canada (CAD & kg) | RajPetBox',
    seoDescription: 'Free interactive pet calculators and planners localized for Canada using CAD (C$) and metric units.',
  },
  {
    slug: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'A$',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'Oceania',
    shortNote: 'Uses AUD (A$), kilograms (kg), and milliliters (mL) across budgeting, hydration, and food calculators.',
    seoTitle: 'Pet Care Tools for Australia (AUD & kg) | RajPetBox',
    seoDescription: 'Free pet care tools and budget calculators localized for Australia with AUD (A$) and metric kg/mL units.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    currency: 'EUR',
    currencySymbol: '€',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'Europe',
    shortNote: 'Uses EUR (€), kilograms (kg), and milliliters (mL) for pet care cost and feeding estimates.',
    seoTitle: 'Pet Care Tools for Germany (EUR & kg) | RajPetBox',
    seoDescription: 'Free dog, cat and pet care calculators localized for Germany with EUR (€) and metric units.',
  },
  {
    slug: 'france',
    name: 'France',
    flag: '🇫🇷',
    currency: 'EUR',
    currencySymbol: '€',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'Europe',
    shortNote: 'Uses EUR (€), kilograms (kg), and milliliters (mL) across RajPetBox planning utilities.',
    seoTitle: 'Pet Care Tools for France (EUR & kg) | RajPetBox',
    seoDescription: 'Free pet care calculators and planners localized for France using EUR (€) and metric units.',
  },
  {
    slug: 'uae',
    name: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    currencySymbol: 'AED ',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'Middle East',
    shortNote: 'Uses AED, kilograms (kg), and milliliters (mL) for pet budgeting, hydration, and daily care planning.',
    seoTitle: 'Pet Care Tools for UAE (AED & kg) | RajPetBox',
    seoDescription: 'Free pet care calculators and planners localized for the United Arab Emirates with AED and metric units.',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    currencySymbol: 'S$',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'Southeast Asia',
    shortNote: 'Uses SGD (S$), kilograms (kg), and milliliters (mL) across RajPetBox budgeting and care tools.',
    seoTitle: 'Pet Care Tools for Singapore (SGD & kg) | RajPetBox',
    seoDescription: 'Free interactive pet calculators and planners localized for Singapore with SGD (S$) and metric units.',
  },
  {
    slug: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    currency: 'JPY',
    currencySymbol: '¥',
    weightUnit: 'kg',
    volumeUnit: 'mL',
    region: 'East Asia',
    shortNote: 'Uses JPY (¥), kilograms (kg), and milliliters (mL) for pet budget and nutrition estimates.',
    seoTitle: 'Pet Care Tools for Japan (JPY & kg) | RajPetBox',
    seoDescription: 'Free pet care calculators, growth trackers and cost planners localized for Japan using JPY (¥) and metric units.',
  },
];

export function getCountryBySlug(slug: string): CountryMeta | undefined {
  return COUNTRIES.find((c) => c.slug === slug.toLowerCase());
}

export const REMEMBERED_COUNTRY_KEY = 'rajpetbox_country_pref';

export function getRememberedCountry(): CountryMeta | undefined {
  try {
    const slug = localStorage.getItem(REMEMBERED_COUNTRY_KEY);
    if (!slug) return undefined;
    return getCountryBySlug(slug);
  } catch {
    return undefined;
  }
}

export function setRememberedCountry(slug: string | null): void {
  try {
    if (!slug) {
      localStorage.removeItem(REMEMBERED_COUNTRY_KEY);
    } else {
      localStorage.setItem(REMEMBERED_COUNTRY_KEY, slug);
    }
  } catch {}
}
