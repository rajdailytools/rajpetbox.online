import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, CategorySlug } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { getPublishedTools, PetTypeTag, ToolMeta, ToolTypeTag } from '../data/tools';
import { PetIcon } from './Icons';

export interface SearchFilterState {
  query: string;
  petType: PetTypeTag | '';
  category: CategorySlug | '';
  toolType: ToolTypeTag | '';
  country: string;
  sortBy: 'popular' | 'newest' | 'az';
}

export const DEFAULT_FILTERS: SearchFilterState = {
  query: '',
  petType: '',
  category: '',
  toolType: '',
  country: '',
  sortBy: 'popular',
};

export function filterAndSortTools(
  tools: ToolMeta[],
  filters: SearchFilterState
): ToolMeta[] {
  const q = filters.query.trim().toLowerCase();

  let matched = tools.filter((tool) => {
    if (filters.petType && filters.petType !== 'all') {
      if (!tool.petTypes.includes(filters.petType) && !tool.petTypes.includes('all')) {
        return false;
      }
    }
    if (filters.category && !tool.categories.includes(filters.category)) {
      return false;
    }
    if (filters.toolType && tool.toolType !== filters.toolType) {
      return false;
    }
    if (q) {
      const catNames = tool.categories
        .map((slug) => CATEGORIES.find((c) => c.slug === slug)?.name ?? '')
        .join(' ');
      const countryMatch = COUNTRIES.some(
        (c) =>
          (c.name.toLowerCase().includes(q) || c.currency.toLowerCase().includes(q)) &&
          tool.group === 'finance-planning'
      );
      const haystack = [
        tool.name,
        tool.shortDescription,
        tool.intro,
        tool.toolType,
        catNames,
        tool.keywords.join(' '),
        tool.petTypes.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q) && !countryMatch) {
        return false;
      }
    }
    return true;
  });

  if (filters.sortBy === 'popular') {
    matched = [...matched].sort(
      (a, b) => Number(b.popular) - Number(a.popular) || a.name.localeCompare(b.name)
    );
  } else if (filters.sortBy === 'newest') {
    matched = [...matched].sort(
      (a, b) =>
        Number(b.recentlyAdded) - Number(a.recentlyAdded) ||
        Number(b.popular) - Number(a.popular) ||
        a.name.localeCompare(b.name)
    );
  } else {
    matched = [...matched].sort((a, b) => a.name.localeCompare(b.name));
  }

  return matched;
}

const POPULAR_CHIPS = [
  'Dog Age',
  'Calorie',
  'Cat Food',
  'Pregnancy',
  'Vaccination',
  'Budget',
];

