import React, { useState } from 'react';
import { ArrowRight, Bookmark, ChevronDown, PawPrint } from 'lucide-react';
import { ToolMeta, ToolFaq } from '../data/tools';
import { CategoryMeta, getCategoryBySlug } from '../data/categories';
import { PetIcon } from './Icons';

export function ToolCard({
  tool,
  onNavigate,
  isBookmarked,
  onToggleBookmark,
}: {
  tool: ToolMeta;
  onNavigate: (path: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
}) {
  const cat = getCategoryBySlug(tool.primaryCategory);

  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 shadow-[0_2px_12px_rgba(6,78,59,0.04)] hover:border-[#047857]/50 dark:hover:border-[#2DD4BF]/50 hover:-translate-y-0.5 transition-all duration-200">
      <div>
        {/* Top Row: Squircle icon left, Category + Bookmark right (exact RajToolBox master card) */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="h-12 w-12 rounded-2xl bg-[#A7F3D0]/35 dark:bg-[#064E3B] text-[#047857] dark:text-[#2DD4BF] flex items-center justify-center shrink-0 group-hover:bg-[#047857] group-hover:text-white transition-colors duration-200">
            <PetIcon name={tool.icon} className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-2.5 pt-1">
            {cat && (
              <span className="text-xs font-semibold text-[#047857] dark:text-[#2DD4BF] whitespace-nowrap">
                {cat.shortName}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(tool.slug);
              }}
              aria-label={isBookmarked ? `Remove ${tool.name} bookmark` : `Bookmark ${tool.name}`}
              title={isBookmarked ? 'Saved to bookmarks' : 'Save tool'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isBookmarked
                  ? 'text-[#047857] dark:text-[#2DD4BF] bg-[#A7F3D0]/30 dark:bg-[#064E3B]'
                  : 'text-[#64756E] dark:text-[#9AB5AC] hover:text-[#047857] dark:hover:text-[#2DD4BF]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="font-display text-lg font-bold text-[#16332B] dark:text-[#ECFDF5] leading-snug mb-2">
          <a
            href={`/tools/${tool.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/tools/${tool.slug}`);
            }}
            className="hover:text-[#047857] dark:hover:text-[#2DD4BF] transition-colors"
          >
            {tool.name}
          </a>
        </h3>
        <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC] line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      {/* Bottom Row: Divider + Open Tool -> & 100% FREE (exact RajToolBox card footer) */}
      <div className="mt-6 pt-4 border-t border-[#DCEAE4]/80 dark:border-[#1E4439] flex items-center justify-between gap-2">
        <a
          href={`/tools/${tool.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/tools/${tool.slug}`);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] dark:text-[#2DD4BF] group-hover:gap-2 transition-all whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowRight className="h-4 w-4" />
        </a>
        <span className="text-[11px] font-semibold tracking-wider text-[#64756E]/80 dark:text-[#9AB5AC]/80 whitespace-nowrap">
          100% FREE
        </span>
      </div>
    </article>
  );
}

export function CategoryCard({
  category,
  toolCount,
  onNavigate,
}: {
  category: CategoryMeta;
  toolCount: number;
  onNavigate: (path: string) => void;
}) {
  return (
    <a
      href={`/category/${category.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(`/category/${category.slug}`);
      }}
      className="group flex flex-col justify-between rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-5 sm:p-6 shadow-[0_2px_12px_rgba(6,78,59,0.03)] hover:border-[#047857]/50 dark:hover:border-[#2DD4BF]/50 hover:-translate-y-0.5 transition-all duration-200"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="h-11 w-11 rounded-2xl bg-[#A7F3D0]/35 dark:bg-[#064E3B] text-[#047857] dark:text-[#2DD4BF] flex items-center justify-center shrink-0 group-hover:bg-[#047857] group-hover:text-white transition-colors duration-200">
            <PetIcon name={category.icon} className="h-5 w-5" />
          </div>
          <span className="text-xs font-semibold text-[#64756E] dark:text-[#9AB5AC] tabular-nums whitespace-nowrap">
            {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
          </span>
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-[#16332B] dark:text-[#ECFDF5] mb-1.5">
          {category.name}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC] line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#DCEAE4]/80 dark:border-[#1E4439] flex items-center justify-between text-xs sm:text-sm font-semibold text-[#047857] dark:text-[#2DD4BF]">
        <span>Browse {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}</span>
        <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </a>
  );
}

export function FaqAccordion({ items }: { items: ToolFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="font-display text-sm sm:text-base font-semibold text-[#16332B] dark:text-[#ECFDF5]">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#047857] dark:text-[#2DD4BF] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-0 text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC] border-t border-[#DCEAE4]/50 dark:border-[#1E4439]/60">
                <div className="pt-3">{item.answer}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#115E59] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <PawPrint className="h-10 w-10 text-[#A7F3D0] mb-2" />
        <span className="font-display text-sm font-semibold text-[#FFFDF5]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
