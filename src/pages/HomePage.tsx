import React, { useState } from 'react';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Smartphone,
  Layers,
  CheckCircle2,
  BookOpen,
  Clock,
} from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import {
  getFeaturedTools,
  getPublishedTools,
  getToolsByCategory,
  ToolMeta,
} from '../data/tools';
import { getDraftArticles, getPublishedArticles } from '../data/articles';
import { CategoryCard, FaqAccordion, SafeImage, ToolCard } from '../components/Cards';
import { PetIcon } from '../components/Icons';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';

const HERO_IMG = '/src/assets/images/hero_pet_care_1797098688776.jpg';
const DOG_IMG = '/src/assets/images/dog_care_spotlight_1797098691655.jpg';
const CAT_IMG = '/src/assets/images/cat_care_spotlight_1797098690325.jpg';
const NUTRITION_IMG = '/src/assets/images/pet_nutrition_wellness_1797098690723.jpg';

const HOME_FAQS = [
  {
    question: 'Are all 18 pet care calculators on RajPetBox completely free to use?',
    answer:
      'Yes. Every calculator, tracker, and care planner on RajPetBox is 100% free with no subscriptions, no paywalls, and no account registration required.',
  },
  {
    question: 'Do RajPetBox calculators replace advice from a licensed veterinarian?',
    answer:
      'No. All age, calorie, body condition, hydration, food-quantity, and growth results are informational estimates designed to support responsible pet ownership. Always consult a licensed veterinarian for medical concerns, diagnosis, vaccination schedules, or prescription diets.',
  },
  {
    question: 'Is my pet’s weight log or medication schedule sent to an external server?',
    answer:
      'Never. Following the RajToolBox Network privacy-first architecture, all calculations and saved logs run 100% locally in your web browser memory and localStorage.',
  },
  {
    question: 'How do the dog and cat food quantity calculators work?',
    answer:
      'Instead of guessing with generic tables, our food calculators use the exact calorie density (kcal per cup, kcal per 100 g, or kcal per can) printed on your actual pet food label combined with your pet’s daily calorie target.',
  },
  {
    question: 'Who built RajPetBox?',
    answer:
      'RajPetBox (rajpetbox.online) is part of the RajToolBox Network, founded by Raj Singh Sengar to offer fast, trustworthy, privacy-first online utilities.',
  },
];

