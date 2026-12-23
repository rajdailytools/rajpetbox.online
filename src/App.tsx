/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Compass, Home, Search } from 'lucide-react';
import { getCategoryBySlug } from './data/categories';
import {
  CountryMeta,
  getCountryBySlug,
  getRememberedCountry,
  setRememberedCountry,
} from './data/countries';
import { getToolBySlug } from './data/tools';
import { AppearanceMode, Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { CountryPage } from './pages/CountryPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import {
  AllCategoriesPage,
  AllCountriesPage,
  AllToolsPage,
  InfoPage,
  SavedToolsPage,
} from './pages/DirectoryPages';

const SAVED_KEY = 'rajpetbox_saved_tools_v2';
const APPEARANCE_KEY = 'rajpetbox_light_appearance_v2';
const SITE_ORIGIN = 'https://rajpetbox.online';

function readLocation(): string {
  return `${window.location.pathname}${window.location.search}`;
}

function updateSeoHead(
  title: string,
  description: string,
  canonicalPath: string,
  noIndex = false
) {
  document.title = title;
  const fullUrl = `${SITE_ORIGIN}${canonicalPath}`;

  const setMeta = (selector: string, content: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      if (selector.includes('property=')) {
        const prop = selector.match(/property="([^"]+)"/)?.[1];
        if (prop) el.setAttribute('property', prop);
      } else {
        const name = selector.match(/name="([^"]+)"/)?.[1];
        if (name) el.setAttribute('name', name);
      }
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[name="robots"]', noIndex ? 'noindex, nofollow' : 'index, follow');
  setMeta('meta[property="og:url"]', fullUrl);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);
}

