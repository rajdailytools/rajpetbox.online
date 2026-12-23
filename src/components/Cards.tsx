import React, { useState } from 'react';
import { ArrowRight, Bookmark, ChevronDown, Heart } from 'lucide-react';
import { CategoryMeta } from '../data/categories';
import { CountryMeta } from '../data/countries';
import { ToolFaq, ToolMeta } from '../data/tools';
import { PetIcon } from './Icons';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'paw-print',
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#FCE7F3] via-[#F9EEFB] to-[#F3E8FF] text-[#8B2F72] ${className}`}
        role="img"
        aria-label={alt}
      >
        <PetIcon name={fallbackIcon} className="w-10 h-10 opacity-75" strokeWidth={1.75} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}

/**
 * Circular 3D Category Card matching the reference homepage carousel.
 */
export function CircularCategoryCard({
  category,
  toolCount,
  onNavigate,
  compact = false,
}: {
  category: CategoryMeta;
  toolCount: number;
  onNavigate: (path: string) => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(`/category/${category.slug}`)}
      className={`group relative flex flex-col items-center justify-start text-center rounded-full circle-category-ring transition-all duration-300 hover:-translate-y-1.5 cursor-pointer shrink-0 ${
        compact
          ? 'w-[146px] h-[146px] sm:w-[156px] sm:h-[156px] px-3 pt-3 pb-2.5'
          : 'w-full max-w-[196px] aspect-square mx-auto px-4 pt-4 pb-3.5'
      }`}
    >
      <div
        className={`relative rounded-full overflow-hidden flex items-center justify-center bg-gradient-to-br ${category.accentGradient} border-2 border-white shadow-inner transition-transform duration-300 group-hover:scale-105 ${
          compact ? 'w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] mb-1.5' : 'w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] mb-2'
        }`}
      >
        {category.image ? (
          <SafeImage
            src={category.image}
            alt={category.name}
            fallbackIcon={category.icon}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#8B2F72]">
            <PetIcon
              name={category.icon}
              className={compact ? 'w-7 h-7' : 'w-9 h-9'}
              strokeWidth={1.9}
            />
          </div>
        )}
      </div>

      <span
        className={`font-display font-extrabold text-[#241525] group-hover:text-[#8B2F72] transition-colors leading-tight line-clamp-2 ${
          compact ? 'text-[12.5px] sm:text-[13px]' : 'text-[13.5px] sm:text-[14.5px]'
        }`}
      >
        {compact ? category.shortName : category.name}
      </span>

      <span className="mt-auto inline-flex items-center px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#581C4D] to-[#8B2F72] text-white text-[10px] font-bold tracking-wide shadow-sm whitespace-nowrap">
        {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
      </span>
    </button>
  );
}

/**
 * Circular Tool Card used inside Category Pages (and circular showcase grids).
 * Preserves the exact circular icon card aesthetic requested by the user.
 */
