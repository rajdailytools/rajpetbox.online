import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ListChecks,
} from 'lucide-react';
import { getCategoryBySlug } from '../data/categories';
import { CountryMeta } from '../data/countries';
import { getToolBySlug, ToolMeta } from '../data/tools';
import { FaqAccordion, ToolCard } from '../components/Cards';
import { PetIcon } from '../components/Icons';
import { ToolRenderer } from '../components/tools/ToolRenderer';

export function ToolDetailPage({
  tool,
  onNavigate,
  isSaved,
  onToggleSave,
  savedSlugs,
  rememberedCountry,
}: {
  tool: ToolMeta;
  onNavigate: (path: string) => void;
  isSaved: boolean;
  onToggleSave: (slug: string) => void;
  savedSlugs: string[];
  rememberedCountry?: CountryMeta;
}) {
  const primaryCat = getCategoryBySlug(tool.primaryCategory);
  const relatedTools = useMemo(
    () =>
      tool.relatedSlugs
        .map((slug) => getToolBySlug(slug))
        .filter((t): t is ToolMeta => Boolean(t)),
    [tool.relatedSlugs]
  );

  return (
    <div className="space-y-7 animate-page-in">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#6E536D]">
        <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#8B2F72] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#C278B8]" />
        {primaryCat && (
          <>
            <button
              type="button"
              onClick={() => onNavigate(`/category/${primaryCat.slug}`)}
              className="hover:text-[#8B2F72] cursor-pointer"
            >
              {primaryCat.name}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#C278B8]" />
          </>
        )}
        <span className="text-[#581C4D] font-bold">{tool.name}</span>
      </nav>

      {/* Tool Hero Header */}
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFF9FD] via-[#FCE7F3]/70 to-[#F3E8FF] border border-[#E6C5E9] p-5 sm:p-7 shadow-[0_10px_28px_rgba(139,47,114,0.09)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full circle-category-ring flex items-center justify-center shrink-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] border-2 border-white flex items-center justify-center text-[#8B2F72]">
              <PetIcon name={tool.icon} className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.9} />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#581C4D] to-[#8B2F72] text-white text-[10.5px] font-bold uppercase tracking-wider">
                {tool.toolType}
              </span>
              {primaryCat && (
                <button
                  type="button"
                  onClick={() => onNavigate(`/category/${primaryCat.slug}`)}
                  className="px-2.5 py-0.5 rounded-full bg-white border border-[#E5C2E7] text-[#8B2F72] text-[10.5px] font-bold hover:bg-[#FCE7F3] cursor-pointer"
                >
                  {primaryCat.shortName}
                </button>
              )}
              {rememberedCountry && (
                <button
                  type="button"
                  onClick={() => onNavigate(`/country/${rememberedCountry.slug}/`)}
                  className="px-2.5 py-0.5 rounded-full bg-[#F3E8FF] border border-[#DFC6F2] text-[#581C4D] text-[10.5px] font-bold cursor-pointer"
                >
                  {rememberedCountry.flag} {rememberedCountry.currency} · {rememberedCountry.weightUnit}
                </button>
              )}
            </div>

            <h1 className="font-display font-extrabold text-xl sm:text-3xl text-[#581C4D] leading-tight">
              {tool.name}
            </h1>
            <p className="mt-1.5 text-sm text-[#5C415A] leading-relaxed max-w-2xl">
              {tool.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(tool.slug)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-extrabold border transition-all shrink-0 cursor-pointer ${
              isSaved
                ? 'bg-[#8B2F72] border-[#8B2F72] text-white shadow-sm'
                : 'bg-white border-[#E5C2E7] text-[#581C4D] hover:bg-[#FCE7F3]'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Saved' : 'Save Tool'}
          </button>
        </div>
      </section>

      {/* Interactive Tool Workspace */}
      <section aria-label={`${tool.name} calculator workspace`}>
        <ToolRenderer
          toolId={tool.id}
          defaultCurrency={rememberedCountry?.currency ?? 'USD'}
          defaultWeightUnit={rememberedCountry?.weightUnit ?? 'kg'}
        />
      </section>

      {/* Info Panels: How To Use, Formula & Example, Safety Notes */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        <div className="rounded-3xl bg-white border border-[#EDD5EE] p-5 shadow-[0_6px_18px_rgba(139,47,114,0.06)]">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-full bg-[#FCE7F3] text-[#8B2F72] flex items-center justify-center">
              <ListChecks className="w-4 h-4" />
            </span>
            <h2 className="font-display font-extrabold text-base text-[#581C4D]">
              How to Use
            </h2>
          </div>
          <ol className="space-y-2 text-xs sm:text-[13px] text-[#5C415A] leading-relaxed list-decimal list-inside">
            {tool.howToUse.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="rounded-3xl bg-white border border-[#EDD5EE] p-5 shadow-[0_6px_18px_rgba(139,47,114,0.06)]">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-full bg-[#F3E8FF] text-[#8B2F72] flex items-center justify-center">
              <Calculator className="w-4 h-4" />
            </span>
            <h2 className="font-display font-extrabold text-base text-[#581C4D]">
              Formula &amp; Example
            </h2>
          </div>
          <p className="text-xs sm:text-[13px] text-[#241525] font-medium bg-[#FFF8FC] border border-[#F2E0F3] rounded-2xl p-3 leading-relaxed">
            {tool.formulaNote}
          </p>
          <ul className="mt-3 space-y-1.5 text-xs text-[#6E536D]">
            {tool.exampleSteps.map((step) => (
              <li key={step} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8B2F72] shrink-0 mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white border border-[#F3D1E5] p-5 shadow-[0_6px_18px_rgba(139,47,114,0.06)]">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-full bg-[#FFF0F6] text-[#8B2F72] flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h2 className="font-display font-extrabold text-base text-[#581C4D]">
              Safety Notes
            </h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-[13px] text-[#5C415A] leading-relaxed">
            {tool.safetyNotes.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B2F72] shrink-0 mt-1.5" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      {tool.faqs.length > 0 && (
        <section>
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#581C4D] mb-3.5">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={tool.faqs} />
        </section>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section>
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#581C4D] mb-3.5">
            Related Pet Care Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedTools.map((rt) => (
              <ToolCard
                key={rt.slug}
                tool={rt}
                onNavigate={onNavigate}
                isSaved={savedSlugs.includes(rt.slug)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
