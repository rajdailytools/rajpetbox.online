import React, { useState } from 'react';
import {
  ChevronRight,
  Search,
  Bookmark,
  Clock,
  ShieldAlert,
  Mail,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { CATEGORIES, CategoryMeta, CategorySlug, getCategoryBySlug } from '../data/categories';
import { getPublishedTools, getToolsByCategory } from '../data/tools';
import { getDraftArticles, getPublishedArticles } from '../data/articles';
import { CategoryCard, ToolCard } from '../components/Cards';
import { PetIcon } from '../components/Icons';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';

// ============================================================================
// ALL TOOLS DIRECTORY (/tools)
// ============================================================================
export function AllToolsPage({
  initialQuery = '',
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  initialQuery?: string;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [onlySaved, setOnlySaved] = useState(false);

  const allTools = getPublishedTools();

  useSeo({
    title: 'All 18 Free Pet Care Calculators & Tools | RajPetBox',
    description:
      'Browse all 18 free, client-side dog and cat care calculators, nutrition planners, growth trackers, and expense estimators on RajPetBox.',
    canonicalPath: '/tools',
    noIndex: Boolean(initialQuery.trim()),
    jsonLd: {
      '@type': 'CollectionPage',
      name: 'All Pet Care Calculators & Tools',
      url: `${SITE_ORIGIN}/tools`,
      description: 'Directory of all 18 published pet care calculators and planners on RajPetBox.',
    },
  });

  const q = query.trim().toLowerCase();
  const filtered = allTools.filter((t) => {
    if (onlySaved && !bookmarks.includes(t.slug)) return false;
    if (selectedCategory !== 'all' && !t.categories.includes(selectedCategory as CategorySlug)) {
      return false;
    }
    if (!q) return true;
    return (
      t.name.toLowerCase().includes(q) ||
      t.shortDescription.toLowerCase().includes(q) ||
      t.categories.some((c) => c.replace('-', ' ').includes(q))
    );
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64756E] dark:text-[#9AB5AC]">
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
        <span className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">All Tools</span>
      </nav>

      <header className="space-y-3">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16332B] dark:text-[#ECFDF5]">
          All 18 Pet Care Calculators &amp; Tools
        </h1>
        <p className="text-base text-[#64756E] dark:text-[#9AB5AC] max-w-2xl">
          Filter by category, search by keyword, or view your saved bookmarks. Every calculator runs instantly and privately in your browser.
        </p>
      </header>

      {/* Search & Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#047857] dark:text-[#2DD4BF] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools by name, species, or keyword..."
              className="w-full rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] pl-11 pr-4 py-3 text-sm text-[#16332B] dark:text-[#ECFDF5] focus:border-[#047857] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlySaved((v) => !v)}
            className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              onlySaved
                ? 'bg-[#047857] border-[#047857] text-white'
                : 'bg-white dark:bg-[#0F2721] border-[#DCEAE4] dark:border-[#1E4439] text-[#16332B] dark:text-[#ECFDF5]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${onlySaved ? 'fill-current' : ''}`} />
            <span>Saved ({bookmarks.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#047857] text-white'
                : 'bg-white dark:bg-[#0F2721] border border-[#DCEAE4] dark:border-[#1E4439] text-[#16332B] dark:text-[#ECFDF5] hover:border-[#047857]'
            }`}
          >
            All Categories ({allTools.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-[#047857] text-white'
                  : 'bg-white dark:bg-[#0F2721] border border-[#DCEAE4] dark:border-[#1E4439] text-[#16332B] dark:text-[#ECFDF5] hover:border-[#047857]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[#16332B] dark:text-[#ECFDF5]">
            No tools match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setOnlySaved(false);
            }}
            className="rounded-xl bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              onNavigate={onNavigate}
              isBookmarked={bookmarks.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// CATEGORY PAGE (/category/:slug)
// ============================================================================
export function CategoryPage({
  category,
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  category: CategoryMeta;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const tools = getToolsByCategory(category.slug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  useSeo({
    title: category.seoTitle,
    description: category.seoDescription,
    canonicalPath: `/category/${category.slug}`,
    jsonLd: [
      {
        '@type': 'CollectionPage',
        name: `${category.name} Tools`,
        url: `${SITE_ORIGIN}/category/${category.slug}`,
        description: category.seoDescription,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: category.name,
            item: `${SITE_ORIGIN}/category/${category.slug}`,
          },
        ],
      },
    ],
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64756E] dark:text-[#9AB5AC]">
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
        <a
          href="/tools"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/tools');
          }}
          className="hover:text-[#047857] dark:hover:text-[#2DD4BF]"
        >
          Categories
        </a>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">{category.name}</span>
      </nav>

      <header className="flex flex-col sm:flex-row sm:items-start gap-5">
        <div className="h-14 w-14 rounded-2xl bg-[#A7F3D0]/40 dark:bg-[#064E3B] text-[#047857] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
          <PetIcon name={category.icon} className="h-7 w-7" />
        </div>
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-bold tracking-wider text-[#047857] dark:text-[#2DD4BF]">
            {tools.length} PUBLISHED {tools.length === 1 ? 'TOOL' : 'TOOLS'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16332B] dark:text-[#ECFDF5]">
            {category.name} Calculators &amp; Tools
          </h1>
          <p className="text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
            {category.intro}
          </p>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => (
          <ToolCard
            key={tool.slug}
            tool={tool}
            onNavigate={onNavigate}
            isBookmarked={bookmarks.includes(tool.slug)}
            onToggleBookmark={onToggleBookmark}
          />
        ))}
      </section>

      <section className="pt-6 border-t border-[#DCEAE4] dark:border-[#1E4439] space-y-5">
        <h2 className="font-display text-2xl font-extrabold text-[#16332B] dark:text-[#ECFDF5]">
          Explore Other Categories
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {otherCategories.map((cat) => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              toolCount={getToolsByCategory(cat.slug).length}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// ARTICLES HUB (/articles) — Strict Draft Filtering & No Placeholder Publishing
// ============================================================================
export function ArticlesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const published = getPublishedArticles();
  const drafts = getDraftArticles();

  useSeo({
    title: 'Pet Care Guides & Editorial Library | RajPetBox',
    description:
      'Editorial library for RajPetBox pet care guides. Four foundational dog, cat, nutrition, and preventive care guides are currently held in draft status awaiting approval.',
    canonicalPath: '/articles',
    noIndex: published.length === 0,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64756E] dark:text-[#9AB5AC]">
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
        <span className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">Pet Guides</span>
      </nav>

      <header className="space-y-3">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16332B] dark:text-[#ECFDF5]">
          Pet Care Guides &amp; Articles
        </h1>
        <p className="text-base text-[#64756E] dark:text-[#9AB5AC] max-w-3xl">
          RajPetBox follows strict editorial standards: we never publish placeholder or incomplete articles. The four foundational guides below are configured as draft-ready entries (excluded from sitemap.xml and search indexing) until final founder approval.
        </p>
      </header>

      <div className="rounded-2xl border border-[#E9D5A3]/70 dark:border-[#E9D5A3]/30 bg-[#FFFDF5] dark:bg-[#132B24] p-4 flex items-start gap-3 text-sm text-[#4F5D57] dark:text-[#B8D0C8]">
        <FileText className="h-5 w-5 text-[#9A742B] dark:text-[#E9D5A3] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[#16332B] dark:text-[#ECFDF5]">
            Editorial Status: {published.length} Published · {drafts.length} Drafts Held
          </strong>
          <p className="mt-1">
            Draft articles are automatically excluded from <code className="font-mono text-xs">sitemap.xml</code>, public search results, and <code className="font-mono text-xs">Article</code> structured data until marked published.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {drafts.map((article, idx) => {
          const cat = getCategoryBySlug(article.category);
          return (
            <article
              key={article.slug}
              className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#047857] dark:text-[#2DD4BF]">
                  0{idx + 1}. {cat?.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#9A742B] dark:text-[#E9D5A3]">
                  <Clock className="h-3.5 w-3.5" />
                  Draft — Not Published (Excluded from Sitemap)
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#16332B] dark:text-[#ECFDF5]">
                {article.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
                {article.summary}
              </p>
              <div className="rounded-2xl bg-[#F5FAF8] dark:bg-[#091A16] border border-[#DCEAE4] dark:border-[#1E4439] p-4">
                <div className="text-xs font-bold text-[#16332B] dark:text-[#ECFDF5] mb-2">
                  Planned Editorial Outline (Draft)
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#64756E] dark:text-[#9AB5AC] list-disc list-inside">
                  {article.outlineTopics.map((topic, i) => (
                    <li key={i}>{topic}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#64756E] dark:text-[#9AB5AC]">
                <span>Related live tools:</span>
                {article.relatedToolSlugs.map((slug) => (
                  <a
                    key={slug}
                    href={`/tools/${slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/tools/${slug}`);
                    }}
                    className="font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline"
                  >
                    {slug.replace(/-/g, ' ')}
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// INFO PAGES (/about, /privacy, /disclaimer, /contact)
// ============================================================================
export function InfoPage({
  page,
  onNavigate,
}: {
  page: 'about' | 'privacy' | 'disclaimer' | 'contact';
  onNavigate: (path: string) => void;
}) {
  const [contactSent, setContactSent] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);

  const metaMap = {
    about: {
      title: 'About RajPetBox – A RajToolBox Network Website',
      description:
        'Learn about RajPetBox (rajpetbox.online), part of the RajToolBox Network founded by Raj Singh Sengar to deliver free, privacy-first pet care tools.',
      heading: 'About RajPetBox',
    },
    privacy: {
      title: 'Privacy Policy – Client-Side Pet Tools | RajPetBox',
      description:
        'RajPetBox processes all pet calculators, weight logs, vaccination records, and budgets locally in your browser without uploading personal pet data.',
      heading: 'Privacy Policy',
    },
    disclaimer: {
      title: 'Veterinary & Medical Disclaimer | RajPetBox',
      description:
        'Important veterinary safety disclaimer for all RajPetBox pet age, calorie, body condition, food quantity, and care planning calculators.',
      heading: 'Veterinary & Medical Disclaimer',
    },
    contact: {
      title: 'Contact RajPetBox – RajToolBox Network',
      description:
        'Get in touch with RajPetBox and founder Raj Singh Sengar regarding tool suggestions, feedback, or editorial inquiries.',
      heading: 'Contact RajPetBox',
    },
  };

  const meta = metaMap[page];

  useSeo({
    title: meta.title,
    description: meta.description,
    canonicalPath: `/${page}`,
    jsonLd: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: meta.heading, item: `${SITE_ORIGIN}/${page}` },
      ],
    },
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.includes('@') || contactMessage.trim().length < 8) {
      setContactError('Please enter your name, a valid email address, and a brief message.');
      return;
    }
    setContactError(null);
    setContactSent(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64756E] dark:text-[#9AB5AC]">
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
        <span className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">{meta.heading}</span>
      </nav>

      <article className="rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] p-6 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16332B] dark:text-[#ECFDF5]">
          {meta.heading}
        </h1>

        {page === 'about' && (
          <div className="space-y-4 text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
            <p>
              <strong className="text-[#16332B] dark:text-[#ECFDF5]">RajPetBox</strong> (
              <span className="font-medium text-[#047857] dark:text-[#2DD4BF]">rajpetbox.online</span>) is a dedicated pet care calculator and planning website built around one clear mission:{' '}
              <strong className="text-[#16332B] dark:text-[#ECFDF5]">Happier Pets. Smarter Care.</strong>
            </p>
            <p>
              As <strong className="text-[#16332B] dark:text-[#ECFDF5]">A RajToolBox Network Website</strong> founded by{' '}
              <strong className="text-[#16332B] dark:text-[#ECFDF5]">Raj Singh Sengar</strong>, RajPetBox shares the same fast, clutter-free, privacy-first design philosophy established across the RajToolBox ecosystem.
            </p>
            <p>
              Our 18 free tools help responsible dog and cat owners turn established veterinary formulas, actual pet food nutrition labels, and real household expenses into clear, practical daily routines — while always emphasizing partnership with licensed veterinarians.
            </p>
          </div>
        )}

        {page === 'privacy' && (
          <div className="space-y-4 text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
            <p>
              RajPetBox is engineered with a <strong className="text-[#16332B] dark:text-[#ECFDF5]">Privacy-First, Client-Side Architecture</strong>.
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>All 18 calculators run completely inside your web browser memory.</li>
              <li>Saved bookmarks, weight logs, puppy/kitten growth logs, vaccine certificates, and medication timetables are stored exclusively in your browser’s <code className="font-mono text-xs">localStorage</code>.</li>
              <li>We do not require user accounts, logins, or uploads of pet health information to external databases.</li>
              <li>You can reset or clear any locally saved tracker data at any time using the Reset / Clear buttons inside each tool.</li>
            </ul>
          </div>
        )}

        {page === 'disclaimer' && (
          <div className="space-y-4 text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
            <div className="rounded-2xl border border-[#E9D5A3]/70 bg-[#FFFDF5] dark:bg-[#132B24] p-4 flex items-start gap-3 text-sm text-[#16332B] dark:text-[#ECFDF5]">
              <ShieldAlert className="h-5 w-5 text-[#9A742B] dark:text-[#E9D5A3] shrink-0 mt-0.5" />
              <span>
                RajPetBox tools are for educational and informational planning purposes only and never replace examination, diagnosis, or treatment by a licensed veterinarian.
              </span>
            </div>
            <ul className="list-disc list-inside space-y-2">
              <li>Age conversions, daily calorie targets (RER/DER), hydration ranges, Body Condition Score checks, and puppy/kitten growth projections are general estimates.</li>
              <li>RajPetBox does not diagnose diseases, prescribe medications or drug dosages, or invent vaccination protocols.</li>
              <li>Food quantity calculations rely strictly on the food label values you enter and should be reviewed alongside manufacturer guidelines and veterinary guidance.</li>
              <li>If your pet shows signs of illness, sudden weight loss, lethargy, abnormal thirst, or emergency symptoms, contact a licensed veterinarian or emergency animal hospital immediately.</li>
            </ul>
          </div>
        )}

        {page === 'contact' && (
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-[#64756E] dark:text-[#9AB5AC]">
              Have a suggestion for a new pet care calculator, found a formula question, or want to reach the RajToolBox Network team? Email us directly or prepare your message below.
            </p>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#047857] dark:text-[#2DD4BF]">
              <Mail className="h-4 w-4" />
              <a href="mailto:rajtoolboxofficial@gmail.com" className="underline underline-offset-4">
                rajtoolboxofficial@gmail.com
              </a>
            </div>

            {contactSent ? (
              <div className="rounded-2xl border border-[#047857]/40 bg-[#F5FAF8] dark:bg-[#091A16] p-5 flex items-start gap-3 text-sm text-[#16332B] dark:text-[#ECFDF5]">
                <CheckCircle2 className="h-5 w-5 text-[#047857] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Message prepared cleanly.</div>
                  <p className="mt-1 text-[#64756E] dark:text-[#9AB5AC]">
                    Because RajPetBox operates strictly client-side with zero third-party tracking servers, click below to send directly via your email client, or write to rajtoolboxofficial@gmail.com.
                  </p>
                  <a
                    href={`mailto:rajtoolboxofficial@gmail.com?subject=${encodeURIComponent(
                      `RajPetBox Inquiry from ${contactName}`
                    )}&body=${encodeURIComponent(
                      `Name: ${contactName}\nEmail: ${contactEmail}\n\n${contactMessage}`
                    )}`}
                    className="inline-block mt-3 rounded-xl bg-[#047857] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Open Email Draft
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#091A16] px-4 py-2.5 text-sm text-[#16332B] dark:text-[#ECFDF5]"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#091A16] px-4 py-2.5 text-sm text-[#16332B] dark:text-[#ECFDF5]"
                  />
                </div>
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#091A16] px-4 py-2.5 text-sm text-[#16332B] dark:text-[#ECFDF5]"
                />
                {contactError && (
                  <p className="text-xs font-medium text-amber-700 dark:text-amber-300">
                    {contactError}
                  </p>
                )}
                <button
                  type="submit"
                  className="rounded-xl bg-[#047857] hover:bg-[#065F46] px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  Prepare Inquiry
                </button>
              </form>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
