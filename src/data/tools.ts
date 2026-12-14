import { CategorySlug } from './categories';

export type ToolId =
  | 'dog-age-calculator'
  | 'cat-age-calculator'
  | 'pet-bmi-body-condition-estimator'
  | 'dog-daily-calorie-calculator'
  | 'cat-daily-calorie-calculator'
  | 'pet-water-intake-estimator'
  | 'dog-food-quantity-calculator'
  | 'cat-food-quantity-calculator'
  | 'pet-feeding-schedule-planner'
  | 'puppy-growth-tracker'
  | 'kitten-growth-tracker'
  | 'pet-weight-tracker'
  | 'monthly-pet-expense-calculator'
  | 'annual-pet-care-cost-calculator'
  | 'pet-adoption-budget-calculator'
  | 'pet-vaccination-schedule-planner'
  | 'pet-medication-schedule-reminder'
  | 'pet-travel-checklist-generator';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolMeta {
  id: ToolId;
  slug: ToolId;
  name: string;
  shortDescription: string;
  intro: string;
  primaryCategory: CategorySlug;
  categories: CategorySlug[];
  group: 'health-nutrition' | 'care-planning' | 'expense-management';
  icon: string;
  featured: boolean;
  isHealthTool: boolean;
  status: 'published';
  formulaTitle: string;
  formulaExplanation: string;
  exampleTitle: string;
  exampleSteps: string[];
  howToUse: string[];
  safetyNotes: string[];
  faqs: ToolFaq[];
  relatedSlugs: ToolId[];
  seoTitle: string;
  seoDescription: string;
}

