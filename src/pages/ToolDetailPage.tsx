import React from 'react';
import {
  ChevronRight,
  Bookmark,
  ShieldAlert,
  BookOpen,
  ListChecks,
  Lightbulb,
  Calculator,
} from 'lucide-react';
import { ToolMeta, getToolBySlug } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { getPublishedArticles, getDraftArticles } from '../data/articles';
import { ToolRenderer } from '../components/tools/ToolRenderer';
import { FaqAccordion, ToolCard } from '../components/Cards';
import { PetIcon } from '../components/Icons';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';

export function ToolDetailPage({
  tool,
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  tool: ToolMeta;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const category = getCategoryBySlug(tool.primaryCategory);
  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolMeta => Boolean(t));

  const publishedRelatedArticles = getPublishedArticles().filter((a) =>
    a.relatedToolSlugs.includes(tool.slug)
  );
  const draftRelatedArticles = getDraftArticles().filter((a) =>
    a.relatedToolSlugs.includes(tool.slug)
  );

  const isBookmarked = bookmarks.includes(tool.slug);

  useSeo({
    title: tool.seoTitle,
    description: tool.seoDescription,
    canonicalPath: `/tools/${tool.slug}`,
    jsonLd: [
      {
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        url: `${SITE_ORIGIN}/tools/${tool.slug}`,
        description: tool.seoDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajPetBox',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_ORIGIN}/`,
          },
          ...(category
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: category.name,
                  item: `${SITE_ORIGIN}/category/${category.slug}`,
                },
              ]
            : []),
          {
            '@type': 'ListItem',
            position: category ? 3 : 2,
            name: tool.name,
            item: `${SITE_ORIGIN}/tools/${tool.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: tool.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* 1. Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64756E] dark:text-[#9AB5AC]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#047857] dark:hover:text-[#2DD4BF]"
        >
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5" />
        {category && (
          <>
            <a
              href={`/category/${category.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/category/${category.slug}`);
              }}
              className="hover:text-[#047857] dark:hover:text-[#2DD4BF]"
            >
              {category.name}
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
          </>
        )}
        <span className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">{tool.name}</span>
      </nav>

      {/* 2. Tool Title & Introduction */}
      <header className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-13 w-13 rounded-2xl bg-[#A7F3D0]/40 dark:bg-[#064E3B] text-[#047857] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
              <PetIcon name={tool.icon} className="h-6 w-6" />
            </div>
            <div>
              {category && (
                <div className="text-xs font-bold tracking-wider text-[#047857] dark:text-[#2DD4BF] mb-1">
                  {category.name.toUpperCase()} · 100% FREE IN-BROWSER
                </div>
              )}
              <h1
                className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#16332B] dark:text-[#ECFDF5]"
                style={{ textWrap: 'balance' }}
              >
                {tool.name}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(tool.slug)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors shrink-0 cursor-pointer ${
              isBookmarked
                ? 'border-[#047857] bg-[#047857] text-white'
                : 'border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] text-[#16332B] dark:text-[#ECFDF5] hover:border-[#047857]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save Tool'}</span>
          </button>
        </div>

        <p className="text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC] max-w-3xl">
          {tool.intro}
        </p>
      </header>

      {/* 3. Main Working Tool & Results Panel */}
      <section
        aria-label={`${tool.name} interactive calculator`}
        className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-5 sm:p-8 shadow-[0_6px_28px_rgba(6,78,59,0.06)]"
      >
        <ToolRenderer toolId={tool.id} />
      </section>

      {/* 4. Calculation Explanation & 5. Step-by-Step Example */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2.5 text-[#047857] dark:text-[#2DD4BF]">
            <Calculator className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-[#16332B] dark:text-[#ECFDF5]">
              Calculation Explanation
            </h2>
          </div>
          <div className="text-xs font-semibold text-[#047857] dark:text-[#2DD4BF]">
            {tool.formulaTitle}
          </div>
          <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
            {tool.formulaExplanation}
          </p>
        </section>

        <section className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2.5 text-[#9A742B] dark:text-[#E9D5A3]">
            <Lightbulb className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-[#16332B] dark:text-[#ECFDF5]">
              Step-by-Step Example
            </h2>
          </div>
          <div className="text-xs font-semibold text-[#9A742B] dark:text-[#E9D5A3]">
            {tool.exampleTitle}
          </div>
          <ol className="space-y-2 text-sm text-[#64756E] dark:text-[#9AB5AC] list-decimal list-inside">
            {tool.exampleSteps.map((step, i) => (
              <li key={i} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* 6. How to Use & 7. Important Safety Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2.5 text-[#047857] dark:text-[#2DD4BF]">
            <ListChecks className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-[#16332B] dark:text-[#ECFDF5]">
              How to Use This Tool
            </h2>
          </div>
          <ol className="space-y-2 text-sm text-[#64756E] dark:text-[#9AB5AC] list-decimal list-inside">
            {tool.howToUse.map((step, i) => (
              <li key={i} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-3xl border border-[#E9D5A3]/70 dark:border-[#E9D5A3]/30 bg-[#FFFDF5] dark:bg-[#132B24] p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2.5 text-[#9A742B] dark:text-[#E9D5A3]">
            <ShieldAlert className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-[#16332B] dark:text-[#ECFDF5]">
              Important Safety Notes
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-[#4F5D57] dark:text-[#B8D0C8] list-disc list-inside">
            {tool.safetyNotes.map((note, i) => (
              <li key={i} className="leading-relaxed">
                {note}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 8. FAQs */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-[#16332B] dark:text-[#ECFDF5]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={tool.faqs} />
      </section>

      {/* 9. Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-extrabold text-[#16332B] dark:text-[#ECFDF5]">
            Related Pet Care Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedTools.map((rel) => (
              <ToolCard
                key={rel.slug}
                tool={rel}
                onNavigate={onNavigate}
                isBookmarked={bookmarks.includes(rel.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>
      )}

      {/* 10. Related Articles (Strict Draft vs. Published Policy) */}
      <section className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-5 w-5 text-[#047857] dark:text-[#2DD4BF]" />
          <h2 className="font-display text-xl font-bold text-[#16332B] dark:text-[#ECFDF5]">
            Related Pet Care Guides
          </h2>
        </div>

        {publishedRelatedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {publishedRelatedArticles.map((art) => (
              <a
                key={art.slug}
                href={`/articles/${art.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/articles/${art.slug}`);
                }}
                className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] p-4 hover:border-[#047857] transition-colors"
              >
                <div className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">{art.title}</div>
                <p className="mt-1 text-xs text-[#64756E] dark:text-[#9AB5AC]">{art.summary}</p>
              </a>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-[#64756E] dark:text-[#9AB5AC]">
              Related educational guides are currently in editorial draft review and will be published here once approved:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(draftRelatedArticles.length > 0 ? draftRelatedArticles : getDraftArticles().slice(0, 2)).map(
                (draft) => (
                  <div
                    key={draft.slug}
                    className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-[#F5FAF8] dark:bg-[#091A16] p-4"
                  >
                    <div className="text-xs font-semibold text-[#9A742B] dark:text-[#E9D5A3]">
                      Draft · Awaiting Publication
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
                      {draft.title}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
