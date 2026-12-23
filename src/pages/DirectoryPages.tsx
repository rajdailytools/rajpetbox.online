import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Globe2,
  LayoutGrid,
  Mail,
  PawPrint,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CATEGORIES, CategorySlug } from '../data/categories';
import { COUNTRIES, CountryMeta } from '../data/countries';
import {
  getPublishedTools,
  getToolsByCategory,
  PetTypeTag,
  ToolTypeTag,
} from '../data/tools';
import {
  CircularCategoryCard,
  CircularToolCard,
  CountryCard,
  ToolCard,
} from '../components/Cards';
import {
  DEFAULT_FILTERS,
  filterAndSortTools,
  GlobalSearchBar,
  SearchFilterState,
} from '../components/GlobalSearchBar';

export function AllToolsPage({
  queryString,
  onNavigate,
  savedSlugs,
  onToggleSave,
  rememberedCountry,
  onSelectCountry,
}: {
  queryString: string;
  onNavigate: (path: string) => void;
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
  rememberedCountry?: CountryMeta;
  onSelectCountry: (slug: string | null) => void;
}) {
  const allTools = useMemo(() => getPublishedTools(), []);

  const parseFilters = (qs: string): SearchFilterState => {
    const p = new URLSearchParams(qs);
    return {
      query: p.get('q') ?? '',
      petType: (p.get('pet') as PetTypeTag) || '',
      category: (p.get('cat') as CategorySlug) || '',
      toolType: (p.get('type') as ToolTypeTag) || '',
      country: p.get('country') ?? '',
      sortBy: (p.get('sort') as SearchFilterState['sortBy']) || 'popular',
    };
  };

  const [filters, setFilters] = useState<SearchFilterState>(() =>
    parseFilters(queryString)
  );
  const autoFocus = useMemo(
    () => new URLSearchParams(queryString).get('focus') === '1',
    [queryString]
  );

  useEffect(() => {
    setFilters(parseFilters(queryString));
  }, [queryString]);

  const results = useMemo(
    () => filterAndSortTools(allTools, filters),
    [allTools, filters]
  );

  const activeChips: { label: string; clear: () => void }[] = [];
  if (filters.query.trim()) {
    activeChips.push({
      label: `Search: "${filters.query.trim()}"`,
      clear: () => setFilters((p) => ({ ...p, query: '' })),
    });
  }
  if (filters.petType) {
    activeChips.push({
      label: `Pet: ${filters.petType}`,
      clear: () => setFilters((p) => ({ ...p, petType: '' })),
    });
  }
  if (filters.category) {
    const cat = CATEGORIES.find((c) => c.slug === filters.category);
    activeChips.push({
      label: `Category: ${cat?.shortName ?? filters.category}`,
      clear: () => setFilters((p) => ({ ...p, category: '' })),
    });
  }
  if (filters.toolType) {
    activeChips.push({
      label: `Type: ${filters.toolType}`,
      clear: () => setFilters((p) => ({ ...p, toolType: '' })),
    });
  }
  if (filters.country) {
    const country = COUNTRIES.find((c) => c.slug === filters.country);
    activeChips.push({
      label: `Country: ${country ? `${country.flag} ${country.name}` : filters.country}`,
      clear: () => setFilters((p) => ({ ...p, country: '' })),
    });
  }

  return (
    <div className="space-y-6 animate-page-in">
      <div className="rounded-[2rem] bg-gradient-to-br from-[#FFF8FC] via-[#FCE7F3]/70 to-[#F3E8FF] border border-[#E6C5E9] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D]">
              All Pet Care Tools
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#6E536D]">
              Browse, search and filter all {allTools.length} calculators, trackers, planners, organizers and checklists.
            </p>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-white border border-[#E5C2E7] text-xs font-extrabold text-[#8B2F72]">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        <GlobalSearchBar
          key={queryString}
          onNavigate={onNavigate}
          initialFilters={filters}
          onApplyFilters={(next) => setFilters(next)}
          showChips={false}
          rememberedCountrySlug={rememberedCountry?.slug}
          onSelectCountry={onSelectCountry}
          autoFocusInput={autoFocus}
        />

        {activeChips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DFC0E2] text-xs font-bold text-[#581C4D] hover:bg-[#FCE7F3] cursor-pointer"
              >
                {chip.label}
                <X className="w-3 h-3 text-[#8B2F72]" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => setFilters({ ...DEFAULT_FILTERS })}
              className="text-xs font-extrabold text-[#8B2F72] hover:underline px-2 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isSaved={savedSlugs.includes(tool.slug)}
              onToggleSave={onToggleSave}
              badgeText={tool.popular ? 'Popular' : tool.recentlyAdded ? 'New' : undefined}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#EDD5EE] p-10 text-center">
          <PawPrint className="w-10 h-10 text-[#C278B8] mx-auto mb-3" />
          <h2 className="font-display font-extrabold text-lg text-[#581C4D]">
            No matching tools found
          </h2>
          <p className="mt-1 text-sm text-[#6E536D]">
            Try clearing a filter or searching terms like dog, cat, food, weight, vaccine or budget.
          </p>
          <button
            type="button"
            onClick={() => setFilters({ ...DEFAULT_FILTERS })}
            className="mt-4 px-5 py-2.5 rounded-full mauve-pill-btn text-white text-xs font-extrabold cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}

export function AllCategoriesPage({
  onNavigate,
}: {
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="space-y-6 animate-page-in">
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFF8FC] via-[#FCE7F3]/75 to-[#F3E8FF] border border-[#E6C5E9] p-6 sm:p-8 text-center">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#581C4D] to-[#8B2F72] text-white text-[11px] font-bold uppercase tracking-wider">
          <LayoutGrid className="w-3.5 h-3.5" /> 15 Tool Categories
        </span>
        <h1 className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D]">
          Browse All Pet Care Categories
        </h1>
        <p className="mt-2 text-sm text-[#5C415A] max-w-2xl mx-auto">
          Tap any circular category to explore its dedicated collection of circular-card calculators, trackers, planners and checklists.
        </p>
      </section>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {CATEGORIES.map((category) => (
          <CircularCategoryCard
            key={category.slug}
            category={category}
            toolCount={getToolsByCategory(category.slug).length}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

export function AllCountriesPage({
  onNavigate,
  rememberedCountry,
  onSelectCountry,
}: {
  onNavigate: (path: string) => void;
  rememberedCountry?: CountryMeta;
  onSelectCountry: (slug: string | null) => void;
}) {
  return (
    <div className="space-y-6 animate-page-in">
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFF8FC] via-[#FCE7F3]/75 to-[#F3E8FF] border border-[#E6C5E9] p-6 sm:p-8 text-center">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#581C4D] to-[#8B2F72] text-white text-[11px] font-bold uppercase tracking-wider">
          <Globe2 className="w-3.5 h-3.5" /> 10 Global Regions
        </span>
        <h1 className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D]">
          Explore Pet Tools by Country
        </h1>
        <p className="mt-2 text-sm text-[#5C415A] max-w-2xl mx-auto">
          Choose your country to browse convenient currency and measurement unit defaults (kg/lb, mL/fl oz). RajPetBox never auto-switches your preference without consent.
        </p>
        {rememberedCountry && (
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C278B8] text-xs font-bold text-[#581C4D]">
            <span>
              Saved default: {rememberedCountry.flag} {rememberedCountry.name} ({rememberedCountry.currency} · {rememberedCountry.weightUnit})
            </span>
            <button
              type="button"
              onClick={() => onSelectCountry(null)}
              className="text-[#8B2F72] hover:underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {COUNTRIES.map((country) => (
          <CountryCard
            key={country.slug}
            country={country}
            onNavigate={onNavigate}
            isRemembered={rememberedCountry?.slug === country.slug}
          />
        ))}
      </div>
    </div>
  );
}

export function SavedToolsPage({
  onNavigate,
  savedSlugs,
  onToggleSave,
}: {
  onNavigate: (path: string) => void;
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}) {
  const savedTools = useMemo(
    () => getPublishedTools().filter((t) => savedSlugs.includes(t.slug)),
    [savedSlugs]
  );

  return (
    <div className="space-y-6 animate-page-in">
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFF8FC] via-[#FCE7F3]/75 to-[#F3E8FF] border border-[#E6C5E9] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-full mauve-icon-btn text-white flex items-center justify-center shrink-0">
            <Bookmark className="w-5 h-5" />
          </span>
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D]">
              Saved Pet Tools
            </h1>
            <p className="text-xs sm:text-sm text-[#6E536D]">
              Your favourite tools stay bookmarked privately right in this browser.
            </p>
          </div>
        </div>
      </section>

      {savedTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {savedTools.map((tool) => (
            <CircularToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isSaved
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#EDD5EE] p-10 text-center">
          <Bookmark className="w-10 h-10 text-[#C278B8] mx-auto mb-3" />
          <h2 className="font-display font-extrabold text-lg text-[#581C4D]">
            No saved tools yet
          </h2>
          <p className="mt-1 text-sm text-[#6E536D]">
            Tap the heart or bookmark icon on any tool card to keep it handy here.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/tools')}
            className="mt-4 px-5 py-2.5 rounded-full mauve-pill-btn text-white text-xs font-extrabold cursor-pointer"
          >
            Explore 30 Pet Care Tools
          </button>
        </div>
      )}
    </div>
  );
}

export function InfoPage({
  kind,
  onNavigate,
}: {
  kind: 'about' | 'disclaimer' | 'privacy' | 'contact';
  onNavigate: (path: string) => void;
}) {
  const content = {
    about: {
      title: 'About RajPetBox',
      subtitle: 'Smart Pet Care. Happier Pets. · Part of the RajToolBox Network',
      icon: PawPrint,
      paragraphs: [
        'RajPetBox (rajpetbox.online) is a dedicated, tools-only pet care platform founded by Raj Singh Sengar as part of the RajToolBox Network.',
        'Instead of cluttered articles or pop-ups, RajPetBox focuses purely on 30 practical, privacy-friendly calculators, trackers, planners, organizers and checklists designed for dogs, cats and small companion pets across 10 countries.',
        'Every tool runs cleanly inside your browser with clear formulas, transparent label-based inputs and instant copy/export summaries you can share with family, sitters or your licensed veterinarian.',
      ],
    },
    disclaimer: {
      title: 'Educational Disclaimer & Safety Notes',
      subtitle: 'Please read before relying on health, nutrition, weight or budget estimates',
      icon: ShieldCheck,
      paragraphs: [
        'All calculators, trackers, planners and organizers on RajPetBox are strictly for educational and organizational purposes only. They do NOT provide veterinary diagnoses, medical advice, medication dosages, or official vaccination schedules.',
        'Dog pregnancy timelines, calorie targets (RER/DER), hydration ranges, dog/cat age estimates and weight progress trackers produce general approximations based on user-entered inputs. Every animal has unique needs determined with a licensed veterinarian.',
        'Country pages strictly set convenient currency and unit defaults (e.g., INR/kg, USD/lb) and do not represent local veterinary regulations or legal import requirements.',
        'If your pet shows urgent symptoms such as trouble breathing, collapse, severe pain, toxin ingestion, repeated vomiting or refusal to drink, contact an emergency veterinarian immediately.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      subtitle: 'Local-first privacy across all RajPetBox tools',
      icon: ShieldCheck,
      paragraphs: [
        'RajPetBox operates with a browser-local privacy model. Saved favourites, country unit preferences, weight logs, vaccination certificates, symptom journals, health records and daily checklists are stored directly in your device’s browser localStorage.',
        'RajPetBox does not require accounts, passwords or cloud uploads to use any of its 30 tools. Clearing your browser site data will remove locally saved logs.',
        'We do not sell personal pet profiles or store veterinary documents on external servers.',
      ],
    },
    contact: {
      title: 'Contact RajPetBox',
      subtitle: 'Questions, tool suggestions or bug reports',
      icon: Mail,
      paragraphs: [
        'RajPetBox is built and maintained by Raj Singh Sengar under the RajToolBox Network (https://rajpetbox.online).',
        'Have an idea for a new pet care calculator or spotted an issue with a formula or unit? Reach out via email at support@rajpetbox.online.',
        'Please do not send urgent veterinary questions by email—always contact your local licensed veterinarian or emergency animal clinic for medical care.',
      ],
    },
  }[kind];

  const Icon = content.icon;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-page-in">
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFF8FC] via-[#FCE7F3]/75 to-[#F3E8FF] border border-[#E6C5E9] p-6 sm:p-8">
        <div className="w-12 h-12 rounded-full mauve-icon-btn text-white flex items-center justify-center mb-4">
          <Icon className="w-5 h-5" />
        </div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D]">
          {content.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[#8B2F72]">{content.subtitle}</p>
      </section>

      <div className="rounded-3xl bg-white border border-[#EDD5EE] p-6 sm:p-8 space-y-4 text-sm text-[#4A3348] leading-relaxed shadow-[0_6px_18px_rgba(139,47,114,0.06)]">
        {content.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}

        <div className="pt-4 border-t border-[#F4E3F5] flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('/tools')}
            className="px-5 py-2.5 rounded-full mauve-pill-btn text-white text-xs font-extrabold cursor-pointer"
          >
            Explore All Tools
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-5 py-2.5 rounded-full bg-[#FCE7F3] text-[#581C4D] text-xs font-extrabold cursor-pointer"
          >
            Back to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}
