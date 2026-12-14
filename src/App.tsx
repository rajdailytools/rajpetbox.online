import React, { useState, useEffect, useCallback } from 'react';
import { Header, Footer, SearchModal } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { AllToolsPage, CategoryPage, ArticlesPage, InfoPage } from './pages/DirectoryPages';
import { getToolBySlug } from './data/tools';
import { getCategoryBySlug } from './data/categories';
import { getPublishedArticles } from './data/articles';
import { useSeo } from './hooks/useSeo';

const THEME_STORAGE_KEY = 'rajpetbox_theme';
const BOOKMARKS_STORAGE_KEY = 'rajpetbox_bookmarks_v1';

function NotFoundView({ onNavigate }: { onNavigate: (path: string) => void }) {
  useSeo({
    title: 'Page Not Found | RajPetBox',
    description: 'The requested page could not be found on RajPetBox.',
    canonicalPath: '/',
    noIndex: true,
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-5">
      <div className="text-xs font-bold tracking-widest text-[#047857] dark:text-[#2DD4BF]">
        404 · PAGE NOT FOUND
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#16332B] dark:text-[#ECFDF5]">
        We couldn’t find that page
      </h1>
      <p className="text-base text-[#64756E] dark:text-[#9AB5AC]">
        The page may have moved or may still be held in draft status. Explore our 18 live pet care calculators below.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="rounded-2xl bg-[#047857] hover:bg-[#065F46] px-6 py-3 text-sm font-semibold text-white cursor-pointer"
        >
          Back to Homepage
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/tools')}
          className="rounded-2xl border border-[#DCEAE4] dark:border-[#1E4439] bg-white dark:bg-[#0F2721] px-6 py-3 text-sm font-semibold text-[#16332B] dark:text-[#ECFDF5] cursor-pointer"
        >
          Browse All 18 Tools
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [locationUrl, setLocationUrl] = useState(() => ({
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  }));

  const [isDark, setIsDark] = useState<boolean>(() => {
    return document.documentElement.classList.contains('dark');
  });

  const [searchOpen, setSearchOpen] = useState(false);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  const toggleBookmark = useCallback((slug: string) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    if (
      url.pathname !== window.location.pathname ||
      url.search !== window.location.search
    ) {
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
    }
    setLocationUrl({ pathname: url.pathname, search: url.search });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setLocationUrl({
        pathname: window.location.pathname || '/',
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keyboard shortcut "/" opens search modal when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (e.key === '/' && !isInput && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const normalizedRawPath = (locationUrl.pathname || '/').replace(/\/{2,}/g, '/');
  const trimmedPath =
    normalizedRawPath.length > 1
      ? normalizedRawPath.replace(/\/+$/, '')
      : normalizedRawPath;
  const cleanPath =
    trimmedPath.toLowerCase() === '/index.html' ? '/' : trimmedPath.toLowerCase();

  const renderPage = () => {
    if (cleanPath === '/' || cleanPath === '') {
      return (
        <HomePage
          onNavigate={navigate}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
        />
      );
    }

    if (cleanPath === '/tools') {
      const params = new URLSearchParams(locationUrl.search);
      return (
        <AllToolsPage
          initialQuery={params.get('q') || ''}
          onNavigate={navigate}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
        />
      );
    }

    if (cleanPath.startsWith('/tools/')) {
      const slug = cleanPath.replace('/tools/', '');
      const tool = getToolBySlug(slug);
      if (tool && tool.status === 'published') {
        return (
          <ToolDetailPage
            tool={tool}
            onNavigate={navigate}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
          />
        );
      }
      return <NotFoundView onNavigate={navigate} />;
    }

    if (cleanPath.startsWith('/category/')) {
      const slug = cleanPath.replace('/category/', '');
      const category = getCategoryBySlug(slug);
      if (category && category.status === 'published') {
        return (
          <CategoryPage
            category={category}
            onNavigate={navigate}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
          />
        );
      }
      return <NotFoundView onNavigate={navigate} />;
    }

    if (cleanPath === '/articles') {
      return <ArticlesPage onNavigate={navigate} />;
    }

    if (cleanPath.startsWith('/articles/')) {
      const slug = cleanPath.replace('/articles/', '');
      const publishedArticle = getPublishedArticles().find((a) => a.slug === slug);
      if (!publishedArticle) {
        // Strictly prevent unpublished draft articles from rendering as published pages
        return <ArticlesPage onNavigate={navigate} />;
      }
    }

    if (cleanPath === '/about') return <InfoPage page="about" onNavigate={navigate} />;
    if (cleanPath === '/privacy') return <InfoPage page="privacy" onNavigate={navigate} />;
    if (cleanPath === '/disclaimer') return <InfoPage page="disclaimer" onNavigate={navigate} />;
    if (cleanPath === '/contact') return <InfoPage page="contact" onNavigate={navigate} />;

    return <NotFoundView onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5FAF8] dark:bg-[#091A16] text-[#16332B] dark:text-[#ECFDF5] transition-colors duration-200">
      <Header
        currentPath={cleanPath}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        bookmarkCount={bookmarks.length}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
