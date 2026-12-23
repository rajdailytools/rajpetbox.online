import React, { useMemo } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, CategoryMeta } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { CircularCategoryCard, CircularToolCard, SafeImage } from '../components/Cards';
import { PetIcon } from '../components/Icons';

export function CategoryPage({
  category,
  onNavigate,
  savedSlugs,
  onToggleSave,
}: {
  category: CategoryMeta;
  onNavigate: (path: string) => void;
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}) {
  const tools = useMemo(() => getToolsByCategory(category.slug), [category.slug]);
  const relatedCategories = useMemo(
    () => CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 6),
    [category.slug]
  );

  return (
    <div className="space-y-8 animate-page-in">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#6E536D]">
        <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#8B2F72] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#C278B8]" />
        <button type="button" onClick={() => onNavigate('/categories')} className="hover:text-[#8B2F72] cursor-pointer">
          Categories
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#C278B8]" />
        <span className="text-[#581C4D] font-bold">{category.name}</span>
      </nav>

      {/* Category Hero */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFF8FC] via-[#FCE7F3]/75 to-[#F3E8FF] border border-[#E6C5E9] p-6 sm:p-8 shadow-[0_12px_32px_rgba(139,47,114,0.10)]">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full circle-category-ring p-2.5 shrink-0">
            <div className={`w-full h-full rounded-full overflow-hidden bg-gradient-to-br ${category.accentGradient} border-2 border-white flex items-center justify-center`}>
              {category.image ? (
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  fallbackIcon={category.icon}
                  className="w-full h-full object-cover"
                />
              ) : (
                <PetIcon name={category.icon} className="w-12 h-12 text-[#8B2F72]" strokeWidth={1.8} />
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="px-3 py-0.5 rounded-full bg-gradient-to-r from-[#581C4D] to-[#8B2F72] text-white text-[11px] font-bold uppercase tracking-wider">
                {tools.length} {tools.length === 1 ? 'Tool' : 'Tools'}
              </span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D] leading-tight">
              {category.name}
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-[#5C415A] leading-relaxed max-w-2xl">
              {category.intro}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/categories')}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5C2E7] hover:bg-[#FCE7F3] text-xs font-bold text-[#581C4D] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All 15 Categories
            </button>
          </div>
        </div>
      </section>

      {/* Circular Icon Cards Grid for Tools in this Category */}
      <section aria-labelledby="rpb-cat-tools-heading">
        <div className="mb-4">
          <h2 id="rpb-cat-tools-heading" className="font-display font-extrabold text-lg sm:text-xl text-[#241525]">
            Tools in {category.shortName}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E536D]">
            Select any circular tool card below to launch the interactive calculator, tracker or planner.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {tools.map((tool) => (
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

      {/* Related Circular Categories */}
      <section className="pt-2">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="font-display font-extrabold text-lg text-[#581C4D]">
            Explore More Categories
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/categories')}
            className="text-xs font-extrabold text-[#8B2F72] hover:underline cursor-pointer"
          >
            View all 15 →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {relatedCategories.map((cat) => (
            <CircularCategoryCard
              key={cat.slug}
              category={cat}
              toolCount={getToolsByCategory(cat.slug).length}
              onNavigate={onNavigate}
              compact
            />
          ))}
        </div>
      </section>
    </div>
  );
}