export function GlobalSearchBar({
  onNavigate,
  onApplyFilters,
  initialFilters,
  showChips = true,
  rememberedCountrySlug,
  onSelectCountry,
  autoFocusInput = false,
}: {
  onNavigate: (path: string) => void;
  onApplyFilters?: (filters: SearchFilterState) => void;
  initialFilters?: Partial<SearchFilterState>;
  showChips?: boolean;
  rememberedCountrySlug?: string;
  onSelectCountry?: (slug: string | null) => void;
  autoFocusInput?: boolean;
}) {
  const allTools = useMemo(() => getPublishedTools(), []);
  const [filters, setFilters] = useState<SearchFilterState>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });
  const [focused, setFocused] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocusInput) {
      inputRef.current?.focus();
    }
  }, [autoFocusInput]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const liveMatches = useMemo(
    () => filterAndSortTools(allTools, filters),
    [allTools, filters]
  );

  const activeFilterCount =
    Number(Boolean(filters.petType)) +
    Number(Boolean(filters.category)) +
    Number(Boolean(filters.toolType)) +
    Number(Boolean(filters.country));

  const submitSearch = (override?: Partial<SearchFilterState>) => {
    const next = { ...filters, ...override };
    setFilters(next);
    setFocused(false);
    setDrawerOpen(false);
    if (next.country && onSelectCountry) {
      onSelectCountry(next.country);
    }
    if (onApplyFilters) {
      onApplyFilters(next);
      return;
    }
    const params = new URLSearchParams();
    if (next.query.trim()) params.set('q', next.query.trim());
    if (next.petType) params.set('pet', next.petType);
    if (next.category) params.set('cat', next.category);
    if (next.toolType) params.set('type', next.toolType);
    if (next.country) params.set('country', next.country);
    if (next.sortBy !== 'popular') params.set('sort', next.sortBy);
    const qs = params.toString();
    onNavigate(qs ? `/tools?${qs}` : '/tools');
  };

  const clearAll = () => {
    const clean = { ...DEFAULT_FILTERS };
    setFilters(clean);
    onApplyFilters?.(clean);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Main pill search bar + mauve filter button (matches reference) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch();
        }}
        className="flex items-center gap-2.5 sm:gap-3"
      >
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-5 h-5 text-[#581C4D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={filters.query}
            onFocus={() => setFocused(true)}
            onChange={(e) => {
              const q = e.target.value;
              const next = { ...filters, query: q };
              setFilters(next);
              onApplyFilters?.(next);
            }}
            placeholder="Search pet tools, calculators or categories..."
            aria-label="Search pet tools, calculators or categories"
            className="w-full h-12 sm:h-[52px] pl-12 pr-10 rounded-full bg-white border border-[#E6CCE8] text-sm sm:text-[15px] text-[#241525] placeholder:text-[#8E738E] shadow-[0_6px_18px_rgba(139,47,114,0.09)] focus:outline-none focus:border-[#8B2F72] focus:ring-4 focus:ring-[#FCE7F3] transition-all"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => {
                const next = { ...filters, query: '' };
                setFilters(next);
                onApplyFilters?.(next);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FCE7F3] text-[#8B2F72] hover:bg-[#F3D1E5] flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open advanced filters"
          className="relative h-12 sm:h-[52px] px-4 sm:px-5 rounded-full mauve-pill-btn text-white inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-transform active:scale-95"
        >
          <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline text-sm font-bold">Filter</span>
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FCE7F3] text-[#581C4D] border border-[#8B2F72] text-[10px] font-extrabold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      </form>

      {/* Instant autocomplete dropdown */}
      {focused && (filters.query.trim().length > 0 || activeFilterCount > 0) && !onApplyFilters && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 rounded-3xl bg-white border border-[#E5C2E7] shadow-[0_18px_42px_rgba(88,28,77,0.18)] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#FBF1FA] border-b border-[#EDD5EE] flex items-center justify-between text-xs font-bold text-[#581C4D]">
            <span>{liveMatches.length} matching {liveMatches.length === 1 ? 'tool' : 'tools'}</span>
            <button
              type="button"
              onClick={() => submitSearch()}
              className="text-[#8B2F72] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              View all results <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          {liveMatches.length > 0 ? (
            <ul className="max-h-72 overflow-y-auto divide-y divide-[#F6EBF7]">
              {liveMatches.slice(0, 6).map((tool) => (
                <li key={tool.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      setFocused(false);
                      onNavigate(`/tools/${tool.slug}`);
                    }}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#FFF5FA] transition-colors text-left cursor-pointer"
                  >
                    <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] text-[#8B2F72] flex items-center justify-center shrink-0">
                      <PetIcon name={tool.icon} className="w-4.5 h-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-bold text-sm text-[#241525] truncate">
                        {tool.name}
                      </span>
                      <span className="block text-xs text-[#6E536D] truncate">
                        {tool.shortDescription}
                      </span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F3E8FF] text-[#581C4D] text-[10px] font-bold uppercase shrink-0">
                      {tool.toolType}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-6 text-center">
              <p className="font-display font-bold text-sm text-[#241525]">No tools matched “{filters.query}”</p>
              <p className="mt-1 text-xs text-[#6E536D]">Try searching dog, cat, food, calorie, budget, or vaccination.</p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-3 px-4 py-1.5 rounded-full bg-[#FCE7F3] text-[#8B2F72] text-xs font-bold cursor-pointer"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      )}

      {/* Popular search chips */}
      {showChips && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 sm:gap-2 px-1">
          <span className="text-[11px] font-bold text-[#8B2F72]/80 mr-0.5">Popular:</span>
          {POPULAR_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => submitSearch({ query: chip })}
              className="px-2.5 py-1 rounded-full bg-white border border-[#EDD5EE] hover:border-[#A64D91] hover:bg-[#FCE7F3]/70 text-[11px] font-semibold text-[#581C4D] transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Advanced Filter Modal/Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#241525]/35 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Pet Care Tools"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full sm:max-w-lg max-h-[88vh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] bg-white border border-[#E5C2E7] shadow-2xl p-5 sm:p-6 animate-page-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-extrabold text-lg text-[#581C4D]">
                  Filter Pet Care Tools
                </h2>
                <p className="text-xs text-[#6E536D]">
                  {liveMatches.length} matching {liveMatches.length === 1 ? 'tool' : 'tools'} available
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filter drawer"
                className="w-9 h-9 rounded-full bg-[#FCE7F3] text-[#581C4D] hover:bg-[#F3D1E5] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Pet Type */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#8B2F72] mb-2">
                  Pet Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: '', label: 'All Pets' },
                    { value: 'dog', label: 'Dogs' },
                    { value: 'cat', label: 'Cats' },
                    { value: 'small-pet', label: 'Small Pets' },
                  ].map((opt) => {
                    const active = filters.petType === opt.value;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            petType: opt.value as PetTypeTag | '',
                          }))
                        }
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#8B2F72] border-[#8B2F72] text-white'
                            : 'bg-[#FFF5FA] border-[#EDD5EE] text-[#581C4D] hover:border-[#A64D91]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Category */}
              <div>
                <label htmlFor="rpb-filter-cat" className="block text-xs font-extrabold uppercase tracking-wider text-[#8B2F72] mb-1.5">
                  Category
                </label>
                <select
                  id="rpb-filter-cat"
                  value={filters.category}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      category: e.target.value as CategorySlug | '',
                    }))
                  }
                  className="w-full h-11 px-3.5 rounded-2xl bg-[#FFF9FE] border border-[#E5C2E7] text-sm font-medium text-[#241525] focus:outline-none focus:border-[#8B2F72]"
                >
                  <option value="">All 15 Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tool Type */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#8B2F72] mb-2">
                  Tool Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: '', label: 'Any Type' },
                    { value: 'calculator', label: 'Calculator' },
                    { value: 'tracker', label: 'Tracker' },
                    { value: 'planner', label: 'Planner' },
                    { value: 'organizer', label: 'Organizer' },
                    { value: 'checklist', label: 'Checklist' },
                  ].map((opt) => {
                    const active = filters.toolType === opt.value;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            toolType: opt.value as ToolTypeTag | '',
                          }))
                        }
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#8B2F72] border-[#8B2F72] text-white'
                            : 'bg-[#FFF5FA] border-[#EDD5EE] text-[#581C4D] hover:border-[#A64D91]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Country */}
              <div>
                <label htmlFor="rpb-filter-country" className="block text-xs font-extrabold uppercase tracking-wider text-[#8B2F72] mb-1.5">
                  Country Units / Currency
                </label>
                <select
                  id="rpb-filter-country"
                  value={filters.country || rememberedCountrySlug || ''}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, country: e.target.value }))
                  }
                  className="w-full h-11 px-3.5 rounded-2xl bg-[#FFF9FE] border border-[#E5C2E7] text-sm font-medium text-[#241525] focus:outline-none focus:border-[#8B2F72]"
                >
                  <option value="">Default (No preference)</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.flag} {c.name} ({c.currency} · {c.weightUnit})
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label htmlFor="rpb-filter-sort" className="block text-xs font-extrabold uppercase tracking-wider text-[#8B2F72] mb-1.5">
                  Sort By
                </label>
                <select
                  id="rpb-filter-sort"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      sortBy: e.target.value as SearchFilterState['sortBy'],
                    }))
                  }
                  className="w-full h-11 px-3.5 rounded-2xl bg-[#FFF9FE] border border-[#E5C2E7] text-sm font-medium text-[#241525] focus:outline-none focus:border-[#8B2F72]"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Recently Added</option>
                  <option value="az">Name (A–Z)</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 h-11 rounded-full bg-[#FCE7F3] text-[#581C4D] hover:bg-[#F3D1E5] text-sm font-bold transition-colors cursor-pointer"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => submitSearch()}
                className="flex-[1.6] h-11 rounded-full mauve-pill-btn text-white text-sm font-bold transition-transform active:scale-95 cursor-pointer"
              >
                Show {liveMatches.length} {liveMatches.length === 1 ? 'Tool' : 'Tools'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