export function CircularToolCard({
  tool,
  onNavigate,
  isSaved,
  onToggleSave,
}: {
  tool: ToolMeta;
  onNavigate: (path: string) => void;
  isSaved: boolean;
  onToggleSave: (slug: string) => void;
}) {
  return (
    <div className="group relative flex flex-col items-center text-center rounded-[2rem] bg-white border border-[#EDD5EE] hover:border-[#C278B8] p-5 sm:p-6 shadow-[0_6px_22px_rgba(139,47,114,0.08)] hover:shadow-[0_14px_34px_rgba(139,47,114,0.16)] transition-all duration-300 hover:-translate-y-1">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleSave(tool.slug);
        }}
        aria-label={isSaved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
        className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
          isSaved
            ? 'bg-[#8B2F72] border-[#8B2F72] text-white shadow-sm'
            : 'bg-[#FFF5FA] border-[#EEDAF0] text-[#8B2F72] hover:bg-[#FCE7F3]'
        }`}
      >
        <Heart className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
      </button>

      {/* Circular icon ring */}
      <button
        type="button"
        onClick={() => onNavigate(`/tools/${tool.slug}`)}
        className="w-24 h-24 sm:w-28 sm:h-28 rounded-full circle-category-ring flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105 cursor-pointer"
        aria-label={`Open ${tool.name}`}
      >
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#FCE7F3] via-[#F9EEFB] to-[#F3E8FF] border-2 border-white flex items-center justify-center text-[#8B2F72] shadow-inner">
          <PetIcon name={tool.icon} className="w-8 h-8 sm:w-9 sm:h-9" strokeWidth={1.85} />
        </div>
      </button>

      <div className="flex items-center gap-1.5 mb-2">
        <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8FF] text-[#581C4D] text-[10px] font-bold uppercase tracking-wider">
          {tool.toolType}
        </span>
      </div>

      <h3 className="font-display font-extrabold text-[15.5px] sm:text-base text-[#241525] group-hover:text-[#8B2F72] transition-colors leading-snug">
        <button
          type="button"
          onClick={() => onNavigate(`/tools/${tool.slug}`)}
          className="cursor-pointer"
        >
          {tool.name}
        </button>
      </h3>

      <p className="mt-1.5 text-[13px] text-[#6E536D] leading-relaxed line-clamp-2 max-w-[240px]">
        {tool.shortDescription}
      </p>

      <button
        type="button"
        onClick={() => onNavigate(`/tools/${tool.slug}`)}
        className="mt-4 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full mauve-pill-btn text-white text-xs font-bold transition-all cursor-pointer"
      >
        Open Tool
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}

/**
 * Standard sleek rounded Tool Card for Featured, Recently Added, and Search result grids.
 */
export function ToolCard({
  tool,
  onNavigate,
  isSaved,
  onToggleSave,
  badgeText,
}: {
  tool: ToolMeta;
  onNavigate: (path: string) => void;
  isSaved: boolean;
  onToggleSave: (slug: string) => void;
  badgeText?: string;
}) {
  return (
    <article className="group relative flex flex-col h-full rounded-3xl bg-white border border-[#EDD5EE] hover:border-[#C278B8] p-5 shadow-[0_6px_20px_rgba(139,47,114,0.07)] hover:shadow-[0_12px_30px_rgba(139,47,114,0.14)] transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3 mb-3.5">
        <button
          type="button"
          onClick={() => onNavigate(`/tools/${tool.slug}`)}
          className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] border border-[#EBCBE7] flex items-center justify-center text-[#8B2F72] shadow-sm group-hover:scale-105 transition-transform shrink-0 cursor-pointer"
          aria-label={`Open ${tool.name}`}
        >
          <PetIcon name={tool.icon} className="w-6 h-6" strokeWidth={1.9} />
        </button>

        <div className="flex items-center gap-1.5">
          {badgeText && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#FCE7F3] text-[#8B2F72] text-[10px] font-bold uppercase tracking-wide whitespace-nowrap">
              {badgeText}
            </span>
          )}
          <button
            type="button"
            onClick={() => onToggleSave(tool.slug)}
            aria-label={isSaved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#8B2F72] border-[#8B2F72] text-white'
                : 'bg-[#FFF5FA] border-[#EEDAF0] text-[#8B2F72] hover:bg-[#FCE7F3]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <h3 className="font-display font-extrabold text-[15.5px] text-[#241525] group-hover:text-[#8B2F72] transition-colors leading-snug">
        <button
          type="button"
          onClick={() => onNavigate(`/tools/${tool.slug}`)}
          className="text-left cursor-pointer"
        >
          {tool.name}
        </button>
      </h3>

      <p className="mt-1.5 text-[13px] text-[#6E536D] leading-relaxed line-clamp-2">
        {tool.shortDescription}
      </p>

      <div className="mt-auto pt-4 flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8B2F72]/80 bg-[#FBF1FA] border border-[#EEDAF0] px-2.5 py-0.5 rounded-full">
          {tool.toolType}
        </span>

        <button
          type="button"
          onClick={() => onNavigate(`/tools/${tool.slug}`)}
          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#8B2F72] group-hover:text-[#581C4D] transition-colors cursor-pointer"
        >
          Open Tool
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

/**
 * International Country Card matching the reference strip (Flag + Name + Units).
 */
export function CountryCard({
  country,
  onNavigate,
  isRemembered,
  compact = false,
}: {
  country: CountryMeta;
  onNavigate: (path: string) => void;
  isRemembered?: boolean;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(`/country/${country.slug}/`)}
      className={`group relative flex flex-col items-center justify-center text-center bg-white border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
        isRemembered
          ? 'border-[#8B2F72] ring-2 ring-[#FCE7F3] shadow-[0_6px_18px_rgba(139,47,114,0.16)]'
          : 'border-[#EDD5EE] hover:border-[#A64D91] shadow-[0_4px_12px_rgba(139,47,114,0.06)] hover:shadow-[0_8px_20px_rgba(139,47,114,0.12)]'
      } ${
        compact
          ? 'rounded-2xl px-2.5 py-2.5 min-w-[78px] sm:min-w-0'
          : 'rounded-3xl p-4 sm:p-5 h-full'
      }`}
    >
      {isRemembered && (
        <span className="absolute -top-2 right-2 px-2 py-0.5 rounded-full bg-[#8B2F72] text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
          Saved
        </span>
      )}
      <span
        className={`${compact ? 'text-[1.75rem]' : 'text-[2.25rem]'} leading-none select-none`}
        aria-hidden="true"
      >
        {country.flag}
      </span>
      <span
        className={`font-display font-extrabold text-[#241525] group-hover:text-[#8B2F72] transition-colors leading-tight ${
          compact ? 'mt-1 text-[11.5px] sm:text-xs whitespace-nowrap' : 'mt-2 text-sm'
        }`}
      >
        {country.name}
      </span>
      {!compact && (
        <>
          <span className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FBF1FA] border border-[#EEDAF0] text-[11px] font-bold text-[#8B2F72]">
            {country.currency} · {country.weightUnit}
          </span>
          <p className="mt-2 text-xs text-[#6E536D] leading-relaxed line-clamp-2">
            {country.shortNote}
          </p>
        </>
      )}
    </button>
  );
}

export function FaqAccordion({ faqs }: { faqs: ToolFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl border bg-white transition-colors ${
              isOpen ? 'border-[#C278B8] shadow-[0_6px_18px_rgba(139,47,114,0.08)]' : 'border-[#EDD5EE]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left cursor-pointer"
            >
              <span className="font-display font-bold text-sm sm:text-[15px] text-[#241525]">
                {faq.question}
              </span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                  isOpen ? 'bg-[#8B2F72] text-white rotate-180' : 'bg-[#FCE7F3] text-[#8B2F72]'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-4 sm:px-5 pb-4 text-sm text-[#6E536D] leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
