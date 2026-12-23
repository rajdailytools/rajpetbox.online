import React, { useMemo } from 'react';
import { Check, ChevronRight, Globe2, Info, Pin } from 'lucide-react';
import { COUNTRIES, CountryMeta } from '../data/countries';
import { getPublishedTools } from '../data/tools';
import { CircularToolCard, CountryCard } from '../components/Cards';

export function CountryPage({
  country,
  onNavigate,
  savedSlugs,
  onToggleSave,
  rememberedCountry,
  onSelectCountry,
}: {
  country: CountryMeta;
  onNavigate: (path: string) => void;
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
  rememberedCountry?: CountryMeta;
  onSelectCountry: (slug: string | null) => void;
}) {
  const isRemembered = rememberedCountry?.slug === country.slug;

  const localizedTools = useMemo(() => {
    const all = getPublishedTools();
    // Highlight finance/budget/weight/nutrition tools that directly adapt currency & units first
    return [...all].sort((a, b) => {
      const aScore =
        (a.group === 'finance-planning' ? 3 : 0) +
        (a.categories.includes('pet-weight-growth-tools') || a.categories.includes('pet-food-nutrition-tools') ? 2 : 0) +
        (a.popular ? 1 : 0);
      const bScore =
        (b.group === 'finance-planning' ? 3 : 0) +
        (b.categories.includes('pet-weight-growth-tools') || b.categories.includes('pet-food-nutrition-tools') ? 2 : 0) +
        (b.popular ? 1 : 0);
      return bScore - aScore || a.name.localeCompare(b.name);
    });
  }, []);

  const otherCountries = useMemo(
    () => COUNTRIES.filter((c) => c.slug !== country.slug),
    [country.slug]
  );

  return (
    <div className="space-y-8 animate-page-in">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#6E536D]">
        <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#8B2F72] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#C278B8]" />
        <button type="button" onClick={() => onNavigate('/countries')} className="hover:text-[#8B2F72] cursor-pointer">
          Countries
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#C278B8]" />
        <span className="text-[#581C4D] font-bold">{country.name}</span>
      </nav>

      {/* Country Hero */}
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFF8FC] via-[#FCE7F3]/75 to-[#F3E8FF] border border-[#E6C5E9] p-6 sm:p-8 shadow-[0_12px_32px_rgba(139,47,114,0.10)]">
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 text-center sm:text-left">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full circle-category-ring flex items-center justify-center shrink-0">
            <span className="text-[3.4rem] leading-none select-none" aria-hidden="true">
              {country.flag}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white border border-[#E5C2E7] text-[11px] font-bold text-[#8B2F72]">
                <Globe2 className="w-3 h-3" /> {country.region}
              </span>
              <span className="px-3 py-0.5 rounded-full bg-gradient-to-r from-[#581C4D] to-[#8B2F72] text-white text-[11px] font-bold">
                {country.currency} ({country.currencySymbol.trim()}) · {country.weightUnit} · {country.volumeUnit}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D]">
              Pet Care Tools for {country.name}
            </h1>
            <p className="mt-2 text-sm text-[#5C415A] leading-relaxed max-w-2xl">
              {country.shortNote}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <button
                type="button"
                onClick={() => onSelectCountry(isRemembered ? null : country.slug)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  isRemembered
                    ? 'bg-white border-2 border-[#8B2F72] text-[#8B2F72] shadow-sm'
                    : 'mauve-pill-btn text-white'
                }`}
              >
                {isRemembered ? (
                  <>
                    <Check className="w-4 h-4" />
                    Remembered as My Country (Click to Clear)
                  </>
                ) : (
                  <>
                    <Pin className="w-4 h-4" />
                    Remember {country.name} ({country.currency} · {country.weightUnit})
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Non-legal disclaimer */}
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white/85 border border-[#E5C2E7] p-3.5 text-xs text-[#5C415A] leading-relaxed">
          <Info className="w-4 h-4 text-[#8B2F72] shrink-0 mt-0.5" />
          <p>
            Country selection only sets convenient display defaults for <strong>currency ({country.currency})</strong> and <strong>measurement units ({country.weightUnit} / {country.volumeUnit})</strong> inside RajPetBox calculators. It does not represent country-specific veterinary regulations, mandatory vaccination schedules or import/travel laws. Always confirm official rules with your licensed veterinarian and local authorities.
          </p>
        </div>
      </section>

      {/* Tools Grid using CircularToolCard */}
      <section>
        <div className="mb-4">
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#241525]">
            Recommended Tools for {country.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E536D]">
            Budget, cost, weight and nutrition tools shown first. Save {country.name} above to pre-fill {country.currency} and {country.weightUnit} defaults automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {localizedTools.slice(0, 12).map((tool) => (
            <CircularToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isSaved={savedSlugs.includes(tool.slug)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>

      {/* Switch Country */}
      <section>
        <h2 className="font-display font-extrabold text-lg text-[#581C4D] mb-3.5">
          Explore Other Countries
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
          {otherCountries.map((c) => (
            <CountryCard
              key={c.slug}
              country={c}
              onNavigate={onNavigate}
              isRemembered={rememberedCountry?.slug === c.slug}
              compact
            />
          ))}
        </div>
      </section>
    </div>
  );
}
