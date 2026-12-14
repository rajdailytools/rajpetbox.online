import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Moon,
  Sun,
  Menu,
  X,
  Mail,
  Shield,
  ArrowRight,
  Bookmark,
} from 'lucide-react';
import { BrandLogoMark, BrandWordmark, PetIcon } from './Icons';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getPublishedTools, ToolMeta } from '../data/tools';
import { getPublishedArticles, ArticleMeta } from '../data/articles';

export function Header({
  currentPath,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenSearch,
  bookmarkCount,
}: {
  currentPath: string;
  onNavigate: (path: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  bookmarkCount: number;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'All Tools', path: '/tools' },
    { label: 'Dog Care', path: '/category/dog-care' },
    { label: 'Cat Care', path: '/category/cat-care' },
    { label: 'Nutrition', path: '/category/pet-nutrition' },
    { label: 'About', path: '/about' },
  ];

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DCEAE4] dark:border-[#1C3E34] bg-[#FFFDF5]/92 dark:bg-[#091A16]/92 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Left: RajPetBox Brand Mark (exact RajToolBox lockup) */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
            aria-label="RajPetBox Home"
          >
            <BrandLogoMark />
            <BrandWordmark />
          </a>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navItems.map((item) => {
              const active =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath === item.path || currentPath.startsWith(`${item.path}/`);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLink(e, item.path)}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#047857] dark:text-[#2DD4BF]'
                      : 'text-[#16332B]/80 dark:text-[#ECFDF5]/80 hover:text-[#047857] dark:hover:text-[#2DD4BF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: 3 Rounded Icon Buttons matching RajToolBox Master Header */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search tools"
              title="Search tools (/)"
              className="h-10 w-10 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] text-[#047857] dark:text-[#2DD4BF] hover:border-[#047857] dark:hover:border-[#2DD4BF] flex items-center justify-center shadow-[0_1px_4px_rgba(6,78,59,0.04)] transition-colors cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="h-10 w-10 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] text-[#047857] dark:text-[#E9D5A3] hover:border-[#047857] dark:hover:border-[#2DD4BF] flex items-center justify-center shadow-[0_1px_4px_rgba(6,78,59,0.04)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="h-10 w-10 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] text-[#16332B] dark:text-[#ECFDF5] hover:border-[#047857] dark:hover:border-[#2DD4BF] flex items-center justify-center shadow-[0_1px_4px_rgba(6,78,59,0.04)] transition-colors cursor-pointer"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer (Desktop & Mobile Full Directory Menu) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#064E3B]/40 dark:bg-black/65 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-sm bg-[#FFFDF5] dark:bg-[#091A16] border-l border-[#DCEAE4] dark:border-[#1E4439] h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5">
                  <BrandLogoMark size="sm" />
                  <BrandWordmark />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="h-9 w-9 rounded-xl border border-[#DCEAE4] dark:border-[#1E4439] flex items-center justify-center text-[#16332B] dark:text-[#ECFDF5] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-1">
                <a
                  href="/"
                  onClick={(e) => handleLink(e, '/')}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] hover:bg-[#A7F3D0]/30 dark:hover:bg-[#0F2721]"
                >
                  Home
                </a>
                <a
                  href="/tools"
                  onClick={(e) => handleLink(e, '/tools')}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] hover:bg-[#A7F3D0]/30 dark:hover:bg-[#0F2721]"
                >
                  <span>Explore All 18 Tools</span>
                  {bookmarkCount > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#047857] dark:text-[#2DD4BF]">
                      <Bookmark className="h-3.5 w-3.5 fill-current" />
                      {bookmarkCount}
                    </span>
                  )}
                </a>
                <a
                  href="/articles"
                  onClick={(e) => handleLink(e, '/articles')}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] hover:bg-[#A7F3D0]/30 dark:hover:bg-[#0F2721]"
                >
                  Pet Guides &amp; Articles
                </a>
              </div>

              <div>
                <div className="px-3.5 text-xs font-bold tracking-wider text-[#047857] dark:text-[#2DD4BF] mb-2">
                  CATEGORIES
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {CATEGORIES.map((cat) => (
                    <a
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={(e) => handleLink(e, `/category/${cat.slug}`)}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-[#16332B] dark:text-[#ECFDF5] hover:bg-[#A7F3D0]/30 dark:hover:bg-[#0F2721]"
                    >
                      <PetIcon name={cat.icon} className="h-4 w-4 text-[#047857] dark:text-[#2DD4BF]" />
                      <span>{cat.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#DCEAE4] dark:border-[#1E4439] pt-4 space-y-1">
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="block rounded-xl px-3.5 py-2 text-sm text-[#64756E] dark:text-[#9AB5AC] hover:text-[#047857] dark:hover:text-[#2DD4BF]"
                >
                  About RajPetBox
                </a>
                <a
                  href="/disclaimer"
                  onClick={(e) => handleLink(e, '/disclaimer')}
                  className="block rounded-xl px-3.5 py-2 text-sm text-[#64756E] dark:text-[#9AB5AC] hover:text-[#047857] dark:hover:text-[#2DD4BF]"
                >
                  Veterinary Disclaimer
                </a>
                <a
                  href="/privacy"
                  onClick={(e) => handleLink(e, '/privacy')}
                  className="block rounded-xl px-3.5 py-2 text-sm text-[#64756E] dark:text-[#9AB5AC] hover:text-[#047857] dark:hover:text-[#2DD4BF]"
                >
                  Privacy Policy
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="block rounded-xl px-3.5 py-2 text-sm text-[#64756E] dark:text-[#9AB5AC] hover:text-[#047857] dark:hover:text-[#2DD4BF]"
                >
                  Contact
                </a>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#DCEAE4] dark:border-[#1E4439] text-xs text-[#64756E] dark:text-[#9AB5AC]">
              <div className="font-semibold text-[#16332B] dark:text-[#ECFDF5]">
                A RajToolBox Network Website
              </div>
              <div className="mt-0.5">Founded by Raj Singh Sengar</div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export function SearchModal({
  isOpen,
  onClose,
  onNavigate,
}: {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const publishedTools: ToolMeta[] = getPublishedTools();
  const publishedArticles: ArticleMeta[] = getPublishedArticles();

  const matchedTools = q
    ? publishedTools.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.categories.some((c) => c.replace('-', ' ').includes(q))
      )
    : publishedTools.slice(0, 6);

  const matchedArticles = q
    ? publishedArticles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
      <div
        className="fixed inset-0 bg-[#064E3B]/45 dark:bg-black/70 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl rounded-3xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#DCEAE4] dark:border-[#1E4439]">
          <Search className="h-5 w-5 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 18 pet care calculators, dog calories, cat age, budgets..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#16332B] dark:text-[#ECFDF5] placeholder:text-[#64756E] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-[#64756E] hover:text-[#16332B] dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-4">
          <div>
            <div className="px-2 text-xs font-bold tracking-wider text-[#64756E] dark:text-[#9AB5AC] mb-2">
              {q ? `PUBLISHED TOOLS (${matchedTools.length})` : 'POPULAR PET TOOLS'}
            </div>
            {matchedTools.length === 0 ? (
              <div className="px-3 py-6 text-center text-sm text-[#64756E] dark:text-[#9AB5AC]">
                No published tools match “{query}”. Try searching for dog, cat, calorie, water, weight, or budget.
              </div>
            ) : (
              <div className="space-y-1">
                {matchedTools.map((tool) => {
                  const cat = getCategoryBySlug(tool.primaryCategory);
                  return (
                    <button
                      key={tool.slug}
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate(`/tools/${tool.slug}`);
                      }}
                      className="w-full text-left flex items-center justify-between gap-3 rounded-2xl px-3 py-3 hover:bg-[#F5FAF8] dark:hover:bg-[#14332B] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-9 w-9 rounded-xl bg-[#A7F3D0]/35 dark:bg-[#064E3B] text-[#047857] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                          <PetIcon name={tool.icon} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] truncate">
                            {tool.name}
                          </div>
                          <div className="text-xs text-[#64756E] dark:text-[#9AB5AC] truncate">
                            {cat?.name} · {tool.shortDescription}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#047857] dark:text-[#2DD4BF]" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {matchedArticles.length > 0 && (
            <div>
              <div className="px-2 text-xs font-bold tracking-wider text-[#64756E] dark:text-[#9AB5AC] mb-2">
                PUBLISHED ARTICLES ({matchedArticles.length})
              </div>
              <div className="space-y-1">
                {matchedArticles.map((art) => (
                  <button
                    key={art.slug}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(`/articles/${art.slug}`);
                    }}
                    className="w-full text-left rounded-2xl px-3 py-2.5 hover:bg-[#F5FAF8] dark:hover:bg-[#14332B] transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5]">
                      {art.title}
                    </div>
                    <div className="text-xs text-[#64756E] dark:text-[#9AB5AC] line-clamp-1">
                      {art.summary}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Footer({ onNavigate }: { onNavigate: (path: string) => void }) {
  const popularTools = getPublishedTools().slice(0, 6);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="mt-20 border-t border-[#DCEAE4] dark:border-[#1C3E34] bg-white dark:bg-[#0A1F1A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column (Exact RajToolBox Footer Identity Structure) */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-flex items-center gap-2.5"
            >
              <BrandLogoMark size="md" />
              <BrandWordmark size="lg" />
            </a>
            <p className="text-base font-medium text-[#16332B] dark:text-[#E9D5A3]">
              “Happier Pets. Smarter Care.”
            </p>
            <p className="text-sm leading-relaxed text-[#64756E] dark:text-[#9AB5AC] max-w-md">
              Free, practical, and privacy-focused pet care calculators and planners for responsible dog and cat owners. Every calculation runs locally in your browser with zero account lockouts.
            </p>
            <div className="space-y-2 pt-1 text-sm text-[#64756E] dark:text-[#9AB5AC]">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
                <a
                  href="mailto:rajtoolboxofficial@gmail.com"
                  className="underline decoration-[#DCEAE4] dark:decoration-[#1E4439] underline-offset-4 hover:text-[#047857] dark:hover:text-[#2DD4BF]"
                >
                  rajtoolboxofficial@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Shield className="h-4 w-4 text-[#B89347] dark:text-[#E9D5A3] shrink-0" />
                <span>A RajToolBox Network Website · Founded by Raj Singh Sengar</span>
              </div>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-widest text-[#047857] dark:text-[#2DD4BF] mb-4">
              CATEGORIES
            </h2>
            <ul className="space-y-2.5 text-sm text-[#64756E] dark:text-[#9AB5AC]">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`/category/${cat.slug}`}
                    onClick={(e) => go(e, `/category/${cat.slug}`)}
                    className="hover:text-[#047857] dark:hover:text-[#2DD4BF] transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href="/tools"
                  onClick={(e) => go(e, '/tools')}
                  className="inline-flex items-center gap-1 font-semibold text-[#047857] dark:text-[#2DD4BF] hover:underline"
                >
                  <span>View All Categories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-widest text-[#047857] dark:text-[#2DD4BF] mb-4">
              POPULAR TOOLS
            </h2>
            <ul className="space-y-2.5 text-sm text-[#64756E] dark:text-[#9AB5AC]">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <a
                    href={`/tools/${tool.slug}`}
                    onClick={(e) => go(e, `/tools/${tool.slug}`)}
                    className="hover:text-[#047857] dark:hover:text-[#2DD4BF] transition-colors"
                  >
                    {tool.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-widest text-[#047857] dark:text-[#2DD4BF] mb-4">
              INFORMATION
            </h2>
            <ul className="space-y-2.5 text-sm text-[#64756E] dark:text-[#9AB5AC]">
              <li>
                <a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-[#047857] dark:hover:text-[#2DD4BF]">
                  About RajPetBox
                </a>
              </li>
              <li>
                <a href="/articles" onClick={(e) => go(e, '/articles')} className="hover:text-[#047857] dark:hover:text-[#2DD4BF]">
                  Pet Guides (Drafts)
                </a>
              </li>
              <li>
                <a href="/disclaimer" onClick={(e) => go(e, '/disclaimer')} className="hover:text-[#047857] dark:hover:text-[#2DD4BF]">
                  Veterinary Disclaimer
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => go(e, '/privacy')} className="hover:text-[#047857] dark:hover:text-[#2DD4BF]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#047857] dark:hover:text-[#2DD4BF]">
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#047857] dark:hover:text-[#2DD4BF]"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Veterinary Safety Line */}
        <div className="mt-12 pt-6 border-t border-[#DCEAE4] dark:border-[#1C3E34] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64756E] dark:text-[#9AB5AC]">
          <div>
            © {new Date().getFullYear()} RajPetBox (<span className="font-medium text-[#16332B] dark:text-[#ECFDF5]">rajpetbox.online</span>) · A RajToolBox Network Website · Founded by Raj Singh Sengar.
          </div>
          <div className="sm:text-right">
            Informational estimates only — never a substitute for licensed veterinary care.
          </div>
        </div>
      </div>
    </footer>
  );
}