export const TOOLS: ToolMeta[] = [
  // =========================================================================
  // PET HEALTH & NUTRITION TOOLS (1 - 6)
  // =========================================================================
  {
    id: 'dog-age-calculator',
    slug: 'dog-age-calculator',
    name: 'Dog Age Calculator',
    shortDescription:
      'Convert your dog’s calendar age into an estimated human-year equivalent adjusted for small, medium, large, or giant breed size.',
    intro:
      'Dogs mature rapidly during their first two years and age at different rates depending on adult breed size. Enter your dog’s age and size category to estimate their human-equivalent age and current life stage.',
    primaryCategory: 'dog-care',
    categories: ['dog-care', 'pet-health'],
    group: 'health-nutrition',
    icon: 'dog',
    featured: true,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Size-Adjusted Canine Aging Model (AVMA / AAHA Reference)',
    formulaExplanation:
      'Rather than multiplying dog years by a flat 7, veterinary guidelines account for rapid early maturation: Year 1 equals roughly 15 human years and Year 2 adds 9 human years (24 total). From Year 3 onward, each calendar year adds approximately 4 years for small dogs (<9 kg), 5 years for medium dogs (9–23 kg), 6 years for large dogs (23–41 kg), and 7 years for giant breeds (>41 kg). For dogs 1 year and older, we also display the logarithmic epigenetic reference formula: 16 × ln(dog age) + 31.',
    exampleTitle: 'Example: 5-Year-Old Medium Dog (18 kg)',
    exampleSteps: [
      'Select Breed Size: Medium (9–23 kg / 20–50 lb).',
      'Enter Age: 5 years, 0 months.',
      'Year 1 = 15 human years, Year 2 = +9 (24 human years).',
      'Remaining 3 years × 5 human years/year = +15 years.',
      'Estimated Human-Equivalent Age: 39 years (Mature Adult life stage).',
    ],
    howToUse: [
      'Enter your dog’s age in years and optional additional months.',
      'Choose the adult weight class that best represents your dog’s breed size.',
      'Click Calculate to see the size-adjusted human age estimate, epigenetic reference value, and life stage.',
      'Use Copy Result to save the estimate or Reset to check another dog.',
    ],
    safetyNotes: [
      'Human-year equivalents are educational estimates designed to help you understand general life-stage needs.',
      'Individual aging depends on genetics, nutrition, dental care, activity, and veterinary preventive care.',
      'Consult your veterinarian when transitioning to senior wellness exams or age-specific diets.',
    ],
    faqs: [
      {
        question: 'Why is the old "multiply by 7" rule inaccurate for dogs?',
        answer:
          'Dogs reach physical maturity much faster than humans in their first two years, and large or giant breeds typically age faster later in life than small breeds. Size-adjusted curves better reflect biological aging.',
      },
      {
        question: 'What is the epigenetic logarithmic age shown alongside the size-adjusted estimate?',
        answer:
          'Researchers studying canine DNA methylation published the formula 16 × ln(age) + 31 (primarily studied in Labrador Retrievers). Showing both values provides helpful educational context.',
      },
      {
        question: 'When is a dog generally considered a senior?',
        answer:
          'Small dogs often enter their senior stage around 10–11 years, medium dogs around 8–10 years, large dogs around 7–8 years, and giant breeds around 6–7 years. Your veterinarian can confirm your dog’s specific life stage.',
      },
    ],
    relatedSlugs: [
      'cat-age-calculator',
      'dog-daily-calorie-calculator',
      'puppy-growth-tracker',
      'pet-bmi-body-condition-estimator',
    ],
    seoTitle: 'Dog Age Calculator – Dog Years to Human Years by Size | RajPetBox',
    seoDescription:
      'Convert dog years to human years accurately using breed-size aging curves and epigenetic formulas. Free client-side Dog Age Calculator on RajPetBox.',
  },
  {
    id: 'cat-age-calculator',
    slug: 'cat-age-calculator',
    name: 'Cat Age Calculator',
    shortDescription:
      'Estimate your cat’s human-equivalent age and AAHA feline life stage from early kittenhood through senior years.',
    intro:
      'Cats develop quickly during their first 24 months before settling into a steady adult aging pace. Enter your cat’s age in years and months to estimate their human-year equivalent and life stage.',
    primaryCategory: 'cat-care',
    categories: ['cat-care', 'pet-health'],
    group: 'health-nutrition',
    icon: 'cat',
    featured: true,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'AAHA / AAFP Feline Life Stage Model',
    formulaExplanation:
      'Following established feline life-stage guidelines, a cat’s first calendar year corresponds to approximately 15 human years, and the second year adds 9 human years (reaching 24 human years at age 2). Every calendar year after age 2 adds approximately 4 human years. For kittens under 12 months, monthly developmental milestones are smoothly interpolated.',
    exampleTitle: 'Example: 7-Year-Old Indoor Cat',
    exampleSteps: [
      'Enter Age: 7 years, 0 months.',
      'Year 1 = 15 human years; Year 2 = +9 (24 human years).',
      'Additional 5 years × 4 human years/year = +20 human years.',
      'Estimated Human-Equivalent Age: 44 years (Mature Adult stage).',
    ],
    howToUse: [
      'Enter your cat’s age in years and additional months (for kittens under 1 year, enter 0 years and months 1–11).',
      'Select whether your cat lives strictly indoors or has outdoor access for contextual wellness reminders.',
      'Click Calculate to view the estimated human age and feline life stage.',
    ],
    safetyNotes: [
      'Cat-to-human age conversions are educational estimates and cannot diagnose age-related medical conditions.',
      'Cats often mask subtle discomfort; regular annual or semi-annual veterinary checkups are especially helpful as cats enter mature and senior years.',
    ],
    faqs: [
      {
        question: 'How old is a 1-year-old cat in human years?',
        answer:
          'A 1-year-old cat is generally compared to a 15-year-old human teenager because cats complete most of their physical growth within their first year.',
      },
      {
        question: 'At what age is a cat considered a senior?',
        answer:
          'AAHA/AAFP feline life stage guidelines classify cats 0–1 year as Kitten, 1–6 years as Young Adult, 7–10 years as Mature Adult, and over 10 years as Senior.',
      },
      {
        question: 'Does indoor vs. outdoor lifestyle change the formula?',
        answer:
          'The biological aging formula remains the same, though indoor cats typically face fewer environmental hazards and often live longer with regular preventive veterinary care.',
      },
    ],
    relatedSlugs: [
      'dog-age-calculator',
      'cat-daily-calorie-calculator',
      'kitten-growth-tracker',
      'pet-water-intake-estimator',
    ],
    seoTitle: 'Cat Age Calculator – Cat Years to Human Years | RajPetBox',
    seoDescription:
      'Calculate your cat’s human-equivalent age and AAHA feline life stage using our free, instant Cat Age Calculator on RajPetBox.',
  },
  {
    id: 'pet-bmi-body-condition-estimator',
    slug: 'pet-bmi-body-condition-estimator',
    name: 'Pet BMI / Body Condition Estimator',
    shortDescription:
      'Estimate your dog or cat’s Body Condition Score (1–9 scale) using visual, rib-palpation, and reference-weight observations.',
    intro:
      'Unlike humans, pets vary widely in frame size and breed shape, so veterinarians rely on the 9-point Body Condition Score (BCS) rather than human BMI alone. Combine hands-on rib, waist, and tummy-tuck checks with optional target-weight comparison for a practical at-home estimate.',
    primaryCategory: 'pet-health',
    categories: ['pet-health', 'dog-care', 'cat-care'],
    group: 'health-nutrition',
    icon: 'activity',
    featured: true,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'WSAVA 9-Point Body Condition Assessment Guide',
    formulaExplanation:
      'The estimator averages three standardized physical observations—rib cover palpation, overhead waist definition, and side abdominal tuck—mapped onto the WSAVA 1–9 Body Condition Score scale (where 4–5 represents an ideal lean condition). If you also enter a veterinarian-provided ideal reference weight, it calculates the percentage variance from that target.',
    exampleTitle: 'Example: Medium Dog with Slight Fat Cover Over Ribs',
    exampleSteps: [
      'Select Species: Dog; Current Weight: 22 kg; Optional Vet Target Weight: 20 kg.',
      'Select Rib Check: Palpable with slight excess fat cover (Score 6).',
      'Select Waist Check: Waist barely visible from above (Score 6).',
      'Select Abdominal Tuck: Mild tuck present (Score 6).',
      'Estimated BCS: 6 / 9 (Slightly Above Ideal) and +10% above the entered reference weight.',
    ],
    howToUse: [
      'Choose Dog or Cat and enter your pet’s current weight in kg or lb.',
      'Optionally enter an ideal target weight previously suggested by your veterinarian.',
      'Select the descriptions that best match your gentle rib check, top-down waist view, and side profile.',
      'Click Estimate Condition to review the 1–9 BCS estimate and shareable veterinary discussion summary.',
    ],
    safetyNotes: [
      'This tool provides a non-diagnostic at-home Body Condition Score estimate only.',
      'Thick coats, muscle mass, fluid retention, pregnancy, or underlying endocrine conditions can affect appearance—always confirm BCS with a licensed veterinarian.',
      'Never start an aggressive weight-loss diet without veterinary guidance, especially for cats.',
    ],
    faqs: [
      {
        question: 'Why do veterinarians use Body Condition Score (BCS) instead of BMI?',
        answer:
          'Dogs and cats span dramatic differences in skeletal structure and breed proportions. A hands-on 1–9 Body Condition Score evaluates body fat cover and silhouette directly regardless of breed.',
      },
      {
        question: 'What is considered an ideal score on the 9-point BCS scale?',
        answer:
          'Scores of 4 and 5 out of 9 are generally considered ideal: ribs can be easily felt without heavy pressing, a waist is visible behind the ribs from above, and the abdomen tucks upward from the side.',
      },
      {
        question: 'Can this tool diagnose obesity or malnutrition?',
        answer:
          'No. It is an educational screening aid to help you observe physical changes and discuss nutrition or weight plans with your veterinarian.',
      },
    ],
    relatedSlugs: [
      'pet-weight-tracker',
      'dog-daily-calorie-calculator',
      'cat-daily-calorie-calculator',
      'dog-food-quantity-calculator',
    ],
    seoTitle: 'Pet BMI & Body Condition Score (BCS) Estimator | RajPetBox',
    seoDescription:
      'Estimate your dog or cat’s WSAVA 1–9 Body Condition Score and weight variance with our free, vet-safe Pet BMI / Body Condition Estimator.',
  },
  {
    id: 'dog-daily-calorie-calculator',
    slug: 'dog-daily-calorie-calculator',
    name: 'Dog Daily Calorie Calculator',
    shortDescription:
      'Estimate your dog’s Resting Energy Requirement (RER) and Daily Energy Requirement (DER) in kcal/day by weight and activity.',
    intro:
      'Calculate an evidence-based daily calorie estimate for your dog using the standard veterinary Resting Energy Requirement (RER) formula adjusted for life stage, spay/neuter status, and activity level.',
    primaryCategory: 'pet-nutrition',
    categories: ['pet-nutrition', 'dog-care', 'pet-health'],
    group: 'health-nutrition',
    icon: 'flame',
    featured: true,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Veterinary RER & DER Equations (WSAVA / NRC)',
    formulaExplanation:
      'Resting Energy Requirement is calculated as RER = 70 × (body weight in kg)^0.75. Daily Energy Requirement (DER) multiplies RER by an established life-stage and activity factor (for example, 1.6 for a typical neutered adult dog, 1.8 for an intact adult, 1.2–1.4 for inactive/weight-prone dogs, 2.0–3.0 for active or growing puppies). We also show a ±10% practical range and the recommended 10% maximum treat allowance.',
    exampleTitle: 'Example: 15 kg Neutered Adult Dog (Moderate Activity)',
    exampleSteps: [
      'Convert weight to kg if needed: 15 kg.',
      'Calculate RER: 70 × (15 ^ 0.75) ≈ 534 kcal/day.',
      'Apply Neutered Adult multiplier (1.6): 534 × 1.6 ≈ 854 kcal/day.',
      'Practical daily range (±10%): ~769 to 939 kcal/day; keep treats under ~85 kcal/day.',
    ],
    howToUse: [
      'Enter your dog’s weight and choose kilograms (kg) or pounds (lb).',
      'Select the life stage and activity profile that best matches your dog.',
      'Click Calculate to see RER, Estimated DER, ±10% range, and treat calorie limit.',
      'Use the result inside our Dog Food Quantity Calculator with your food bag’s kcal/cup label.',
    ],
    safetyNotes: [
      'Calorie outputs are starting estimates only—individual dogs can vary by 20% or more based on metabolism, breed, and environment.',
      'For weight-loss plans, puppies of large/giant breeds, pregnant/nursing dogs, or medical diets, always confirm calorie targets with your veterinarian.',
    ],
    faqs: [
      {
        question: 'What is the difference between RER and DER?',
        answer:
          'RER (Resting Energy Requirement) is the baseline energy needed for basic bodily functions at rest. DER (Daily Energy Requirement) scales RER to account for normal daily movement, growth, or reproduction.',
      },
      {
        question: 'Should treats be included in my dog’s daily calorie total?',
        answer:
          'Yes. Veterinary nutritionists typically recommend keeping treats and table extras at or below 10% of total daily calories so the main complete diet remains balanced.',
      },
      {
        question: 'How do I convert daily calories into cups of kibble?',
        answer:
          'Check the "Calorie Content (ME)" panel on your dog food bag for kcal per cup or kcal per kg, then enter both values into the RajPetBox Dog Food Quantity Calculator.',
      },
    ],
    relatedSlugs: [
      'dog-food-quantity-calculator',
      'pet-feeding-schedule-planner',
      'pet-bmi-body-condition-estimator',
      'pet-water-intake-estimator',
    ],
    seoTitle: 'Dog Daily Calorie Calculator (RER & DER) | RajPetBox',
    seoDescription:
      'Calculate your dog’s estimated daily calorie needs (RER & DER) by weight, life stage, and activity level with the free RajPetBox Dog Calorie Calculator.',
  },
  {
    id: 'cat-daily-calorie-calculator',
    slug: 'cat-daily-calorie-calculator',
    name: 'Cat Daily Calorie Calculator',
    shortDescription:
      'Estimate daily feline calorie targets (RER & DER) for indoor adults, active cats, weight management, and growing kittens.',
    intro:
      'Determine a practical starting estimate for your cat’s daily energy requirements using veterinary RER and feline life-stage multipliers, along with safe treat-allowance guidance.',
    primaryCategory: 'pet-nutrition',
    categories: ['pet-nutrition', 'cat-care', 'pet-health'],
    group: 'health-nutrition',
    icon: 'flame',
    featured: true,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Feline RER & DER Energy Calculation',
    formulaExplanation:
      'Resting Energy Requirement is computed as RER = 70 × (weight in kg)^0.75. Daily Energy Requirement multiplies RER by a feline life-stage factor: 1.2 for a neutered indoor adult cat, 1.4 for an intact adult, 1.6 for an active adult, 1.0 for weight-prone/inactive cats, and 2.5 for growing kittens.',
    exampleTitle: 'Example: 4.5 kg Neutered Indoor Cat',
    exampleSteps: [
      'Weight: 4.5 kg.',
      'Calculate RER: 70 × (4.5 ^ 0.75) ≈ 216 kcal/day.',
      'Apply Neutered Indoor Adult factor (1.2): 216 × 1.2 ≈ 259 kcal/day.',
      'Suggested daily range (±10%): ~233 to 285 kcal/day; keep treats under ~26 kcal/day.',
    ],
    howToUse: [
      'Enter your cat’s current (or vet-recommended target) weight in kg or lb.',
      'Select your cat’s life stage and daily activity profile.',
      'Review RER, estimated DER, ±10% range, and treat calorie limit.',
      'Transfer your daily kcal estimate to the Cat Food Quantity Calculator to measure wet and dry meals.',
    ],
    safetyNotes: [
      'Feline calorie numbers are informational estimates and do not replace individualized veterinary nutrition guidance.',
      'Never abruptly restrict a cat’s food intake—sudden calorie deprivation in overweight cats can trigger hepatic lipidosis, a serious liver condition. Always plan feline weight loss with a veterinarian.',
    ],
    faqs: [
      {
        question: 'How many calories does an average indoor adult cat need?',
        answer:
          'Many healthy 4–5 kg (9–11 lb) neutered indoor adult cats require roughly 220 to 280 kcal per day, though metabolism and play activity create wide individual differences.',
      },
      {
        question: 'Why is gradual weight management so important for cats?',
        answer:
          'Cats have unique liver metabolism. Rapid fasting or sharp calorie cuts can lead to feline hepatic lipidosis. Veterinarians typically target very gradual, monitored weight loss.',
      },
      {
        question: 'Do kittens need significantly more calories per kilogram?',
        answer:
          'Yes. Growing kittens expend substantial energy building bone and muscle, typically needing around 2.0 to 2.5 times their RER until they approach adult size.',
      },
    ],
    relatedSlugs: [
      'cat-food-quantity-calculator',
      'cat-age-calculator',
      'kitten-growth-tracker',
      'pet-water-intake-estimator',
    ],
    seoTitle: 'Cat Daily Calorie Calculator (Feline RER & DER) | RajPetBox',
    seoDescription:
      'Estimate daily calorie needs for indoor cats, active cats, and kittens using established veterinary RER and DER formulas on RajPetBox.',
  },
  {
    id: 'pet-water-intake-estimator',
    slug: 'pet-water-intake-estimator',
    name: 'Pet Water Intake Estimator',
    shortDescription:
      'Estimate daily hydration targets in milliliters, fluid ounces, and cups for dogs and cats based on weight, diet, and climate.',
    intro:
      'Proper daily hydration supports kidney health, temperature regulation, and digestion. Enter your dog or cat’s weight, diet moisture type, and climate/activity level to estimate daily water requirements.',
    primaryCategory: 'pet-health',
    categories: ['pet-health', 'pet-nutrition', 'dog-care', 'cat-care'],
    group: 'health-nutrition',
    icon: 'droplets',
    featured: true,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Veterinary Maintenance Hydration Guideline',
    formulaExplanation:
      'Healthy dogs and cats typically require approximately 50 to 60 mL of total water per kilogram of body weight per day (roughly 0.8 to 1.0 fl oz per pound). Active exercise or warm weather increases evaporative water needs by roughly 15–25%. Because canned wet diets contain ~75–80% moisture, pets eating wet food often drink less directly from the water bowl while still achieving total hydration.',
    exampleTitle: 'Example: 10 kg Dog Eating Dry Kibble in Normal Climate',
    exampleSteps: [
      'Enter Weight: 10 kg; Species: Dog; Diet: Dry Kibble; Climate: Mild/Normal.',
      'Baseline total water: 10 kg × 50–60 mL/kg = 500–600 mL/day.',
      'Converted to US fluid ounces: ~16.9–20.3 fl oz (~2.1–2.5 cups/day).',
    ],
    howToUse: [
      'Choose Dog or Cat and enter body weight in kg or lb.',
      'Select whether your pet primarily eats dry kibble, mixed wet/dry, or canned wet food.',
      'Select normal indoor/mild climate or warm weather / high activity.',
      'Click Calculate to see total water needs and estimated drinking-bowl volume.',
    ],
    safetyNotes: [
      'Always provide unrestricted access to clean, fresh water unless specifically directed otherwise by a veterinarian.',
      'Hydration values are general estimates. A sudden increase in thirst/urination or refusal to drink can be an early sign of illness—contact your veterinarian promptly.',
    ],
    faqs: [
      {
        question: 'Why does my cat drink less from the bowl when eating wet food?',
        answer:
          'Wet canned food is typically 75–80% water, supplying a substantial share of your cat’s daily fluid intake directly through meals.',
      },
      {
        question: 'When should I worry about my pet drinking too much water?',
        answer:
          'Consistently drinking far above normal maintenance levels (often over 100 mL/kg/day) or sudden changes in urination frequency should be evaluated by a veterinarian.',
      },
      {
        question: 'How often should pet water bowls be refreshed?',
        answer:
          'Rinse and refill bowls with fresh water at least once or twice daily, and wash bowls regularly with mild soap to prevent biofilm buildup.',
      },
    ],
    relatedSlugs: [
      'dog-daily-calorie-calculator',
      'cat-daily-calorie-calculator',
      'pet-feeding-schedule-planner',
      'pet-travel-checklist-generator',
    ],
    seoTitle: 'Pet Water Intake Estimator (Dogs & Cats Hydration) | RajPetBox',
    seoDescription:
      'Estimate daily water intake in mL, fl oz, and cups for dogs and cats based on weight, wet or dry diet, and climate with RajPetBox.',
  },

  // =========================================================================
  // PET CARE & PLANNING TOOLS (7 - 12)
  // =========================================================================
  {
    id: 'dog-food-quantity-calculator',
    slug: 'dog-food-quantity-calculator',
    name: 'Dog Food Quantity Calculator',
    shortDescription:
      'Convert your dog’s daily calorie target and your actual dog food bag label (kcal/cup or kcal/100g) into exact meal portions.',
    intro:
      'Dog foods vary dramatically in calorie density—from under 300 kcal/cup to over 500 kcal/cup. Enter your dog’s calorie target and the exact calorie content printed on your dog food label to calculate daily and per-meal quantities.',
    primaryCategory: 'pet-nutrition',
    categories: ['pet-nutrition', 'dog-care'],
    group: 'care-planning',
    icon: 'utensils',
    featured: false,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Label-Based Food Portion Equation',
    formulaExplanation:
      'Daily food amount is calculated directly from your entered food label values: Daily Cups = Target Daily Calories ÷ Label kcal per cup (or Daily Grams = (Target Daily Calories ÷ Label kcal per 100g) × 100). Dividing by your chosen meals per day gives the exact per-meal portion, and dividing bag weight by daily grams estimates how many days one bag will last.',
    exampleTitle: 'Example: 850 kcal/day Target with 380 kcal/cup Food',
    exampleSteps: [
      'Enter Daily Calorie Target: 850 kcal/day.',
      'Enter Food Bag Calorie Density: 380 kcal per cup (with 105 g per cup from label).',
      'Select 2 meals per day and a 12 kg food bag.',
      'Daily Total: 2.24 cups (235 g/day) → 1.12 cups (117 g) per meal. One 12 kg bag lasts ~51 days.',
    ],
    howToUse: [
      'Locate the "Calorie Content (ME)" panel on your dog food packaging (kcal/cup or kcal/kg).',
      'Enter your dog’s daily calorie target (use our Dog Daily Calorie Calculator first if needed).',
      'Enter the food’s calorie density, optional grams per cup, meals per day, and bag size.',
      'Click Calculate to get exact daily, per-meal, weekly, and bag-duration figures.',
    ],
    safetyNotes: [
      'All food quantities are calculated strictly from the calorie target and food label figures you enter.',
      'No generic feeding portion fits every dog—always cross-check against your food brand’s feeding chart, monitor body condition, and consult your veterinarian.',
      'When switching diets, transition gradually over 7–10 days to reduce digestive upset.',
    ],
    faqs: [
      {
        question: 'Where do I find kcal per cup or kcal per kg on my dog food bag?',
        answer:
          'Look near the Guaranteed Analysis or Feeding Guidelines box on the back or side of the bag for a line labeled "Calorie Content (ME Calculated)" listing kcal/kg and kcal/cup.',
      },
      {
        question: 'Is weighing kibble in grams more accurate than using a measuring cup?',
        answer:
          'Yes. Studies show scoop-and-cup measurements can vary by 15–30%, whereas a digital kitchen gram scale provides consistent day-to-day portions.',
      },
      {
        question: 'Should I adjust food amount if I give training treats?',
        answer:
          'Yes. Subtract treat calories from your daily target (keeping treats under 10% of daily calories) before calculating main meal portions.',
      },
    ],
    relatedSlugs: [
      'dog-daily-calorie-calculator',
      'cat-food-quantity-calculator',
      'pet-feeding-schedule-planner',
      'monthly-pet-expense-calculator',
    ],
    seoTitle: 'Dog Food Quantity Calculator – Label-Based Cups & Grams | RajPetBox',
    seoDescription:
      'Calculate daily and per-meal dog food portions in cups and grams using your actual dog food label kcal values and bag weight on RajPetBox.',
  },
  {
    id: 'cat-food-quantity-calculator',
    slug: 'cat-food-quantity-calculator',
    name: 'Cat Food Quantity Calculator',
    shortDescription:
      'Calculate dry kibble grams/cups and wet food cans/pouches per day from your cat food label’s exact calorie information.',
    intro:
      'Whether your cat eats dry food, wet cans/pouches, or a mixed combination, enter your cat’s daily calorie goal and your food labels’ exact kcal counts to calculate balanced daily and per-meal portions.',
    primaryCategory: 'pet-nutrition',
    categories: ['pet-nutrition', 'cat-care'],
    group: 'care-planning',
    icon: 'utensils-crossed',
    featured: false,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Mixed & Single-Format Feline Label Calculation',
    formulaExplanation:
      'Your daily calorie target is split according to your chosen wet-vs-dry ratio (e.g. 50% wet / 50% dry, or 100% single format). Wet cans/pouches per day = Wet Calorie Share ÷ Label kcal per can. Dry grams = (Dry Calorie Share ÷ Label kcal per 100g) × 100 (or Dry Cups = Dry Calorie Share ÷ Label kcal per cup).',
    exampleTitle: 'Example: 250 kcal/day Mixed Feeding (50% Wet / 50% Dry)',
    exampleSteps: [
      'Enter Daily Calorie Target: 250 kcal/day; Feeding Mode: Mixed (50% Wet, 50% Dry).',
      'Enter Wet Can Label: 85 kcal per can/pouch.',
      'Enter Dry Food Label: 400 kcal per 100g (or 400 kcal/cup).',
      'Result: ~1.47 cans wet food/day (125 kcal) + ~31 g dry food/day (125 kcal).',
    ],
    howToUse: [
      'Enter your cat’s daily calorie target (check our Cat Daily Calorie Calculator if unsure).',
      'Choose Dry Only, Wet Only, or Mixed Wet + Dry feeding.',
      'Type in the exact kcal per can/pouch and/or kcal per 100g/cup printed on your cat food packaging.',
      'Select meals per day to view daily totals, per-meal breakdowns, and 30-day supply estimates.',
    ],
    safetyNotes: [
      'Portion figures depend entirely on the food label values and calorie target you enter.',
      'Always verify with your cat food manufacturer’s guidelines and your veterinarian, especially for kittens, senior cats, or prescription diets.',
    ],
    faqs: [
      {
        question: 'Can I feed both wet and dry food to my cat?',
        answer:
          'Many cat owners use mixed feeding so their cat benefits from the hydration in wet food alongside the convenience of measured dry kibble. Using label calories ensures total daily intake stays balanced.',
      },
      {
        question: 'Why do different 3 oz (85 g) cat food cans have different calorie counts?',
        answer:
          'Pâté, gravy, mousse, and protein/fat percentages vary widely across recipes—an 85 g can might contain anywhere from 60 kcal to over 110 kcal, which is why reading each label matters.',
      },
    ],
    relatedSlugs: [
      'cat-daily-calorie-calculator',
      'dog-food-quantity-calculator',
      'pet-feeding-schedule-planner',
      'pet-water-intake-estimator',
    ],
    seoTitle: 'Cat Food Quantity Calculator – Wet & Dry Label Portions | RajPetBox',
    seoDescription:
      'Calculate exact wet cans, dry grams, and cups per meal using your cat food label calorie values with RajPetBox’s free Cat Food Quantity Calculator.',
  },
  {
    id: 'pet-feeding-schedule-planner',
    slug: 'pet-feeding-schedule-planner',
    name: 'Pet Feeding Schedule Planner',
    shortDescription:
      'Build a structured daily meal, water-refresh, and walk/play timetable spaced evenly between your wake-up and bedtime.',
    intro:
      'Consistent meal times support calm behavior, predictable potty breaks, and accurate portion tracking. Enter your pet’s routine window, meal count, and optional daily portion to generate a shareable daily feeding timetable.',
    primaryCategory: 'pet-planning',
    categories: ['pet-planning', 'pet-nutrition', 'dog-care', 'cat-care'],
    group: 'care-planning',
    icon: 'clock',
    featured: false,
    isHealthTool: false,
    status: 'published',
    formulaTitle: 'Evenly Spaced Daily Routine Scheduler',
    formulaExplanation:
      'The planner calculates total waking hours between your first meal time and evening meal cutoff, distributes 2 to 5 meals evenly across the day, divides any entered daily portion equally per meal, and slots fresh water checks and post-meal activity reminders.',
    exampleTitle: 'Example: Adult Dog on 2 Meals/Day (07:30 – 19:30)',
    exampleSteps: [
      'Enter Pet Name: Bruno; Species: Dog; Meals per Day: 2.',
      'Set First Meal: 07:30 and Last Meal: 19:30; Daily Portion: 240 g.',
      'Generated Schedule: 07:30 Morning Meal (120 g) + Fresh Water, 13:30 Midday Water Refresh, 19:30 Evening Meal (120 g) + Water Check.',
    ],
    howToUse: [
      'Enter your pet’s name, species, and life stage.',
      'Select how many meals per day (2 to 5) along with preferred first and last meal times.',
      'Optionally enter total daily food amount (grams, cups, or cans) to auto-split per meal.',
      'Click Build Schedule to generate, save locally in your browser, or copy for family members and pet sitters.',
    ],
    safetyNotes: [
      'Meal frequency needs vary by age and health (young puppies/kittens and pets with certain medical conditions often need more frequent small meals).',
      'For deep-chested large-breed dogs, ask your veterinarian about safe rest intervals before and after vigorous exercise around meals.',
    ],
    faqs: [
      {
        question: 'How many times a day should adult dogs and cats eat?',
        answer:
          'Many adult dogs do well on 2 measured meals per day, while many cats prefer 2 to 4 smaller scheduled meals. Young puppies and kittens typically require 3 to 4 meals daily.',
      },
      {
        question: 'Is my saved feeding schedule uploaded to any server?',
        answer:
          'No. Your schedule is saved only inside your browser’s local storage and can be copied or reset anytime.',
      },
    ],
    relatedSlugs: [
      'dog-food-quantity-calculator',
      'cat-food-quantity-calculator',
      'pet-medication-schedule-reminder',
      'pet-water-intake-estimator',
    ],
    seoTitle: 'Pet Feeding Schedule Planner – Daily Meal Timetable | RajPetBox',
    seoDescription:
      'Create a balanced daily pet feeding, hydration, and routine schedule for dogs and cats with automatic per-meal portion splits on RajPetBox.',
  },
  {
    id: 'puppy-growth-tracker',
    slug: 'puppy-growth-tracker',
    name: 'Puppy Growth Tracker',
    shortDescription:
      'Log puppy weigh-ins, visualize growth trends, and estimate a projected adult weight range by breed size and age in weeks.',
    intro:
      'Puppies grow quickly—and at very different paces depending on whether they are toy, small, medium, large, or giant breeds. Log weekly weights locally in your browser to track steady gain and see a broad adult-weight projection.',
    primaryCategory: 'pet-growth',
    categories: ['pet-growth', 'dog-care'],
    group: 'care-planning',
    icon: 'trending-up',
    featured: false,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Size-Specific Puppy Growth Curve Projection',
    formulaExplanation:
      'Different breed sizes reach adult weight milestones on distinct timelines: Toy/Small breeds often reach ~50% of adult weight around 14–16 weeks and mature near 9–12 months; Medium breeds hit ~50% near 18–20 weeks; Large breeds near 22–24 weeks; Giant breeds near 26 weeks and mature up to 18–24 months. Projected Adult Weight = Current Weight ÷ Estimated % of Adult Weight at Current Age, presented as a ±12% practical range.',
    exampleTitle: 'Example: 16-Week-Old Medium Breed Puppy (7.5 kg)',
    exampleSteps: [
      'Select Breed Size: Medium; Age: 16 weeks; Current Weight: 7.5 kg.',
      'At 16 weeks, a medium puppy is typically near ~42–46% of adult weight.',
      'Estimated Adult Weight Range: ~15.5 to 19.2 kg (broad estimate for planning).',
    ],
    howToUse: [
      'Choose your puppy’s expected adult size class (Toy, Small, Medium, Large, or Giant).',
      'Enter current age in weeks (6–78 weeks) and current weight in kg or lb.',
      'Click Calculate & Add to Log to view the adult weight range and plot your weigh-in history.',
      'Log new weigh-ins every 1–2 weeks to monitor average weekly weight gain.',
    ],
    safetyNotes: [
      'Adult weight estimates for mixed-breed or young puppies are broad approximations and can vary considerably.',
      'Rapid excess weight gain in large- and giant-breed puppies can stress developing joints—discuss growth rate and large-breed puppy diets with your veterinarian.',
    ],
    faqs: [
      {
        question: 'How accurate are puppy adult weight calculators?',
        answer:
          'They offer a helpful ballpark estimate, especially for purebred puppies after 14–16 weeks of age. Mixed-breed puppies can deviate significantly depending on which parent traits dominate.',
      },
      {
        question: 'How often should I weigh my growing puppy?',
        answer:
          'Weighing every 1 to 2 weeks during the first 6 months and monthly thereafter provides clear, helpful trend data for your veterinarian.',
      },
    ],
    relatedSlugs: [
      'kitten-growth-tracker',
      'pet-weight-tracker',
      'dog-daily-calorie-calculator',
      'dog-age-calculator',
    ],
    seoTitle: 'Puppy Growth Tracker & Adult Weight Estimator | RajPetBox',
    seoDescription:
      'Track your puppy’s weekly weight gain, chart growth locally in your browser, and estimate adult dog weight by breed size on RajPetBox.',
  },
  {
    id: 'kitten-growth-tracker',
    slug: 'kitten-growth-tracker',
    name: 'Kitten Growth Tracker',
    shortDescription:
      'Log kitten weight in grams or ounces, check general weekly milestone ranges, and visualize early growth trends.',
    intro:
      'Steady weekly weight gain is one of the clearest signs of healthy kitten development. Record weigh-ins in grams, ounces, or pounds to monitor growth velocity and keep organized notes for veterinary checkups.',
    primaryCategory: 'pet-growth',
    categories: ['pet-growth', 'cat-care'],
    group: 'care-planning',
    icon: 'sparkles',
    featured: false,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'General Feline Kitten Milestone Reference',
    formulaExplanation:
      'Healthy kittens typically weigh ~90–115 g at birth and often gain roughly 90–110 g per week (about 10–15 g per day) during their first 16–20 weeks—commonly averaging around 450 g (1 lb) per month of age through month 4–5 before tapering toward adult frame size (typically 3.5–5.5 kg depending on breed and sex).',
    exampleTitle: 'Example: 10-Week-Old Kitten Weighing 1,050 g',
    exampleSteps: [
      'Enter Age: 10 weeks; Current Weight: 1050 g.',
      'General reference band for 10 weeks: ~950–1,250 g.',
      'Result: Within general educational milestone range; add weigh-ins weekly to track steady upward gain.',
    ],
    howToUse: [
      'Enter your kitten’s name, age in weeks (1–52 weeks), and weight in grams, ounces, or pounds.',
      'Click Evaluate & Log to compare against broad educational reference ranges and save the weigh-in locally.',
      'Review the growth chart and calculated weekly gain rate as you record follow-up weigh-ins.',
    ],
    safetyNotes: [
      'Kitten milestone bands are general educational references and vary by breed (for example, Maine Coons grow larger and longer than smaller shorthair breeds).',
      'Any weight loss, flat weight over several days in young kittens, or lethargy requires prompt veterinary evaluation.',
    ],
    faqs: [
      {
        question: 'How fast should a healthy kitten gain weight?',
        answer:
          'Many young kittens gain around 10–15 grams per day (roughly 70–110 grams per week) during their first few months. Consistent upward trends matter more than any single day’s reading.',
      },
      {
        question: 'What scale is best for weighing a kitten?',
        answer:
          'A flat digital kitchen gram scale with a small bowl or towel (tared to zero first) gives far better precision than a bathroom scale.',
      },
    ],
    relatedSlugs: [
      'puppy-growth-tracker',
      'pet-weight-tracker',
      'cat-daily-calorie-calculator',
      'cat-age-calculator',
    ],
    seoTitle: 'Kitten Growth Tracker – Weekly Weight Log & Chart | RajPetBox',
    seoDescription:
      'Track kitten weight gain in grams or ounces, view educational milestone ranges, and chart growth locally in your browser on RajPetBox.',
  },
  {
    id: 'pet-weight-tracker',
    slug: 'pet-weight-tracker',
    name: 'Pet Weight Tracker',
    shortDescription:
      'Log dated weight entries for dogs or cats, track total and weekly changes, compare to a vet goal, and export summaries.',
    intro:
      'Gradual weight changes are easy to miss day to day. Use this private, browser-saved weight tracker to log dated weigh-ins, visualize trends on an interactive chart, and bring clear numbers to your next veterinary visit.',
    primaryCategory: 'pet-growth',
    categories: ['pet-growth', 'pet-health', 'dog-care', 'cat-care'],
    group: 'care-planning',
    icon: 'scale',
    featured: false,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Longitudinal Weight Change & Weekly Rate Formulas',
    formulaExplanation:
      'Total Change = Latest Weight − Starting Weight. Percentage Change = ((Latest − Start) ÷ Start) × 100. Weekly Trend Rate = (Latest − Previous) ÷ ((Days Elapsed) ÷ 7). Distance to Target compares your latest weigh-in to your optional veterinarian-provided target weight.',
    exampleTitle: 'Example: Tracking a 4-Week Weight Check Routine',
    exampleSteps: [
      'Enter Pet Name, Unit (kg or lb), and optional Vet Target Weight.',
      'Add dated weight entries (e.g., Week 1: 14.8 kg, Week 4: 14.4 kg).',
      'Tracker computes -0.4 kg total (-2.7%), average weekly rate, and renders a clear trend line.',
    ],
    howToUse: [
      'Set your pet’s name, species, preferred unit (kg or lb), and optional vet target weight.',
      'Enter a date, weight reading, and brief note (e.g., "Morning weigh-in"), then click Add Entry.',
      'Review the summary metrics, interactive SVG trend chart, and history table.',
      'Use Copy Summary to paste your pet’s weight log into notes or veterinary visit records.',
    ],
    safetyNotes: [
      'Safe supervised weight loss in dogs and cats is typically very gradual (often ~0.5% to 2% of body weight per week depending on species and veterinary plan).',
      'Unexplained weight loss or sudden weight gain should always be evaluated by a licensed veterinarian.',
    ],
    faqs: [
      {
        question: 'Where is my pet’s weight log stored?',
        answer:
          'All entries are stored exclusively in your own browser’s localStorage. RajPetBox never uploads your pet’s records to external servers.',
      },
      {
        question: 'Can I switch between kilograms and pounds?',
        answer:
          'Yes. Switching units automatically displays your logged measurements in the selected unit cleanly.',
      },
    ],
    relatedSlugs: [
      'pet-bmi-body-condition-estimator',
      'puppy-growth-tracker',
      'kitten-growth-tracker',
      'dog-daily-calorie-calculator',
    ],
    seoTitle: 'Pet Weight Tracker – Dog & Cat Weight Log Chart | RajPetBox',
    seoDescription:
      'Track your dog or cat’s weight over time with browser-saved entries, trend charts, and vet-ready summaries using the free RajPetBox Pet Weight Tracker.',
  },

  // =========================================================================
  // PET EXPENSE & MANAGEMENT TOOLS (13 - 18)
  // =========================================================================
  {
    id: 'monthly-pet-expense-calculator',
    slug: 'monthly-pet-expense-calculator',
    name: 'Monthly Pet Expense Calculator',
    shortDescription:
      'Break down recurring monthly pet spending across food, treats, litter, grooming, preventive care, insurance, and daycare.',
    intro:
      'Build a realistic monthly pet care budget in seconds. Enter your monthly estimates across key care categories to see total monthly spending, daily cost, annual projection, and category percentage shares.',
    primaryCategory: 'pet-expenses',
    categories: ['pet-expenses'],
    group: 'expense-management',
    icon: 'wallet',
    featured: false,
    isHealthTool: false,
    status: 'published',
    formulaTitle: 'Monthly Recurring Budget & Category Share',
    formulaExplanation:
      'Total Monthly Cost = Sum of all entered monthly expense lines. Daily Cost = Total Monthly Cost ÷ 30.44 average days/month. Annualized Run Rate = Total Monthly Cost × 12. Each category’s share is (Category Amount ÷ Total Monthly Cost) × 100%.',
    exampleTitle: 'Example: Monthly Dog Care Budget ($ USD)',
    exampleSteps: [
      'Food & Treats: $75, Preventive Care Savings: $30, Grooming: $45, Pet Insurance/Vet Reserve: $55, Supplies/Toys: $25.',
      'Monthly Total: $230.00 (~$7.56/day).',
      'Projected 12-Month Recurring Spend: $2,760.00.',
    ],
    howToUse: [
      'Select your preferred currency (USD, INR, GBP, EUR, CAD, AUD).',
      'Enter monthly amounts for food, supplies, preventive care, grooming, insurance/vet savings, toys, and boarding/walking.',
      'Click Calculate to inspect total monthly spend, daily equivalent, and visual category breakdown.',
      'Copy the formatted budget summary or reset inputs to compare scenarios.',
    ],
    safetyNotes: [
      'Financial estimates depend on local veterinary fees, food brand pricing, pet size, and health needs.',
      'Always consider setting aside a dedicated monthly emergency veterinary reserve alongside routine spending.',
    ],
    faqs: [
      {
        question: 'Which expense usually makes up the largest share of monthly pet budgets?',
        answer:
          'For large dogs, food and daycare/grooming often lead monthly costs, while for cats and small dogs, quality food, litter, and veterinary/insurance savings typically form the core.',
      },
      {
        question: 'Can I switch currencies?',
        answer:
          'Yes. You can budget directly in USD ($), INR (₹), EUR (€), GBP (£), CAD (C$), or AUD (A$).',
      },
    ],
    relatedSlugs: [
      'annual-pet-care-cost-calculator',
      'pet-adoption-budget-calculator',
      'dog-food-quantity-calculator',
      'cat-food-quantity-calculator',
    ],
    seoTitle: 'Monthly Pet Expense Calculator – Pet Budget Planner | RajPetBox',
    seoDescription:
      'Calculate your monthly dog or cat care budget across food, grooming, supplies, and vet savings with visual category breakdowns on RajPetBox.',
  },
  {
    id: 'annual-pet-care-cost-calculator',
    slug: 'annual-pet-care-cost-calculator',
    name: 'Annual Pet Care Cost Calculator',
    shortDescription:
      'Project total yearly pet ownership costs combining monthly bills, annual vet exams, dental care, travel, and emergency reserves.',
    intro:
      'Monthly bills tell only part of the story—annual checkups, dental cleanings, licensing, seasonal boarding, and emergency reserves add up over a year. Plan a complete 12-month and multi-year pet care budget.',
    primaryCategory: 'pet-expenses',
    categories: ['pet-expenses'],
    group: 'expense-management',
    icon: 'calculator',
    featured: false,
    isHealthTool: false,
    status: 'published',
    formulaTitle: 'Annualized & Lifetime Ownership Projection',
    formulaExplanation:
      'Total Annual Cost = ((Monthly Recurring × 12) + Annual One-Time Care + Emergency Reserve) × Number of Pets (or household totals as entered). Recommended Monthly Sinking Fund = Total Annual Cost ÷ 12. Multi-year estimates project 5-year and 10-year cumulative care totals.',
    exampleTitle: 'Example: Single Adult Dog Annual Care Plan',
    exampleSteps: [
      'Monthly Recurring (food, supplies, grooming, insurance): $180/mo × 12 = $2,160.',
      'Annual Vet Exam, Vaccines & Dental Reserve: $650.',
      'Seasonal Boarding/Travel & Licensing: $350; Emergency Buffer: $500.',
      'Total Annual Cost: $3,660 (~$305/month sinking fund; ~$18,300 over 5 years).',
    ],
    howToUse: [
      'Choose your currency and number of pets.',
      'Enter average monthly recurring costs (per pet) and annual once-a-year care items.',
      'Include an annual emergency veterinary reserve target.',
      'Review yearly total, monthly sinking-fund target, and 5-year / 10-year projections.',
    ],
    safetyNotes: [
      'Annual projections do not account for future inflation or unexpected major medical procedures.',
      'Senior pets often require semi-annual lab work and specialized care; consider increasing your annual wellness reserve as pets age.',
    ],
    faqs: [
      {
        question: 'What is a pet care sinking fund?',
        answer:
          'A sinking fund means dividing your full annual cost (including yearly vet visits and emergencies) by 12 and setting that fixed amount aside each month so large bills never catch you off guard.',
      },
      {
        question: 'Does this calculator support multi-pet households?',
        answer:
          'Yes. Enter your pet count to view both per-pet and full-household annual totals automatically.',
      },
    ],
    relatedSlugs: [
      'monthly-pet-expense-calculator',
      'pet-adoption-budget-calculator',
      'pet-vaccination-schedule-planner',
      'pet-travel-checklist-generator',
    ],
    seoTitle: 'Annual Pet Care Cost Calculator – Yearly Pet Budget | RajPetBox',
    seoDescription:
      'Estimate total yearly pet care costs, monthly sinking-fund targets, and 5-year ownership projections with the free RajPetBox Annual Pet Care Cost Calculator.',
  },
  {
    id: 'pet-adoption-budget-calculator',
    slug: 'pet-adoption-budget-calculator',
    name: 'Pet Adoption Budget Calculator',
    shortDescription:
      'Plan upfront adoption fees, starter gear, initial veterinary exams, pet-proofing, and first-year ownership costs before bringing a pet home.',
    intro:
      'Bringing a new dog or cat home is exciting—and upfront startup expenses add up quickly. Itemize adoption fees, initial vet visits, essential gear, and first-month supplies so you feel financially prepared on Day 1.',
    primaryCategory: 'pet-expenses',
    categories: ['pet-expenses', 'pet-planning'],
    group: 'expense-management',
    icon: 'home',
    featured: false,
    isHealthTool: false,
    status: 'published',
    formulaTitle: 'Day-1 Startup & First-Year Ownership Model',
    formulaExplanation:
      'Day-1 Startup Total = Adoption/Rescue Fee + Initial Vet & Preventive Setup + Essential Starter Gear + Training/Pet-Proofing + Starter Emergency Fund. Estimated Year-1 Total = Day-1 Startup Total + (Estimated Monthly Ongoing Care × 12).',
    exampleTitle: 'Example: Adopting a Shelter Dog',
    exampleSteps: [
      'Adoption Fee: $200; Initial Vet Check & Microchip/Preventives: $220.',
      'Starter Gear (crate, bed, bowls, leash/harness, ID tag, grooming): $260.',
      'Training/Pet-Proofing: $150; First-Month Food & Emergency Buffer: $420.',
      'Day-1 Startup Total: $1,250. With $180/mo ongoing care, Estimated Year-1 Total = $3,410.',
    ],
    howToUse: [
      'Select your currency and pet type preset (Dog or Cat starter values, fully editable).',
      'Customize each one-time adoption and starter gear category to match local prices.',
      'Enter an estimated monthly ongoing cost to project full Year-1 ownership.',
      'Copy the itemized startup budget to use as your pre-adoption shopping checklist.',
    ],
    safetyNotes: [
      'Check what your shelter or rescue already includes (many shelters include spay/neuter, microchipping, and initial vaccinations in the adoption fee).',
      'Always budget an initial wellness exam with your local veterinarian shortly after adoption.',
    ],
    faqs: [
      {
        question: 'Why is the first year of pet ownership usually the most expensive?',
        answer:
          'Year 1 combines one-time startup costs (adoption fees, crate/carrier, bed, bowls, training, pet-proofing, initial veterinary setup) with 12 months of recurring care.',
      },
      {
        question: 'Are the pre-filled values fixed?',
        answer:
          'No—every line item is fully editable so you can tailor estimates to your city, currency, and shelter fees.',
      },
    ],
    relatedSlugs: [
      'monthly-pet-expense-calculator',
      'annual-pet-care-cost-calculator',
      'pet-feeding-schedule-planner',
      'pet-vaccination-schedule-planner',
    ],
    seoTitle: 'Pet Adoption Budget Calculator – First-Year Cost Planner | RajPetBox',
    seoDescription:
      'Estimate Day-1 pet adoption costs, starter gear, initial vet exams, and first-year ownership expenses with the free RajPetBox Adoption Budget Calculator.',
  },
  {
    id: 'pet-vaccination-schedule-planner',
    slug: 'pet-vaccination-schedule-planner',
    name: 'Pet Vaccination Schedule Planner',
    shortDescription:
      'Organize veterinarian-recorded vaccines, due dates, clinic notes, and renewal countdowns privately in your browser.',
    intro:
      'Keep your pet’s official vaccination history neatly organized in one place. Enter the vaccines, administration dates, and next due dates provided on your veterinarian’s certificate to track upcoming renewals without losing paperwork.',
    primaryCategory: 'pet-planning',
    categories: ['pet-planning', 'pet-health', 'dog-care', 'cat-care'],
    group: 'expense-management',
    icon: 'shield-check',
    featured: false,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Vet-Certificate Due-Date Countdown Tracker',
    formulaExplanation:
      'This organizer strictly uses the exact vaccine names, administered dates, and next due dates you transcribe from your licensed veterinarian’s records. Days Remaining = Next Due Date − Today’s Date, categorizing entries as Up to Date (>30 days), Due Soon (0–30 days), or Past Due (<0 days).',
    exampleTitle: 'Example: Logging a Vet-Issued Renewal Certificate',
    exampleSteps: [
      'Enter Pet Name, Species, and Veterinary Clinic contact.',
      'Add a record from your certificate: Vaccine Name (e.g., "Rabies — per vet certificate"), Date Given, and Next Due Date specified by your vet.',
      'Review countdown badges and copy the clean summary before boarding, grooming, or travel.',
    ],
    howToUse: [
      'Enter your pet’s name, species, and your veterinary clinic name.',
      'Open your official veterinary vaccination certificate and enter each vaccine name, date given, and the next due date assigned by your veterinarian.',
      'Click Add Record to save locally in your browser and automatically sort by upcoming renewal date.',
      'Use Copy Vet Record Summary whenever you need a quick reference for travel or boarding.',
    ],
    safetyNotes: [
      'RajPetBox does NOT invent, recommend, or prescribe vaccination schedules or intervals.',
      'Core and non-core vaccines depend on your country, local laws, regional disease risks, age, and health status—always follow your licensed veterinarian’s official vaccination protocol.',
      'Keep official signed veterinary certificates for travel, boarding, and municipal licensing.',
    ],
    faqs: [
      {
        question: 'Why doesn’t this planner auto-generate a vaccine schedule for my pet?',
        answer:
          'Vaccination protocols vary significantly by region, local rabies laws, lifestyle risks, vaccine manufacturer duration (1-year vs. 3-year), and individual health. Only your licensed veterinarian should set vaccine intervals.',
      },
      {
        question: 'Are my pet’s vaccination records private?',
        answer:
          'Yes. Everything you log stays strictly in your own browser’s local storage and is never transmitted to any server.',
      },
    ],
    relatedSlugs: [
      'pet-medication-schedule-reminder',
      'pet-travel-checklist-generator',
      'annual-pet-care-cost-calculator',
      'pet-weight-tracker',
    ],
    seoTitle: 'Pet Vaccination Schedule Planner – Vet Record Organizer | RajPetBox',
    seoDescription:
      'Organize veterinarian-issued pet vaccination records, due-date countdowns, and clinic notes privately in your browser with RajPetBox.',
  },
  {
    id: 'pet-medication-schedule-reminder',
    slug: 'pet-medication-schedule-reminder',
    name: 'Pet Medication Schedule Reminder',
    shortDescription:
      'Organize vet-prescribed medication instructions into a daily check-off schedule and caregiver handoff sheet.',
    intro:
      'When your veterinarian prescribes medication, staying consistent with timing and tracking whether a dose has already been given helps avoid missed or accidental double doses. Enter your veterinarian’s exact label instructions to generate a clear daily checklist.',
    primaryCategory: 'pet-planning',
    categories: ['pet-planning', 'pet-health'],
    group: 'expense-management',
    icon: 'pill',
    featured: false,
    isHealthTool: true,
    status: 'published',
    formulaTitle: 'Vet-Instruction Daily Administration Timetable',
    formulaExplanation:
      'Based solely on the medication name, vet-prescribed dose instructions, start time, and daily frequency you copy from your prescription label, the planner calculates evenly spaced daily administration times (e.g., every 12 hours for twice daily, every 8 hours for three times daily) and tracks today’s completed check-offs locally.',
    exampleTitle: 'Example: Twice-Daily Prescription Logged from Vet Label',
    exampleSteps: [
      'Enter Pet Name, Medication Name, and exact Vet-Prescribed Instructions from the bottle.',
      'Select Frequency: Twice daily (every 12 hours); First Dose Time: 08:00; Course Length: 10 days.',
      'Planner generates 08:00 and 20:00 daily slots with interactive "Given Today" check-offs.',
    ],
    howToUse: [
      'Read the exact instructions printed on your veterinarian’s prescription label.',
      'Enter the pet’s name, medication name, vet-prescribed dose text, frequency, start time, and food note.',
      'Click Add Medication to build your daily administration checklist stored locally in your browser.',
      'Check off each slot as doses are given today, and copy the caregiver summary if someone else is helping.',
    ],
    safetyNotes: [
      'RajPetBox never prescribes medications or calculates drug dosages.',
      'Always copy instructions verbatim from your veterinarian’s prescription label, and never change a dose, stop a course early, or give human medication without veterinary approval.',
      'If you miss a dose or suspect an accidental double dose, contact your prescribing veterinarian immediately.',
    ],
    faqs: [
      {
        question: 'Does this tool calculate medication dosages by pet weight?',
        answer:
          'No. Calculating drug dosages requires a licensed veterinary examination and prescription. This tool strictly organizes the exact instructions your veterinarian provides.',
      },
      {
        question: 'How does the daily check-off work for multi-person households?',
        answer:
          'Check off each timed slot immediately after administering the medication on your shared household device, and use "Reset Today’s Checkboxes" each morning (or automatically on a new calendar day).',
      },
    ],
    relatedSlugs: [
      'pet-vaccination-schedule-planner',
      'pet-feeding-schedule-planner',
      'pet-travel-checklist-generator',
      'pet-weight-tracker',
    ],
    seoTitle: 'Pet Medication Schedule Reminder – Vet Instruction Planner | RajPetBox',
    seoDescription:
      'Organize veterinarian-prescribed pet medications into a clear daily timetable with dose check-offs and caregiver summaries on RajPetBox.',
  },
  {
    id: 'pet-travel-checklist-generator',
    slug: 'pet-travel-checklist-generator',
    name: 'Pet Travel Checklist Generator',
    shortDescription:
      'Generate a customized packing and safety checklist for dog or cat road trips, flights, and overnight hotel stays.',
    intro:
      'Take the stress out of traveling with pets. Select your pet type, travel mode, trip duration, climate, and special needs to generate a practical, interactive packing checklist saved right in your browser.',
    primaryCategory: 'pet-travel',
    categories: ['pet-travel', 'pet-planning', 'dog-care', 'cat-care'],
    group: 'expense-management',
    icon: 'luggage',
    featured: false,
    isHealthTool: false,
    status: 'published',
    formulaTitle: 'Condition-Driven Travel Packing Matrix',
    formulaExplanation:
      'Combines core universal pet travel essentials (identification, vet contact, food + 2-day buffer, collapsible bowls, waste supplies) with dynamic modules triggered by species (dog/cat), transport mode (car restraint vs. airline-approved carrier & health certificate check), climate gear, trip length, and medication/comfort flags.',
    exampleTitle: 'Example: 4-Day Dog Road Trip in Warm Weather',
    exampleSteps: [
      'Select Species: Dog; Mode: Car Road Trip; Duration: 4 days; Climate: Warm.',
      'Generator recommends 6 days of pre-measured food (4 days + 2-day buffer), crash-tested harness/crate, shade/cooling supplies, bottled water, and vet records.',
      'Check off items as you pack, add custom items, and copy your list.',
    ],
    howToUse: [
      'Select Dog, Cat, or Both, then pick Car Road Trip, Airline Flight, or Overnight Hotel Stay.',
      'Set your trip length in days, expected climate, and any special needs (medications, motion sensitivity, puppy/senior).',
      'Click Generate Checklist to customize your packing list.',
      'Check off items as you pack, add custom items if needed, and copy the checklist.',
    ],
    safetyNotes: [
      'For air travel or interstate/international crossings, verify airline carrier dimensions and official veterinary health certificate timelines well in advance.',
      'Never leave a pet unattended inside a parked vehicle—interior temperatures can become life-threatening within minutes.',
    ],
    faqs: [
      {
        question: 'Why does the checklist recommend packing 2 extra days of food?',
        answer:
          'Travel delays, detours, or weather disruptions can extend a trip unexpectedly. Carrying at least 2 extra days of your pet’s usual diet helps prevent sudden food changes and upset stomachs.',
      },
      {
        question: 'Can I add my own custom packing items?',
        answer:
          'Yes. You can add custom items to your generated checklist and your check-off progress persists automatically in your browser.',
      },
    ],
    relatedSlugs: [
      'pet-vaccination-schedule-planner',
      'pet-medication-schedule-reminder',
      'pet-water-intake-estimator',
      'pet-feeding-schedule-planner',
    ],
    seoTitle: 'Pet Travel Checklist Generator – Road Trip & Flight Packing | RajPetBox',
    seoDescription:
      'Generate a tailored dog and cat travel packing checklist for road trips, flights, and hotel stays with interactive progress tracking on RajPetBox.',
  },
];

export function getPublishedTools(): ToolMeta[] {
  return TOOLS.filter((tool) => tool.status === 'published');
}

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(categorySlug: CategorySlug): ToolMeta[] {
  return TOOLS.filter(
    (tool) => tool.status === 'published' && tool.categories.includes(categorySlug)
  );
}

export function getFeaturedTools(): ToolMeta[] {
  return TOOLS.filter((tool) => tool.status === 'published' && tool.featured);
}