function NotFoundView({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="max-w-xl mx-auto my-8 rounded-[2rem] bg-white border border-[#E6C5E9] shadow-[0_14px_36px_rgba(139,47,114,0.10)] p-8 sm:p-10 text-center animate-page-in">
      <div className="w-20 h-20 rounded-full circle-category-ring mx-auto flex items-center justify-center mb-4">
        <Compass className="w-9 h-9 text-[#8B2F72]" />
      </div>
      <span className="inline-block px-3 py-0.5 rounded-full bg-[#FCE7F3] text-[#8B2F72] text-[11px] font-extrabold uppercase tracking-wider">
        404 · Page Not Found
      </span>
      <h1 className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-[#581C4D]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 text-sm text-[#6E536D] leading-relaxed">
        RajPetBox is a dedicated pet care tools platform. That URL may have been removed or mistyped. Jump back to the homepage or browse all 30 interactive tools.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full mauve-pill-btn text-white text-xs font-extrabold cursor-pointer"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/tools')}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FCE7F3] text-[#581C4D] hover:bg-[#F3D1E5] text-xs font-extrabold cursor-pointer"
        >
          <Search className="w-4 h-4" />
          Browse All Tools
        </button>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#E5C2E7] text-[#581C4D] text-xs font-bold cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Go Back
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<string>(() => readLocation());

  // Strictly light-mode appearance toggle: 'bright' (default Crisp White) or 'pastel' (Soft Lavender Blush)
  const [appearance, setAppearance] = useState<AppearanceMode>(() => {
    try {
      return localStorage.getItem(APPEARANCE_KEY) === 'pastel' ? 'pastel' : 'bright';
    } catch {
      return 'bright';
    }
  });

  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [rememberedCountry, setRememberedCountryState] = useState<CountryMeta | undefined>(() =>
    getRememberedCountry()
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-appearance', appearance);
    try {
      localStorage.setItem(APPEARANCE_KEY, appearance);
    } catch {}
  }, [appearance]);

  useEffect(() => {
    const onPopState = () => setRoute(readLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    if (normalized !== readLocation()) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleSave = useCallback((slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [slug, ...prev];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const handleSelectCountry = useCallback((slug: string | null) => {
    setRememberedCountry(slug);
    setRememberedCountryState(slug ? getCountryBySlug(slug) : undefined);
  }, []);

  const toggleAppearance = useCallback(() => {
    setAppearance((prev) => (prev === 'bright' ? 'pastel' : 'bright'));
  }, []);

  const [pathnameRaw, queryString = ''] = route.split('?');
  const pathname = pathnameRaw.replace(/\/+$/, '') || '/';

  // Determine active view & SEO metadata
  let pageNode: React.ReactNode;
  let seoTitle = 'RajPetBox – Smart Pet Care Tools Platform';
  let seoDesc =
    'Calculate, plan and manage your pet’s health, diet, weight, age, grooming and daily care with 30 free interactive pet care tools on RajPetBox.';
  let canonicalPath = pathname;
  let noIndex = false;

  if (pathname === '/') {
    pageNode = (
      <HomePage
        onNavigate={navigate}
        savedSlugs={savedSlugs}
        onToggleSave={toggleSave}
        rememberedCountry={rememberedCountry}
        onSelectCountry={handleSelectCountry}
      />
    );
  } else if (pathname === '/tools') {
    seoTitle = 'All 30 Pet Care Tools – Calculators & Planners | RajPetBox';
    seoDesc =
      'Search and filter all 30 dog, cat and small pet calculators, trackers, planners, organizers and checklists on RajPetBox.';
    pageNode = (
      <AllToolsPage
        queryString={queryString}
        onNavigate={navigate}
        savedSlugs={savedSlugs}
        onToggleSave={toggleSave}
        rememberedCountry={rememberedCountry}
        onSelectCountry={handleSelectCountry}
      />
    );
  } else if (pathname.startsWith('/tools/')) {
    const slug = pathname.slice('/tools/'.length);
    const tool = getToolBySlug(slug);
    if (tool) {
      seoTitle = tool.seoTitle;
      seoDesc = tool.seoDescription;
      canonicalPath = `/tools/${tool.slug}`;
      pageNode = (
        <ToolDetailPage
          tool={tool}
          onNavigate={navigate}
          isSaved={savedSlugs.includes(tool.slug)}
          onToggleSave={toggleSave}
          savedSlugs={savedSlugs}
          rememberedCountry={rememberedCountry}
        />
      );
    } else {
      seoTitle = 'Tool Not Found | RajPetBox';
      seoDesc = 'The requested pet care tool could not be found on RajPetBox.';
      noIndex = true;
      pageNode = <NotFoundView onNavigate={navigate} />;
    }
  } else if (pathname === '/categories') {
    seoTitle = 'All 15 Pet Care Tool Categories | RajPetBox';
    seoDesc =
      'Explore 15 pet care categories covering dogs, cats, small pets, health, weight, feeding, grooming, activity, pregnancy and budgets.';
    pageNode = <AllCategoriesPage onNavigate={navigate} />;
  } else if (pathname.startsWith('/category/')) {
    const slug = pathname.slice('/category/'.length);
    const category = getCategoryBySlug(slug);
    if (category) {
      seoTitle = category.seoTitle;
      seoDesc = category.seoDescription;
      canonicalPath = `/category/${category.slug}`;
      pageNode = (
        <CategoryPage
          category={category}
          onNavigate={navigate}
          savedSlugs={savedSlugs}
          onToggleSave={toggleSave}
        />
      );
    } else {
      seoTitle = 'Category Not Found | RajPetBox';
      seoDesc = 'The requested category could not be found on RajPetBox.';
      noIndex = true;
      pageNode = <NotFoundView onNavigate={navigate} />;
    }
  } else if (pathname === '/countries') {
    seoTitle = 'Pet Care Tools by Country (10 Regions) | RajPetBox';
    seoDesc =
      'Choose from 10 countries to localize RajPetBox pet care tools with convenient currency and weight/volume unit defaults.';
    pageNode = (
      <AllCountriesPage
        onNavigate={navigate}
        rememberedCountry={rememberedCountry}
        onSelectCountry={handleSelectCountry}
      />
    );
  } else if (pathname.startsWith('/country/')) {
    const slug = pathname.slice('/country/'.length);
    const country = getCountryBySlug(slug);
    if (country) {
      seoTitle = country.seoTitle;
      seoDesc = country.seoDescription;
      canonicalPath = `/country/${country.slug}`;
      pageNode = (
        <CountryPage
          country={country}
          onNavigate={navigate}
          savedSlugs={savedSlugs}
          onToggleSave={toggleSave}
          rememberedCountry={rememberedCountry}
          onSelectCountry={handleSelectCountry}
        />
      );
    } else {
      seoTitle = 'Country Not Found | RajPetBox';
      seoDesc = 'The requested country page could not be found on RajPetBox.';
      noIndex = true;
      pageNode = <NotFoundView onNavigate={navigate} />;
    }
  } else if (pathname === '/saved') {
    seoTitle = 'Saved Favourite Tools | RajPetBox';
    seoDesc = 'Access your bookmarked pet care calculators, trackers and planners stored locally on your device.';
    pageNode = (
      <SavedToolsPage
        onNavigate={navigate}
        savedSlugs={savedSlugs}
        onToggleSave={toggleSave}
      />
    );
  } else if (pathname === '/about') {
    seoTitle = 'About RajPetBox – RajToolBox Network';
    seoDesc = 'Learn about RajPetBox, founded by Raj Singh Sengar as part of the RajToolBox Network.';
    pageNode = <InfoPage kind="about" onNavigate={navigate} />;
  } else if (pathname === '/disclaimer') {
    seoTitle = 'Disclaimer & Safety Notes | RajPetBox';
    seoDesc = 'Educational disclaimers and veterinary safety reminders for RajPetBox interactive tools.';
    pageNode = <InfoPage kind="disclaimer" onNavigate={navigate} />;
  } else if (pathname === '/privacy') {
    seoTitle = 'Privacy Policy | RajPetBox';
    seoDesc = 'How RajPetBox keeps your pet records, logs and preferences private inside your browser.';
    pageNode = <InfoPage kind="privacy" onNavigate={navigate} />;
  } else if (pathname === '/contact') {
    seoTitle = 'Contact RajPetBox';
    seoDesc = 'Reach out to Raj Singh Sengar with suggestions or bug reports for RajPetBox.online.';
    pageNode = <InfoPage kind="contact" onNavigate={navigate} />;
  } else {
    // True in-app 404 for unknown paths (including removed /articles routes)
    seoTitle = 'Page Not Found (404) | RajPetBox';
    seoDesc = 'The page you requested does not exist on RajPetBox.';
    noIndex = true;
    pageNode = <NotFoundView onNavigate={navigate} />;
  }

  useEffect(() => {
    updateSeoHead(seoTitle, seoDesc, canonicalPath, noIndex);
  }, [seoTitle, seoDesc, canonicalPath, noIndex]);

  return (
    <Layout
      currentPath={route}
      onNavigate={navigate}
      appearance={appearance}
      onToggleAppearance={toggleAppearance}
      savedCount={savedSlugs.length}
      rememberedCountry={rememberedCountry}
    >
      {pageNode}
    </Layout>
  );
}