export function HomePage({
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const [heroQuery, setHeroQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const allPublishedTools = getPublishedTools();
  const featuredTools = getFeaturedTools();
  const publishedArticles = getPublishedArticles();
  const draftArticles = getDraftArticles();

  const dogTools = allPublishedTools.filter((t) =>
    [
      'dog-age-calculator',
      'dog-daily-calorie-calculator',
      'dog-food-quantity-calculator',
      'puppy-growth-tracker',
    ].includes(t.slug)
  );

  const catTools = allPublishedTools.filter((t) =>
    [
      'cat-age-calculator',
      'cat-daily-calorie-calculator',
      'cat-food-quantity-calculator',
      'kitten-growth-tracker',
    ].includes(t.slug)
  );

  const healthNutritionTools = allPublishedTools.filter((t) =>
    [
      'pet-bmi-body-condition-estimator',
      'pet-water-intake-estimator',
      'pet-feeding-schedule-planner',
      'pet-weight-tracker',
    ].includes(t.slug)
  );

  const expensePlanningTools = allPublishedTools.filter(
    (t) => t.group === 'expense-management'
  );

  useSeo({
    title: 'RajPetBox – Free Pet Care Calculators & Tools | Happier Pets. Smarter Care.',
    description:
      'Helpful free pet care calculators and planning tools for responsible dog and cat ownership. Calculate pet age, daily calories, water intake, food portions, growth, and budgets.',
    canonicalPath: '/',
    jsonLd: [
      {
        '@type': 'WebSite',
        name: 'RajPetBox',
        url: `${SITE_ORIGIN}/`,
        description:
          'Free client-side pet care calculators and planners for dogs and cats. A RajToolBox Network Website founded by Raj Singh Sengar.',
      },
      {
        '@type': 'Organization',
        name: 'RajPetBox',
        parentOrganization: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
        },
        founder: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
        url: `${SITE_ORIGIN}/`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  });

  const q = heroQuery.trim().toLowerCase();
  const searchMatches: ToolMeta[] = q
    ? allPublishedTools.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.categories.some((c) => c.replace('-', ' ').includes(q))
      )
    : [];

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchMatches.length === 1) {
      onNavigate(`/tools/${searchMatches[0].slug}`);
    } else {
      onNavigate(q ? `/tools?q=${encodeURIComponent(heroQuery.trim())}` : '/tools');
    }
    setShowDropdown(false);
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-8">
      {/* =================================================================== */}
      {/* 1. HERO SECTION (Exact RajToolBox Master Centered Hero + Pet Photo) */}
      {/* =================================================================== */}
      <section className="relative pt-10 sm:pt-14 pb-6 px-4 sm:px-6 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#A7F3D0]/20 via-[#FFFDF5]/60 to-transparent dark:from-[#064E3B]/35 dark:via-[#091A16]/50 dark:to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="font-display text-xs sm:text-[13px] font-bold tracking-[0.16em] text-[#047857] dark:text-[#2DD4BF] mb-4">
            CLIENT-SIDE PET CARE UTILITIES · RAJTOOLBOX NETWORK
          </div>

          <h1
            className="font-display font-extrabold tracking-tight text-[#16332B] dark:text-[#ECFDF5] leading-[1.12] mx-auto max-w-3xl"
            style={{
              fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
              textWrap: 'balance',
            }}
          >
            Free Pet Care Calculators{' '}
            <span className="hero-gradient-text block sm:inline">&amp; Tools.</span>
          </h1>

          <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
            Helpful tools for responsible pet ownership. Estimate dog &amp; cat age, daily calories, label-based food portions, hydration, growth milestones, and care budgets — all running privately in your browser.
          </p>

          {/* Prominent RajToolBox Pill Search Bar */}
          <form
            onSubmit={handleHeroSearchSubmit}
            className="relative mt-8 mx-auto max-w-2xl"
            role="search"
            aria-label="Search pet care tools"
          >
            <div className="flex items-center rounded-full border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-1.5 pl-5 shadow-[0_6px_28px_rgba(6,78,59,0.08)] focus-within:border-[#047857] dark:focus-within:border-[#2DD4BF] transition-colors">
              <Search className="h-5 w-5 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
              <input
                type="search"
                value={heroQuery}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
                onChange={(e) => {
                  setHeroQuery(e.target.value);
                  setShowDropdown(true);
                }}
                placeholder="Search 18 free pet tools (e.g. dog calories, cat age, budget)..."
                className="flex-1 bg-transparent px-3 py-2.5 text-sm sm:text-base text-[#16332B] dark:text-[#ECFDF5] placeholder:text-[#64756E] focus:outline-none min-w-0"
              />
              <button
                type="submit"
                className="rounded-full bg-[#047857] hover:bg-[#065F46] dark:bg-[#059669] dark:hover:bg-[#047857] px-6 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </div>

            {showDropdown && q && (
              <div className="absolute left-0 right-0 mt-2 rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] shadow-xl p-2 text-left z-30">
                {searchMatches.length === 0 ? (
                  <div className="px-4 py-4 text-sm text-[#64756E] dark:text-[#9AB5AC]">
                    No published tools found for “{heroQuery}”.
                  </div>
                ) : (
                  searchMatches.slice(0, 6).map((tool) => {
                    const cat = getCategoryBySlug(tool.primaryCategory);
                    return (
                      <button
                        key={tool.slug}
                        type="button"
                        onMouseDown={() => onNavigate(`/tools/${tool.slug}`)}
                        className="w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 hover:bg-[#F5FAF8] dark:hover:bg-[#14332B] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="h-8 w-8 rounded-xl bg-[#A7F3D0]/35 dark:bg-[#064E3B] text-[#047857] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                            <PetIcon name={tool.icon} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] truncate">
                              {tool.name}
                            </div>
                            <div className="text-xs text-[#64756E] dark:text-[#9AB5AC] truncate">
                              {cat?.name}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#047857] dark:text-[#2DD4BF]" />
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </form>

          {/* Two RajToolBox CTA Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#059669] dark:hover:bg-[#047857] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_20px_rgba(4,120,87,0.22)] transition-all whitespace-nowrap"
            >
              <span>Explore All Tools ({allPublishedTools.length})</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#featured-tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] hover:border-[#047857] dark:hover:border-[#2DD4BF] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#16332B] dark:text-[#ECFDF5] transition-colors whitespace-nowrap"
            >
              Popular Tools
            </a>
          </div>

          {/* 4 Trust Indicators (Exact RajToolBox Hero Footer Grid) */}
          <div className="mt-10 pt-8 border-t border-[#DCEAE4] dark:border-[#1C3E34] grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 text-sm font-medium text-[#16332B] dark:text-[#ECFDF5]">
            <div className="inline-flex items-center justify-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
              <span>100% In-Browser</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <Zap className="h-4 w-4 text-[#B89347] dark:text-[#E9D5A3] shrink-0" />
              <span>Instant Results</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <Smartphone className="h-4 w-4 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
              <span>Mobile Optimized</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <Layers className="h-4 w-4 text-[#0D9488] dark:text-[#A7F3D0] shrink-0" />
              <span>8 Care Categories</span>
            </div>
          </div>
        </div>

        {/* High-Impact 16:9 Pet Care Editorial Hero Visual */}
        <div className="relative mx-auto max-w-6xl mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] shadow-[0_12px_36px_rgba(6,78,59,0.08)]">
            <SafeImage
              src={HERO_IMG}
              alt="Healthy golden retriever dog and calm ginger tabby cat relaxing together in a sunlit botanical home"
              fallbackTitle="RajPetBox — Happier Pets. Smarter Care."
              className="w-full aspect-[16/9] max-h-[460px] object-cover"
            />
            <div className="bg-gradient-to-t from-[#064E3B]/85 via-[#064E3B]/30 to-transparent absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#E9D5A3]">
                  RAJPETBOX · HAPPIER PETS. SMARTER CARE.
                </p>
                <p className="mt-1 font-display text-lg sm:text-2xl font-bold text-white max-w-xl">
                  Thoughtful, vet-safe calculators for every stage of your dog or cat’s life.
                </p>
              </div>
              <span className="text-xs font-medium text-[#A7F3D0] whitespace-nowrap">
                18 Working Tools · Zero Sign-Up
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. FEATURED PET TOOLS                                               */}
      {/* =================================================================== */}
      <section id="featured-tools" className="mx-auto max-w-6xl px-4 sm:px-6 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
              Featured Pet Care Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64756E] dark:text-[#9AB5AC]">
              Our most-used calculators for pet age, body condition, daily calories, and hydration.
            </p>
          </div>
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/tools');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
          >
            <span>View all 18 tools</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isBookmarked={bookmarks.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. BROWSE TOOLS BY CATEGORY (Exact Screenshot 5 Grid)               */}
      {/* =================================================================== */}
      <section id="categories" className="mx-auto max-w-6xl px-4 sm:px-6 scroll-mt-20">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
            Browse Tools by Category
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64756E] dark:text-[#9AB5AC]">
            Explore all 8 organized pet care categories across health, nutrition, growth, expenses, planning, and travel.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.slug}
              category={category}
              toolCount={getToolsByCategory(category.slug).length}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. DOG CARE TOOLS SECTION                                           */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
          <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721]">
            <SafeImage
              src={DOG_IMG}
              alt="Happy golden retriever sitting on emerald garden lawn in golden hour sunlight"
              fallbackTitle="Dog Care Calculators"
              className="w-full h-64 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#FFFDF5] dark:bg-[#0F2721] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold tracking-wider text-[#047857] dark:text-[#2DD4BF] mb-2">
                DOG CARE SUITE
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
                Dog Care Tools
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
                From tiny toy breeds to gentle giants, calculate breed-size human age equivalents, veterinary RER/DER daily calories, food bag portions, and puppy growth trajectories.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="/category/dog-care"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/category/dog-care');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#047857] hover:bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <span>Explore Dog Care Category</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {dogTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isBookmarked={bookmarks.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. CAT CARE TOOLS SECTION                                           */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
          <div className="lg:col-span-7 order-2 lg:order-1 rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#FFFDF5] dark:bg-[#0F2721] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold tracking-wider text-[#047857] dark:text-[#2DD4BF] mb-2">
                FELINE CARE SUITE
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
                Cat Care Tools
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
                Built specifically for feline physiology: convert cat age using AAHA life stages, estimate safe indoor calorie targets, balance mixed wet-and-dry feeding from labels, and log kitten growth in grams.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="/category/cat-care"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/category/cat-care');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#047857] hover:bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <span>Explore Cat Care Category</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 overflow-hidden rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721]">
            <SafeImage
              src={CAT_IMG}
              alt="Calm healthy tabby cat sitting next to a ceramic water bowl on a sunlit stone window ledge"
              fallbackTitle="Cat Care Calculators"
              className="w-full h-64 lg:h-full object-cover"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {catTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isBookmarked={bookmarks.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. PET HEALTH & NUTRITION TOOLS                                     */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
          <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721]">
            <SafeImage
              src={NUTRITION_IMG}
              alt="Modern ceramic pet food and water bowls with wooden measuring scoop and fresh eucalyptus"
              fallbackTitle="Pet Health & Nutrition"
              className="w-full h-64 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold tracking-wider text-[#047857] dark:text-[#2DD4BF] mb-2">
                WELLNESS &amp; ROUTINE
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
                Pet Health &amp; Nutrition Tools
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
                Evaluate WSAVA 9-point Body Condition Scores, estimate daily hydration across dry or wet diets, organize consistent daily meal schedules, and chart longitudinal weight logs.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/category/pet-health"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/category/pet-health');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline"
              >
                <span>Pet Health Tools</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-[#DCEAE4] dark:text-[#1E4439]">·</span>
              <a
                href="/category/pet-nutrition"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/category/pet-nutrition');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline"
              >
                <span>Pet Nutrition Tools</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {healthNutritionTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isBookmarked={bookmarks.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. PET EXPENSE & MANAGEMENT TOOLS                                   */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
              Pet Expense Planning &amp; Management Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64756E] dark:text-[#9AB5AC]">
              Plan monthly and annual budgets, adoption startup costs, vet-recorded vaccine calendars, medication check-offs, and travel checklists.
            </p>
          </div>
          <a
            href="/category/pet-expenses"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/category/pet-expenses');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
          >
            <span>All Expense Tools</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {expensePlanningTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isBookmarked={bookmarks.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. PET EDUCATIONAL ARTICLES (Draft-Safe Publication Policy)         */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
              Pet Educational Articles
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64756E] dark:text-[#9AB5AC]">
              {publishedArticles.length > 0
                ? 'In-depth guides reviewed for responsible dog and cat care.'
                : 'Our four foundational pet care guides are currently held in editorial draft status pending final review and approval.'}
            </p>
          </div>
          <a
            href="/articles"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/articles');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
          >
            <span>Editorial Library</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {(publishedArticles.length > 0 ? publishedArticles : draftArticles).map((article) => {
            const cat = getCategoryBySlug(article.category);
            const isDraft = article.status === 'draft';
            return (
              <div
                key={article.slug}
                className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs mb-3">
                    <span className="font-semibold text-[#047857] dark:text-[#2DD4BF]">
                      {cat?.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#9A742B] dark:text-[#E9D5A3] font-medium">
                      <Clock className="h-3.5 w-3.5" />
                      {isDraft ? 'Draft · Pending Approval' : article.readTime}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#16332B] dark:text-[#ECFDF5] mb-2">
                    {article.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#DCEAE4]/70 dark:border-[#1E4439] flex items-center justify-between text-xs">
                  <span className="text-[#64756E] dark:text-[#9AB5AC]">
                    Author: {article.author}
                  </span>
                  <a
                    href={isDraft ? `/articles` : `/articles/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(isDraft ? '/articles' : `/articles/${article.slug}`);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{isDraft ? 'View Draft Status' : 'Read Guide'}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 9. WHY CHOOSE RAJPETBOX? (Exact RajToolBox Screenshot 1 Cards)      */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
            Why Choose RajPetBox?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64756E] dark:text-[#9AB5AC]">
            Built on the RajToolBox Network foundation of speed, clarity, privacy, and responsible veterinary boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-7 shadow-[0_2px_12px_rgba(6,78,59,0.03)]">
            <div className="h-12 w-12 rounded-2xl bg-[#A7F3D0]/45 dark:bg-[#064E3B] text-[#047857] dark:text-[#2DD4BF] flex items-center justify-center mb-5">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#16332B] dark:text-[#ECFDF5] mb-3">
              Privacy First: Client-Side Processing
            </h3>
            <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
              Your pet’s weight logs, vaccine certificates, medication schedules, and family budgets never leave your device. Everything runs locally inside your browser.
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-7 shadow-[0_2px_12px_rgba(6,78,59,0.03)]">
            <div className="h-12 w-12 rounded-2xl bg-[#E9D5A3]/45 dark:bg-[#3A301A] text-[#9A742B] dark:text-[#E9D5A3] flex items-center justify-center mb-5">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#16332B] dark:text-[#ECFDF5] mb-3">
              Zero Delays &amp; Transparent Formulas
            </h3>
            <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
              Every tool uses established veterinary reference equations (RER/DER, AAHA life stages, WSAVA BCS) with clear explanations, step-by-step examples, and honest safety disclaimers.
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-7 shadow-[0_2px_12px_rgba(6,78,59,0.03)]">
            <div className="h-12 w-12 rounded-2xl bg-[#2DD4BF]/25 dark:bg-[#0D3B36] text-[#0D9488] dark:text-[#2DD4BF] flex items-center justify-center mb-5">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#16332B] dark:text-[#ECFDF5] mb-3">
              100% Free Forever
            </h3>
            <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
              No mandatory subscriptions, no hidden feature lockouts, and no account requirements. Dependable pet care calculators whenever you need them on Android, iPhone, tablet, or desktop.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 10. FREQUENTLY ASKED QUESTIONS                                      */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16332B] dark:text-[#ECFDF5] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64756E] dark:text-[#9AB5AC]">
            Clear answers about accuracy, privacy, veterinary safety, and how RajPetBox works.
          </p>
        </div>
        <FaqAccordion items={HOME_FAQS} />
      </section>

      {/* =================================================================== */}
      {/* 11. RELATED & QUICK-JUMP TOOL INDEX                                 */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-gradient-to-br from-[#064E3B] to-[#047857] p-7 sm:p-10 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="text-xs font-bold tracking-widest text-[#E9D5A3] mb-2">
                QUICK TOOL ACCESS
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to plan smarter care for your companion?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#A7F3D0]">
                Jump directly into any of our 18 calculators or bookmark your favorites for quick access before veterinary appointments and meal prep.
              </p>
            </div>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFFDF5] hover:bg-[#E9D5A3] px-6 py-3.5 text-sm font-bold text-[#064E3B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Directory (18)</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-7 pt-6 border-t border-white/15 flex flex-wrap gap-x-5 gap-y-2.5 text-xs sm:text-sm text-white/90">
            {allPublishedTools.slice(0, 10).map((t) => (
              <a
                key={t.slug}
                href={`/tools/${t.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/tools/${t.slug}`);
                }}
                className="hover:text-[#E9D5A3] underline decoration-white/25 underline-offset-4 transition-colors"
              >
                {t.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
