import { CategorySlug } from './categories';

export type ContentStatus = 'draft' | 'published';

export interface ArticleMeta {
  slug: string;
  title: string;
  summary: string;
  category: CategorySlug;
  status: ContentStatus;
  author: string;
  readTime: string;
  relatedToolSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  outlineTopics: string[];
  editorialNote: string;
}

/**
 * Initial four article pages kept strictly in draft status until the founder
 * provides or approves the final published content.
 *
 * Draft articles are excluded from public search results, sitemap.xml,
 * and published Article JSON-LD structured data.
 */
export const ARTICLES: ArticleMeta[] = [
  {
    slug: 'complete-beginners-guide-to-dog-care',
    title: "Complete Beginner's Guide to Dog Care",
    summary:
      'Foundational guidance covering home preparation, daily routines, nutrition basics, socialization, and preventive veterinary care for new dog owners.',
    category: 'dog-care',
    status: 'draft',
    author: 'Raj Singh Sengar',
    readTime: 'Draft in preparation',
    relatedToolSlugs: [
      'dog-age-calculator',
      'dog-daily-calorie-calculator',
      'dog-food-quantity-calculator',
      'pet-adoption-budget-calculator',
    ],
    seoTitle: "Complete Beginner's Guide to Dog Care | RajPetBox",
    seoDescription:
      'Draft guide covering essential dog care routines, nutrition fundamentals, puppy preparation, and preventive veterinary visits.',
    outlineTopics: [
      'Preparing a safe home environment before bringing a dog home',
      'Establishing daily feeding, hydration, and exercise routines',
      'Understanding life-stage nutrition and body condition checks',
      'Partnering with a licensed veterinarian for preventive wellness',
    ],
    editorialNote:
      'Held as a draft awaiting final editorial content approval. Not published or indexed.',
  },
  {
    slug: 'complete-beginners-guide-to-cat-care',
    title: "Complete Beginner's Guide to Cat Care",
    summary:
      'Practical fundamentals for welcoming a cat home, including indoor enrichment, litter setup, hydration habits, feeding routines, and routine veterinary checkups.',
    category: 'cat-care',
    status: 'draft',
    author: 'Raj Singh Sengar',
    readTime: 'Draft in preparation',
    relatedToolSlugs: [
      'cat-age-calculator',
      'cat-daily-calorie-calculator',
      'cat-food-quantity-calculator',
      'kitten-growth-tracker',
    ],
    seoTitle: "Complete Beginner's Guide to Cat Care | RajPetBox",
    seoDescription:
      'Draft guide introducing responsible cat care, indoor enrichment, litter setup, hydration, and feline preventive care.',
    outlineTopics: [
      'Setting up calm resting spaces, vertical perches, and litter boxes',
      'Encouraging steady hydration and balanced wet/dry meal routines',
      'Monitoring feline weight, coat health, and subtle behavioral cues',
      'Scheduling annual wellness exams with a feline veterinarian',
    ],
    editorialNote:
      'Held as a draft awaiting final editorial content approval. Not published or indexed.',
  },
  {
    slug: 'understanding-pet-nutrition-and-feeding-requirements',
    title: 'Understanding Pet Nutrition and Feeding Requirements',
    summary:
      'An educational overview of how to read pet food labels, interpret calorie density (kcal/cup and kcal/kg), calculate RER/DER estimates, and avoid overfeeding.',
    category: 'pet-nutrition',
    status: 'draft',
    author: 'Raj Singh Sengar',
    readTime: 'Draft in preparation',
    relatedToolSlugs: [
      'dog-daily-calorie-calculator',
      'cat-daily-calorie-calculator',
      'dog-food-quantity-calculator',
      'cat-food-quantity-calculator',
      'pet-feeding-schedule-planner',
    ],
    seoTitle: 'Understanding Pet Nutrition and Feeding Requirements | RajPetBox',
    seoDescription:
      'Draft guide explaining pet food calorie labels, Resting Energy Requirement (RER), Daily Energy Requirement (DER), and treat balance.',
    outlineTopics: [
      'Reading guaranteed analysis and kcal/cup calorie statements on pet food labels',
      'Understanding Resting Energy Requirement (RER) vs. Daily Energy Requirement (DER)',
      'Adjusting portions gradually based on body condition and veterinary guidance',
      'Balancing treats within 10% of daily caloric intake',
    ],
    editorialNote:
      'Held as a draft awaiting final editorial content approval. Not published or indexed.',
  },
  {
    slug: 'essential-pet-vaccination-and-preventive-care-guide',
    title: 'Essential Pet Vaccination and Preventive Care Guide',
    summary:
      'How to organize vaccination certificates, prepare questions for your veterinarian, and maintain consistent preventive health records across life stages.',
    category: 'pet-health',
    status: 'draft',
    author: 'Raj Singh Sengar',
    readTime: 'Draft in preparation',
    relatedToolSlugs: [
      'pet-vaccination-schedule-planner',
      'pet-medication-schedule-reminder',
      'pet-weight-tracker',
      'annual-pet-care-cost-calculator',
    ],
    seoTitle: 'Essential Pet Vaccination and Preventive Care Guide | RajPetBox',
    seoDescription:
      'Draft guide to preventive veterinary wellness, keeping accurate vaccine certificates, and tracking routine health visits.',
    outlineTopics: [
      'Why preventive care protocols depend on region, lifestyle, and veterinary evaluation',
      'Organizing official vaccination certificates and renewal reminders',
      'Tracking parasite prevention, dental checks, and annual wellness exams',
      'Preparing weight logs and care notes before every veterinary appointment',
    ],
    editorialNote:
      'Held as a draft awaiting final editorial content approval. Not published or indexed.',
  },
];

export function getPublishedArticles(): ArticleMeta[] {
  return ARTICLES.filter((article) => article.status === 'published');
}

export function getDraftArticles(): ArticleMeta[] {
  return ARTICLES.filter((article) => article.status === 'draft');
}

export function getArticleBySlug(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
