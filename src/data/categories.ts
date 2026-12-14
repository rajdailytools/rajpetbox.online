export type CategorySlug =
  | 'dog-care'
  | 'cat-care'
  | 'pet-health'
  | 'pet-nutrition'
  | 'pet-growth'
  | 'pet-expenses'
  | 'pet-planning'
  | 'pet-travel';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  icon:
    | 'dog'
    | 'cat'
    | 'heart-pulse'
    | 'utensils'
    | 'trending-up'
    | 'wallet'
    | 'calendar-check'
    | 'luggage';
  seoTitle: string;
  seoDescription: string;
  status: 'published';
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'dog-care',
    name: 'Dog Care',
    shortName: 'Dog Care',
    description: 'Age conversion, daily calories, portion sizing, and puppy growth calculators built for dogs of every size.',
    intro:
      'Explore dedicated dog care calculators and trackers designed for small, medium, large, and giant breeds. Every result runs locally in your browser to support smarter daily routines alongside regular veterinary care.',
    icon: 'dog',
    seoTitle: 'Dog Care Calculators & Tools | RajPetBox',
    seoDescription:
      'Free dog care calculators including dog age converter, daily calorie estimator, dog food quantity calculator, and puppy growth tracker on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'cat-care',
    name: 'Cat Care',
    shortName: 'Cat Care',
    description: 'Feline life-stage calculators, calorie targets, wet/dry portion planners, and kitten growth tracking.',
    intro:
      'Discover practical feline calculators tailored for indoor and active cats. Estimate human-equivalent cat age, daily energy requirements, mixed wet-and-dry feeding portions, and kitten growth milestones.',
    icon: 'cat',
    seoTitle: 'Cat Care Calculators & Tools | RajPetBox',
    seoDescription:
      'Free cat care tools including cat age calculator, cat daily calorie calculator, cat food quantity calculator, and kitten growth tracker on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-health',
    name: 'Pet Health',
    shortName: 'Pet Health',
    description: 'Body condition estimates, daily hydration targets, weight logs, and vet-guided vaccination & medication logs.',
    intro:
      'Keep clear, organized observations of your companion’s wellness. Our pet health estimators and record planners help you prepare better notes for veterinary visits without replacing professional medical advice.',
    icon: 'heart-pulse',
    seoTitle: 'Pet Health Estimators & Wellness Trackers | RajPetBox',
    seoDescription:
      'Estimate pet body condition, daily water intake, track longitudinal weight changes, and organize vet-prescribed vaccine and medication schedules.',
    status: 'published',
  },
  {
    slug: 'pet-nutrition',
    name: 'Pet Nutrition',
    shortName: 'Pet Nutrition',
    description: 'Calorie calculators, food-label portion converters, hydration estimates, and daily feeding schedules.',
    intro:
      'Turn food bag nutrition labels into accurate daily and per-meal portions. Calculate estimated Resting Energy Requirement (RER), Daily Energy Requirement (DER), and balanced meal timings for dogs and cats.',
    icon: 'utensils',
    seoTitle: 'Pet Nutrition & Feeding Calculators | RajPetBox',
    seoDescription:
      'Calculate dog and cat daily calorie needs, convert food label calories to cups and grams, estimate water intake, and build daily feeding schedules.',
    status: 'published',
  },
  {
    slug: 'pet-growth',
    name: 'Pet Growth',
    shortName: 'Pet Growth',
    description: 'Track puppy and kitten developmental milestones, adult weight estimates, and ongoing weight trends.',
    intro:
      'Monitor healthy weight development from early puppyhood and kittenhood into adult life. Record dated weigh-ins directly in your browser and visualize steady progress over time.',
    icon: 'trending-up',
    seoTitle: 'Pet Growth & Weight Tracking Tools | RajPetBox',
    seoDescription:
      'Free puppy growth tracker, kitten growth tracker, and pet weight log with interactive charts and local browser storage on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-expenses',
    name: 'Pet Expenses',
    shortName: 'Pet Expenses',
    description: 'Plan monthly pet budgets, annual care sinking funds, and complete Day-1 pet adoption costs.',
    intro:
      'Responsible pet ownership includes clear financial planning. Estimate recurring monthly expenses, annual veterinary and grooming budgets, and realistic upfront adoption costs across multiple currencies.',
    icon: 'wallet',
    seoTitle: 'Pet Expense & Adoption Budget Calculators | RajPetBox',
    seoDescription:
      'Plan monthly pet expenses, annual pet care costs, and first-year pet adoption budgets with RajPetBox free financial planning calculators.',
    status: 'published',
  },
  {
    slug: 'pet-planning',
    name: 'Pet Planning',
    shortName: 'Pet Planning',
    description: 'Structured daily feeding timetables, vet-recorded vaccine calendars, and medication administration logs.',
    intro:
      'Stay organized every day with client-side planners for meal schedules, veterinarian-recorded vaccine due dates, and caregiver-ready medication administration reminders.',
    icon: 'calendar-check',
    seoTitle: 'Pet Care Planners & Schedule Organizers | RajPetBox',
    seoDescription:
      'Organize daily pet feeding schedules, log veterinarian vaccine due dates, and manage vet-prescribed medication reminders locally in your browser.',
    status: 'published',
  },
  {
    slug: 'pet-travel',
    name: 'Pet Travel',
    shortName: 'Pet Travel',
    description: 'Customized packing lists and preparation checklists for road trips, flights, and overnight stays with pets.',
    intro:
      'Prepare calmly for every journey with tailored pet travel checklists. Adapt your packing list by species, transport mode, trip length, climate, and comfort or medication needs.',
    icon: 'luggage',
    seoTitle: 'Pet Travel Checklist & Trip Planning Tools | RajPetBox',
    seoDescription:
      'Generate tailored dog and cat travel checklists for car road trips, flights, and hotel stays with interactive packing progress on RajPetBox.',
    status: 'published',
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
