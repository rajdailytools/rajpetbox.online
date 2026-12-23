import React, { useMemo } from 'react';
import {
  ArrowRight,
  Globe2,
  HeartHandshake,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BOWL_CIRCULAR_IMG,
  CATEGORIES,
  CAT_CIRCULAR_IMG,
  DOG_CIRCULAR_IMG,
  RABBIT_CIRCULAR_IMG,
} from '../data/categories';
import { COUNTRIES, CountryMeta } from '../data/countries';
import {
  getPopularTools,
  getPublishedTools,
  getRecentlyAddedTools,
  getToolsByCategory,
} from '../data/tools';
import { CountryCard, SafeImage, ToolCard } from '../components/Cards';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { GlobalSearchBar } from '../components/GlobalSearchBar';

const HERO_IMG = '/src/assets/images/hero_3d_pets_mauve_1797991416303.jpg';

export function HomePage({
  onNavigate,
  savedSlugs,
  onToggleSave,
  rememberedCountry,
  onSelectCountry,
}: {
  onNavigate: (path: string) => void;
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
  rememberedCountry?: CountryMeta;
  onSelectCountry: (slug: string | null) => void;
}) {
  const allTools = useMemo(() => getPublishedTools(), []);
  const popularTools = useMemo(() => getPopularTools().slice(0, 6), []);
  const recentTools = useMemo(
    () => getRecentlyAddedTools().filter((t) => !t.popular).slice(0, 6),
    []
  );

  return (
    <div className="space-y-7 sm:space-y-9 animate-page-in">
      {/* 1. HERO SECTION — matching reference image layout & 3D mauve aesthetic */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFF9FD] via-[#FDF0F8] to-[#F3E8FF] border border-[#ECCCEB] shadow-[0_14px_40px_rgba(139,47,114,0.11)] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
        {/* Subtle floating paw prints */}
        <PawPrint
          className="hidden sm:block absolute top-5 right-[48%] w-8 h-8 text-[#C278B8]/35 animate-paw-drift pointer-events-none"
          aria-hidden="true"
        />
        <PawPrint
          className="hidden md:block absolute bottom-6 left-[42%] w-6 h-6 text-[#A64D91]/25 animate-paw-drift pointer-events-none"
          style={{ animationDelay: '1.8s' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E8BBE2]/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#F3E8FF]/70 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#581C4D] to-[#8B2F72] text-white text-[11px] font-extrabold uppercase tracking-[0.14em] shadow-sm">
              <Sparkles className="w-3 h-3" />
              All-In-One
            </span>

            <h1 className="mt-3 font-display font-extrabold text-[1.95rem] sm:text-[2.45rem] lg:text-[2.65rem] leading-[1.08] tracking-tight text-[#581C4D]">
              Smart Pet Care{' '}
              <span className="text-[#8B2F72]">Tools Platform</span>
            </h1>

            <p className="mt-3 text-sm sm:text-[15.5px] text-[#5C415A] leading-relaxed max-w-md mx-auto lg:mx-0">
              Calculate, plan and manage your pet&apos;s health, diet, weight, age, grooming and daily care — all in one place.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/tools')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full mauve-pill-btn text-white text-sm font-extrabold tracking-wide transition-transform active:scale-95 cursor-pointer"
              >
                Explore Pet Tools
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/categories')}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/90 hover:bg-white border border-[#E5C2E7] text-[#581C4D] text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                Browse 15 Categories
              </button>
            </div>
          </div>

          {/* Right 3D Multi-Pet Illustration */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-[1.75rem] overflow-hidden border-2 border-white shadow-[0_14px_34px_rgba(88,28,77,0.16)] bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] aspect-[16/9]">
              <SafeImage
                src={HERO_IMG}
                alt="3D golden retriever dog, silver tabby cat, cream rabbit, and blue budgie with a mauve pet care checklist clipboard and food bowl"
                fallbackIcon="paw-print"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. GLOBAL SEARCH BAR + FILTER BUTTON */}
      <section id="rpb-home-search" aria-label="Search pet care tools">
        <GlobalSearchBar
          onNavigate={onNavigate}
          rememberedCountrySlug={rememberedCountry?.slug}
          onSelectCountry={onSelectCountry}
        />
      </section>

      {/* 3. POPULAR PET TOOL CATEGORIES — Slow Auto-Moving Horizontal Circular Carousel */}
      <section aria-labelledby="rpb-cats-heading">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] border border-[#E5C2E7] flex items-center justify-center text-[#8B2F72] shrink-0">
              <PawPrint className="w-4 h-4" />
            </span>
            <h2
              id="rpb-cats-heading"
              className="font-display font-extrabold text-lg sm:text-[1.35rem] text-[#241525] truncate"
            >
              Popular Pet Tool Categories
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/categories')}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white border border-[#E5C2E7] hover:bg-[#FCE7F3] text-xs font-extrabold text-[#581C4D] shrink-0 transition-colors cursor-pointer"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <CategoryCarousel
          categories={CATEGORIES}
          getToolCount={(slug) => getToolsByCategory(slug).length}
          onNavigate={onNavigate}
        />
      </section>

      {/* 4. EXPLORE PET TOOLS BY COUNTRY (10 International Flag Cards) */}
      <section aria-labelledby="rpb-countries-heading">
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] border border-[#E5C2E7] flex items-center justify-center text-[#8B2F72] shrink-0">
              <Globe2 className="w-4 h-4" />
            </span>
            <h2
              id="rpb-countries-heading"
              className="font-display font-extrabold text-lg sm:text-[1.35rem] text-[#241525] truncate"
            >
              Explore Pet Tools by Country
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/countries')}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white border border-[#E5C2E7] hover:bg-[#FCE7F3] text-xs font-extrabold text-[#581C4D] shrink-0 transition-colors cursor-pointer"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-5 lg:grid-cols-10 gap-2 sm:gap-2.5">
          {COUNTRIES.map((country) => (
            <CountryCard
              key={country.slug}
              country={country}
              onNavigate={onNavigate}
              isRemembered={rememberedCountry?.slug === country.slug}
              compact
            />
          ))}
        </div>
      </section>

      {/* 5. TWO FEATURE SPOTLIGHT CARDS (matching reference side-by-side lavender promos) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Track Your Pet's Health & Growth */}
        <div className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FCE7F3] via-[#F6E8FA] to-[#EDE1FC] border border-[#E6C5E9] p-5 sm:p-6 shadow-[0_10px_28px_rgba(139,47,114,0.10)] flex items-center gap-4 sm:gap-5">
          <PawPrint
            className="absolute top-4 right-5 w-7 h-7 text-[#B96EAD]/30 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative flex items-center -space-x-4 shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-[3px] border-white shadow-md bg-[#FCE7F3] transition-transform duration-300 group-hover:scale-105">
              <SafeImage
                src={DOG_CIRCULAR_IMG}
                alt="Golden retriever health tracking"
                fallbackIcon="dog"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-[3px] border-white shadow-md bg-[#F3E8FF] translate-y-2 transition-transform duration-300 group-hover:scale-105">
              <SafeImage
                src={CAT_CIRCULAR_IMG}
                alt="Tabby cat growth tracking"
                fallbackIcon="cat"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="relative flex-1 min-w-0">
            <h3 className="font-display font-extrabold text-lg sm:text-[1.25rem] leading-tight text-[#581C4D]">
              Track Your Pet&apos;s Health &amp; Growth
            </h3>
            <p className="mt-1.5 text-xs sm:text-[13px] text-[#5C415A] leading-relaxed">
              Use weight, age, vaccine and wellness trackers for calmer daily care.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/category/pet-weight-growth-tools')}
              className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full mauve-pill-btn text-white text-xs font-extrabold cursor-pointer transition-transform active:scale-95"
            >
              Start Tracking <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Pet Diet & Feeding Planner */}
        <div className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F3E8FF] via-[#F9EEFB] to-[#FCE7F3] border border-[#E6C5E9] p-5 sm:p-6 shadow-[0_10px_28px_rgba(139,47,114,0.10)] flex items-center gap-4 sm:gap-5">
          <PawPrint
            className="absolute top-4 right-5 w-7 h-7 text-[#B96EAD]/30 pointer-events-none"
            aria-hidden="true"
          />
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px] border-white shadow-md bg-white shrink-0 animate-float-slow">
            <SafeImage
              src={BOWL_CIRCULAR_IMG}
              alt="Mauve pet food bowl with kibble and fresh balanced ingredients"
              fallbackIcon="utensils"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative flex-1 min-w-0">
            <h3 className="font-display font-extrabold text-lg sm:text-[1.25rem] leading-tight text-[#581C4D]">
              Pet Diet &amp; Feeding Planner
            </h3>
            <p className="mt-1.5 text-xs sm:text-[13px] text-[#5C415A] leading-relaxed">
              Get the right food quantity, calories, water intake and feeding schedule.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/category/pet-food-nutrition-tools')}
              className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full mauve-pill-btn text-white text-xs font-extrabold cursor-pointer transition-transform active:scale-95"
            >
              Plan Diet Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE RAJPETBOX? — Horizontal Trust Bar (matching reference) */}
      <section aria-label="Why Choose RajPetBox">
        <div className="rounded-3xl bg-white border border-[#EDD5EE] shadow-[0_6px_20px_rgba(139,47,114,0.06)] px-3 py-4 sm:px-5 sm:py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-2 divide-y-0 lg:divide-x divide-[#F2E0F3]">
            {[
              { icon: PawPrint, title: `${allTools.length} Free Tools`, sub: 'Tools-only platform' },
              { icon: ShieldCheck, title: 'Easy & Clear', sub: 'Label-based formulas' },
              { icon: Users, title: 'For All Owners', sub: 'Dogs, cats & small pets' },
              { icon: Globe2, title: 'Global Access', sub: '10 countries & currencies' },
              { icon: HeartHandshake, title: 'Privacy First', sub: 'Saved on your device' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center justify-center gap-2.5 px-2 py-1"
                >
                  <span className="w-9 h-9 rounded-full bg-[#FCE7F3] text-[#8B2F72] flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-extrabold text-xs sm:text-[13px] text-[#241525] leading-tight">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#6E536D] leading-tight truncate">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. POPULAR PET TOOLS */}
      <section aria-labelledby="rpb-popular-heading">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2
              id="rpb-popular-heading"
              className="font-display font-extrabold text-lg sm:text-[1.35rem] text-[#241525]"
            >
              Popular Pet Tools
            </h2>
            <p className="text-xs sm:text-sm text-[#6E536D]">
              Most-used calculators, trackers and planners by pet parents worldwide.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/tools?sort=popular')}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white border border-[#E5C2E7] hover:bg-[#FCE7F3] text-xs font-extrabold text-[#581C4D] shrink-0 cursor-pointer"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isSaved={savedSlugs.includes(tool.slug)}
              onToggleSave={onToggleSave}
              badgeText="Popular"
            />
          ))}
        </div>
      </section>

      {/* 8. RECENTLY ADDED TOOLS */}
      <section aria-labelledby="rpb-recent-heading">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2
              id="rpb-recent-heading"
              className="font-display font-extrabold text-lg sm:text-[1.35rem] text-[#241525]"
            >
              Recently Added Tools
            </h2>
            <p className="text-xs sm:text-sm text-[#6E536D]">
              New care organizers, planners and budget estimators added to RajPetBox.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/tools?sort=newest')}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white border border-[#E5C2E7] hover:bg-[#FCE7F3] text-xs font-extrabold text-[#581C4D] shrink-0 cursor-pointer"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isSaved={savedSlugs.includes(tool.slug)}
              onToggleSave={onToggleSave}
              badgeText="New"
            />
          ))}
        </div>
      </section>

      {/* 9. EXPLORE TOOLS BY PET TYPE (Circular 3D Showcases) */}
      <section aria-labelledby="rpb-pettype-heading">
        <div className="text-center mb-5">
          <h2
            id="rpb-pettype-heading"
            className="font-display font-extrabold text-lg sm:text-[1.45rem] text-[#581C4D]"
          >
            Explore Tools by Pet Type
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#6E536D]">
            Jump straight into tailored calculators and planners for your companion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {[
            {
              title: 'Dog Care Tools',
              desc: 'Age curves, food portions, weight logs, pregnancy dates & daily walks.',
              img: DOG_CIRCULAR_IMG,
              path: '/category/dog-care-tools',
              count: getToolsByCategory('dog-care-tools').length,
            },
            {
              title: 'Cat Care Tools',
              desc: 'Feline age, wet/dry food portions, weight tracker, litter cost & daily care.',
              img: CAT_CIRCULAR_IMG,
              path: '/category/cat-care-tools',
              count: getToolsByCategory('cat-care-tools').length,
            },
            {
              title: 'Small Pet Tools',
              desc: 'Feeding schedules, health records, water intake, vet visits & budgets.',
              img: RABBIT_CIRCULAR_IMG,
              path: '/category/small-pet-care-tools',
              count: getToolsByCategory('small-pet-care-tools').length,
            },
          ].map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onNavigate(item.path)}
              className="group flex flex-col items-center text-center rounded-[2rem] bg-white border border-[#EDD5EE] hover:border-[#C278B8] p-6 shadow-[0_8px_24px_rgba(139,47,114,0.08)] hover:shadow-[0_14px_34px_rgba(139,47,114,0.16)] transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-28 h-28 rounded-full circle-category-ring p-2 mb-4 transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-white">
                  <SafeImage
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span className="px-3 py-0.5 rounded-full bg-[#FCE7F3] text-[#8B2F72] text-[11px] font-bold mb-2">
                {item.count} Tools
              </span>
              <h3 className="font-display font-extrabold text-base sm:text-lg text-[#581C4D] group-hover:text-[#8B2F72] transition-colors">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] text-[#6E536D] leading-relaxed max-w-[260px]">
                {item.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8B2F72]">
                Explore {item.title.split(' ')[0]} Tools
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
