export type CategorySlug =
  | 'dog-care-tools'
  | 'cat-care-tools'
  | 'small-pet-care-tools'
  | 'pet-health-calculators'
  | 'pet-weight-growth-tools'
  | 'pet-age-calculators'
  | 'pet-food-nutrition-tools'
  | 'feeding-schedule-tools'
  | 'pet-grooming-tools'
  | 'vaccination-care-trackers'
  | 'pet-exercise-activity-tools'
  | 'pet-pregnancy-breeding-calculators'
  | 'pet-cost-budget-calculators'
  | 'pet-adoption-planning-tools'
  | 'pet-records-management-tools';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  icon: string;
  image?: string;
  accentGradient: string;
  seoTitle: string;
  seoDescription: string;
  status: 'published';
}

export const DOG_CIRCULAR_IMG = '/src/assets/images/dog_3d_circular_1797991429677.jpg';
export const CAT_CIRCULAR_IMG = '/src/assets/images/cat_3d_circular_1797991417138.jpg';
export const RABBIT_CIRCULAR_IMG = '/src/assets/images/rabbit_3d_circular_1797991418326.jpg';
export const BOWL_CIRCULAR_IMG = '/src/assets/images/bowl_3d_diet_1797991419508.jpg';

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'dog-care-tools',
    name: 'Dog Care Tools',
    shortName: 'Dog Tools',
    description: 'Age, food, weight, pregnancy and daily walking tools crafted for dogs.',
    intro: 'Explore all circular-card dog care calculators, trackers and planners built for puppies, adults and senior dogs.',
    icon: 'dog',
    image: DOG_CIRCULAR_IMG,
    accentGradient: 'from-[#FCE7F3] to-[#F3E8FF]',
    seoTitle: 'Dog Care Tools – Calculators & Planners | RajPetBox',
    seoDescription: 'Free dog age, food quantity, weight tracker, pregnancy timeline and walking planner tools on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'cat-care-tools',
    name: 'Cat Care Tools',
    shortName: 'Cat Tools',
    description: 'Feline age, food, weight, litter cost and daily care planners.',
    intro: 'Practical indoor and outdoor feline tools to estimate life stage, portions, litter expenses and enrichment routines.',
    icon: 'cat',
    image: CAT_CIRCULAR_IMG,
    accentGradient: 'from-[#F3E8FF] to-[#FCE7F3]',
    seoTitle: 'Cat Care Tools – Feline Calculators & Planners | RajPetBox',
    seoDescription: 'Free cat age, food portion, weight tracker, litter cost and daily cat care planners on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'small-pet-care-tools',
    name: 'Small Pet Care Tools',
    shortName: 'Small Pet Tools',
    description: 'Helpful planners, trackers and budget tools for rabbits, birds and small pets.',
    intro: 'Keep feeding timetables, vet checkups, hydration checks, grooming schedules and monthly care budgets organized for rabbits, guinea pigs, birds and other companion pets.',
    icon: 'rabbit',
    image: RABBIT_CIRCULAR_IMG,
    accentGradient: 'from-[#FCE7F3] to-[#FFF1F7]',
    seoTitle: 'Small Pet Care Tools – Planners & Trackers | RajPetBox',
    seoDescription: 'Organize care routines, feeding schedules, vet visits and budgets for rabbits, birds and small pets with RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-health-calculators',
    name: 'Pet Health Calculators',
    shortName: 'Health Tools',
    description: 'Calories, hydration, records, vet visit checklists and wellness trackers.',
    intro: 'Structured wellness estimators and record organizers to prepare clearer observations for every veterinary visit.',
    icon: 'heart-pulse',
    accentGradient: 'from-[#FFE4EC] to-[#F3E8FF]',
    seoTitle: 'Pet Health Calculators & Wellness Tools | RajPetBox',
    seoDescription: 'Free pet health tools including symptom journal, vet visit planner, calorie and water intake estimators on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-weight-growth-tools',
    name: 'Pet Weight & Growth Tools',
    shortName: 'Weight & Growth',
    description: 'Track dog & cat weigh-ins, trend charts and target weight milestones.',
    intro: 'Monitor steady, healthy weight progress over time with private browser-saved logs and visual trend charts.',
    icon: 'scale',
    accentGradient: 'from-[#EDE9FE] to-[#FCE7F3]',
    seoTitle: 'Pet Weight & Growth Trackers | RajPetBox',
    seoDescription: 'Track dog weight, cat weight and vet-guided weight goals privately in your browser on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-age-calculators',
    name: 'Pet Age Calculators',
    shortName: 'Age Calculators',
    description: 'Convert dog and cat calendar age into estimated human-year life stages.',
    intro: 'Discover size-adjusted canine aging curves and AAHA feline life-stage estimates for smarter preventive care.',
    icon: 'clock',
    accentGradient: 'from-[#FCE7F3] to-[#F5E8FF]',
    seoTitle: 'Pet Age Calculators – Dog & Cat Years | RajPetBox',
    seoDescription: 'Convert dog years and cat years into estimated human-equivalent ages and life stages on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-food-nutrition-tools',
    name: 'Pet Food & Nutrition Tools',
    shortName: 'Nutrition Tools',
    description: 'Calorie targets, label-based food portions, treats, hydration and food costs.',
    intro: 'Turn real food bag and can calorie labels into accurate daily portions, balanced treats and monthly food budgets.',
    icon: 'utensils',
    image: BOWL_CIRCULAR_IMG,
    accentGradient: 'from-[#F3E8FF] to-[#FCE7F3]',
    seoTitle: 'Pet Food & Nutrition Calculators | RajPetBox',
    seoDescription: 'Free dog food, cat food, calorie, treat portion, water intake and food cost calculators on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'feeding-schedule-tools',
    name: 'Feeding Schedule Tools',
    shortName: 'Feeding Tools',
    description: 'Build balanced daily meal timetables and hydration check routines.',
    intro: 'Create evenly spaced feeding schedules, meal-portion splits and caregiver-friendly daily routines for any pet.',
    icon: 'calendar-clock',
    accentGradient: 'from-[#FFEBF5] to-[#F3E8FF]',
    seoTitle: 'Pet Feeding Schedule Tools & Meal Planners | RajPetBox',
    seoDescription: 'Build consistent daily feeding, water refresh and pet care timetables for dogs, cats and small pets on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-grooming-tools',
    name: 'Pet Grooming Tools',
    shortName: 'Grooming Tools',
    description: 'Custom grooming, brushing, nail-trim and bathing cadence planners.',
    intro: 'Organize coat-friendly brushing, bathing, ear checks and nail trim calendars tailored to coat type and lifestyle.',
    icon: 'scissors',
    accentGradient: 'from-[#F3E8FF] to-[#FFE7F3]',
    seoTitle: 'Pet Grooming & Bathing Schedule Planners | RajPetBox',
    seoDescription: 'Create tailored pet grooming and bathing schedules by coat type and activity level on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'vaccination-care-trackers',
    name: 'Vaccination & Care Trackers',
    shortName: 'Care Trackers',
    description: 'Track vet-recorded vaccines, medications and upcoming preventive reminders.',
    intro: 'Organize exact certificates, due dates and prescription labels issued by your licensed veterinarian privately in your browser.',
    icon: 'shield-check',
    accentGradient: 'from-[#FCE7F3] to-[#EFE2FF]',
    seoTitle: 'Pet Vaccination & Medication Trackers | RajPetBox',
    seoDescription: 'Log veterinarian-issued vaccination certificates and medication schedules privately in your browser on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-exercise-activity-tools',
    name: 'Pet Exercise & Activity Tools',
    shortName: 'Activity Tools',
    description: 'Plan daily dog walks, enrichment sessions and log active minutes.',
    intro: 'Support healthy mobility and mental enrichment with structured daily walking goals and saved activity logs.',
    icon: 'footprints',
    accentGradient: 'from-[#EDE9FE] to-[#FFE8F4]',
    seoTitle: 'Pet Exercise & Dog Walking Planners | RajPetBox',
    seoDescription: 'Plan daily dog walks, indoor cat enrichment and log pet activity minutes easily on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-pregnancy-breeding-calculators',
    name: 'Pet Pregnancy & Breeding Calculators',
    shortName: 'Pregnancy Tools',
    description: 'Estimate canine gestation milestones and vet checkup preparation dates.',
    intro: 'Educational gestation timeline calculator to help dog owners prepare timely veterinary prenatal appointments.',
    icon: 'baby',
    accentGradient: 'from-[#FCE7F3] to-[#F3E8FF]',
    seoTitle: 'Dog Pregnancy & Gestation Calculator | RajPetBox',
    seoDescription: 'Estimate approximate dog due-date windows and milestone check-ins with veterinary guidance reminders on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-cost-budget-calculators',
    name: 'Pet Cost & Budget Calculators',
    shortName: 'Budget Tools',
    description: 'Estimate monthly care, annual expenses, food, litter and insurance budgets.',
    intro: 'Plan responsible pet ownership finances across 10 global currencies with transparent breakdowns and sinking funds.',
    icon: 'wallet',
    accentGradient: 'from-[#F5E8FF] to-[#FCE7F3]',
    seoTitle: 'Pet Cost & Budget Calculators | RajPetBox',
    seoDescription: 'Free monthly, annual, food, litter, adoption and pet insurance budget calculators across 10 currencies on RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-adoption-planning-tools',
    name: 'Pet Adoption & Planning Tools',
    shortName: 'Adoption & Plan',
    description: 'Prepare Day-1 adoption budgets, travel checklists and vet appointments.',
    intro: 'Feel calm and prepared before bringing a new companion home, visiting the clinic or heading out on a trip.',
    icon: 'home',
    accentGradient: 'from-[#FFE9F4] to-[#F3E8FF]',
    seoTitle: 'Pet Adoption & Travel Planning Tools | RajPetBox',
    seoDescription: 'Plan upfront pet adoption costs, vet visits and custom travel checklists with RajPetBox.',
    status: 'published',
  },
  {
    slug: 'pet-records-management-tools',
    name: 'Pet Records & Management Tools',
    shortName: 'Pet Records',
    description: 'Organize health profiles, symptoms, vet notes, medications and vaccines.',
    intro: 'Keep your companion’s wellness history, visit questions and daily checklists saved locally in one tidy place.',
    icon: 'clipboard-list',
    accentGradient: 'from-[#F3E8FF] to-[#FCE7F3]',
    seoTitle: 'Pet Records & Care Management Tools | RajPetBox',
    seoDescription: 'Organize pet health records, symptom notes, vet visit questions and medication checklists locally on RajPetBox.',
    status: 'published',
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug.toLowerCase());
}
