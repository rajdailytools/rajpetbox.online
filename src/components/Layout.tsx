import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Globe2,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  Search,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES, CountryMeta } from '../data/countries';
import { BrandLogoMark, BrandWordmark, PetIcon } from './Icons';

export type AppearanceMode = 'bright' | 'pastel';

const TOP_CATEGORY_SHORTCUTS = [
  { label: 'Dog Tools', path: '/category/dog-care-tools', icon: 'dog' },
  { label: 'Cat Tools', path: '/category/cat-care-tools', icon: 'cat' },
  { label: 'Small Pet Tools', path: '/category/small-pet-care-tools', icon: 'rabbit' },
  { label: 'Pet Calculators', path: '/tools?type=calculator', icon: 'calculator' },
  { label: 'Health Tools', path: '/category/pet-health-calculators', icon: 'heart-pulse' },
  { label: 'Feeding Tools', path: '/category/feeding-schedule-tools', icon: 'utensils' },
  { label: 'Grooming Tools', path: '/category/pet-grooming-tools', icon: 'scissors' },
  { label: 'More Tools', path: '/categories', icon: 'clipboard-list' },
];

export function Layout({
  children,
  currentPath,
  onNavigate,
  appearance,
  onToggleAppearance,
  savedCount,
  rememberedCountry,
}: {
  children: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
  appearance: AppearanceMode;
  onToggleAppearance: () => void;
  savedCount: number;
  rememberedCountry?: CountryMeta;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const cleanPath = currentPath.split('?')[0].replace(/\/+$/, '') || '/';

  const handleSearchJump = () => {
    if (cleanPath === '/') {
      const el = document.getElementById('rpb-home-search');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input');
        input?.focus();
        return;
      }
    }
    onNavigate('/tools?focus=1');
  };

  const navTabs = [
    { label: 'Home', path: '/', icon: Home, match: (p: string) => p === '/' },
    {
      label: 'Tools',
      path: '/tools',
      icon: Wrench,
      match: (p: string) => p === '/tools' || p.startsWith('/tools/'),
    },
    {
      label: 'Categories',
      path: '/categories',
      icon: LayoutGrid,
      match: (p: string) => p === '/categories' || p.startsWith('/category/'),
    },
    {
      label: 'Countries',
      path: '/countries',
      icon: Globe2,
      match: (p: string) => p === '/countries' || p.startsWith('/country/'),
    },
    {
      label: 'Saved',
      path: '/saved',
      icon: Bookmark,
      match: (p: string) => p === '/saved',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--rpb-bg)] text-[#241525] overflow-x-clip">
      {/* SINGLE NON-DUPLICATED HEADER */}
      <header className="sticky top-0 z-40 bg-white/94 backdrop-blur-md border-b border-[#EDD5EE] shadow-[0_3px_14px_rgba(139,47,114,0.06)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
          {/* Left: Menu button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 rounded-full mauve-icon-btn text-white flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Center: Single Logo & Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            aria-label="RajPetBox Home"
            className="flex items-center gap-2 min-w-0 cursor-pointer shrink"
          >
            <BrandLogoMark size={34} className="sm:w-[38px] sm:h-[38px]" />
            <BrandWordmark compact={false} className="truncate" />
          </button>

          {/* Right: Search, Favourite, Light Appearance Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSearchJump}
              aria-label="Search pet tools"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full mauve-icon-btn text-white flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/saved')}
              aria-label={`Saved tools (${savedCount})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full mauve-icon-btn text-white flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0"
            >
              <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill={savedCount > 0 ? 'currentColor' : 'none'} />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FCE7F3] text-[#581C4D] border border-[#8B2F72] text-[10px] font-extrabold flex items-center justify-center leading-none">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleAppearance}
              aria-label={
                appearance === 'bright'
                  ? 'Switch to soft pastel light theme'
                  : 'Switch to crisp bright white theme'
              }
              title={
                appearance === 'bright'
                  ? 'Light: Bright White (click for Pastel Blush)'
                  : 'Light: Pastel Blush (click for Bright White)'
              }
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border transition-all active:scale-95 cursor-pointer shrink-0 ${
                appearance === 'bright'
                  ? 'bg-gradient-to-br from-[#FFF9EE] to-[#FCE7F3] border-[#F0CBE6] text-[#8B2F72] shadow-sm'
                  : 'bg-gradient-to-br from-[#FCE7F3] to-[#E8D5FA] border-[#C278B8] text-[#581C4D] shadow-sm'
              }`}
            >
              {appearance === 'bright' ? (
                <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              ) : (
                <Sparkles className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              )}
            </button>
          </div>
        </div>

        {/* TOP HORIZONTALLY SCROLLABLE CATEGORY NAVIGATION */}
        <nav
          aria-label="Quick tool categories"
          className="border-t border-[#F4E3F5] bg-[#FFF8FC]/95"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {TOP_CATEGORY_SHORTCUTS.map((item) => {
              const itemClean = item.path.split('?')[0];
              const isActive =
                cleanPath === itemClean && !item.path.includes('?');
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.path)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#8B2F72] border-[#8B2F72] text-white shadow-sm'
                      : 'bg-white border-[#EBCBE7] text-[#581C4D] hover:bg-[#FCE7F3]/80 hover:border-[#B96EAD]'
                  }`}
                >
                  <PetIcon
                    name={item.icon}
                    className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#8B2F72]'}`}
                    strokeWidth={2}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3.5 sm:px-5 pt-4 sm:pt-6 pb-8">
        {children}
      </main>

      {/* LIGHT MAUVE FOOTER */}
      <footer className="mt-8 border-t border-[#EBCBE7] bg-gradient-to-b from-[#FDF2F8] via-[#F9EEFB] to-[#F3E8FF] pb-safe-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="flex items-center gap-2 cursor-pointer"
              >
                <BrandLogoMark size={34} />
                <BrandWordmark compact={false} />
              </button>
              <p className="mt-3 text-xs text-[#6E536D] leading-relaxed">
                A dedicated pet care tools platform with 30 interactive calculators, trackers, planners and checklists for dogs, cats and small pets.
              </p>
              <p className="mt-2 text-xs font-bold text-[#581C4D]">
                Smart Pet Care. Happier Pets.
              </p>
              {rememberedCountry && (
                <button
                  type="button"
                  onClick={() => onNavigate(`/country/${rememberedCountry.slug}/`)}
                  className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5C2E7] text-xs font-bold text-[#8B2F72] cursor-pointer"
                >
                  <span>{rememberedCountry.flag}</span>
                  <span>
                    {rememberedCountry.name} ({rememberedCountry.currency} · {rememberedCountry.weightUnit})
                  </span>
                </button>
              )}
            </div>

            <div>
              <h3 className="font-display font-extrabold text-sm text-[#581C4D] mb-3">
                Explore Platform
              </h3>
              <ul className="space-y-2 text-xs font-medium text-[#6E536D]">
                {[
                  { label: 'All 30 Pet Care Tools', path: '/tools' },
                  { label: 'Browse All 15 Categories', path: '/categories' },
                  { label: 'Countries & Local Units', path: '/countries' },
                  { label: 'Saved Favourite Tools', path: '/saved' },
                ].map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.path)}
                      className="hover:text-[#8B2F72] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-extrabold text-sm text-[#581C4D] mb-3">
                Popular Categories
              </h3>
              <ul className="space-y-2 text-xs font-medium text-[#6E536D]">
                {CATEGORIES.slice(0, 6).map((cat) => (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/category/${cat.slug}`)}
                      className="hover:text-[#8B2F72] transition-colors cursor-pointer"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-extrabold text-sm text-[#581C4D] mb-3">
                RajToolBox Network
              </h3>
              <ul className="space-y-2 text-xs font-medium text-[#6E536D]">
                {[
                  { label: 'About RajPetBox', path: '/about' },
                  { label: 'Disclaimer & Safety Notes', path: '/disclaimer' },
                  { label: 'Privacy Policy', path: '/privacy' },
                  { label: 'Contact Founder', path: '/contact' },
                ].map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.path)}
                      className="hover:text-[#8B2F72] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#E5C2E7] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#6E536D]">
            <p>
              © {new Date().getFullYear()} <strong className="text-[#581C4D]">RajPetBox</strong> (rajpetbox.online) · Part of the <strong className="text-[#581C4D]">RajToolBox Network</strong>.
            </p>
            <p>
              Founded by <strong className="text-[#581C4D]">Raj Singh Sengar</strong> · Educational estimates only.
            </p>
          </div>
        </div>
      </footer>

      {/* SLIDE-OVER MENU DRAWER */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#241525]/35 backdrop-blur-xs flex"
          role="dialog"
          aria-modal="true"
          aria-label="RajPetBox Navigation Menu"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-[86%] max-w-[330px] h-full bg-white shadow-2xl border-r border-[#E5C2E7] flex flex-col overflow-y-auto animate-page-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#EDD5EE] flex items-center justify-between bg-gradient-to-r from-[#FFF5FA] to-[#F3E8FF]">
              <div className="flex items-center gap-2">
                <BrandLogoMark size={30} />
                <BrandWordmark compact />
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-8 h-8 rounded-full bg-white border border-[#E5C2E7] text-[#581C4D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-5 flex-1">
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#8B2F72] mb-2">
                  Main Pages
                </p>
                <div className="space-y-1">
                  {navTabs.map((item) => {
                    const Icon = item.icon;
                    const active = item.match(cleanPath);
                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => onNavigate(item.path)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#8B2F72] to-[#581C4D] text-white'
                            : 'text-[#241525] hover:bg-[#FCE7F3]/70'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                        {item.label === 'Saved' && savedCount > 0 && (
                          <span className="ml-auto px-2 py-0.5 rounded-full bg-white/90 text-[#581C4D] text-[10px] font-extrabold">
                            {savedCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#8B2F72] mb-2">
                  All 15 Categories
                </p>
                <div className="space-y-0.5 max-h-64 overflow-y-auto pr-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => onNavigate(`/category/${cat.slug}`)}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#581C4D] hover:bg-[#FBF1FA] text-left cursor-pointer"
                    >
                      <PetIcon name={cat.icon} className="w-3.5 h-3.5 text-[#8B2F72] shrink-0" />
                      <span className="truncate">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#8B2F72] mb-2">
                  Countries
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {COUNTRIES.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => onNavigate(`/country/${c.slug}/`)}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FFF8FC] border border-[#EDD5EE] hover:border-[#A64D91] text-xs font-semibold text-[#241525] cursor-pointer"
                    >
                      <span>{c.flag}</span>
                      <span className="truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#F4E3F5]">
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-semibold text-[#6E536D]">
                  <button type="button" onClick={() => onNavigate('/about')} className="hover:text-[#8B2F72] cursor-pointer">
                    About
                  </button>
                  <button type="button" onClick={() => onNavigate('/disclaimer')} className="hover:text-[#8B2F72] cursor-pointer">
                    Disclaimer
                  </button>
                  <button type="button" onClick={() => onNavigate('/privacy')} className="hover:text-[#8B2F72] cursor-pointer">
                    Privacy
                  </button>
                  <button type="button" onClick={() => onNavigate('/contact')} className="hover:text-[#8B2F72] cursor-pointer">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FIXED BOTTOM NAVIGATION BAR (matching reference glossy mauve pill bar) */}
      <nav
        aria-label="Primary bottom navigation"
        className="fixed bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.25rem)] max-w-2xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-5 items-center gap-1 p-1.5 rounded-full bg-gradient-to-b from-[#9B3B82] via-[#7C2766] to-[#581C4D] border border-[#C985BE]/70 shadow-[0_10px_28px_rgba(88,28,77,0.34),inset_0_1px_1px_rgba(255,255,255,0.32)]">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.match(cleanPath);
            return (
              <button
                key={tab.path}
                type="button"
                onClick={() => onNavigate(tab.path)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-full transition-all duration-200 cursor-pointer ${
                  active
                    ? 'glass-nav-pill text-white shadow-md scale-[1.02]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={active ? 2.4 : 2} />
                <span className="mt-0.5 text-[10px] sm:text-[11px] font-bold leading-none whitespace-nowrap">
                  {tab.label}
                </span>
                {tab.label === 'Saved' && savedCount > 0 && !active && (
                  <span className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-[#FCE7F3] ring-1 ring-[#581C4D]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
