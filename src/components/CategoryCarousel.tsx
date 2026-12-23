import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryMeta } from '../data/categories';
import { CircularCategoryCard } from './Cards';

interface CategoryCarouselProps {
  categories: CategoryMeta[];
  getToolCount: (slug: CategoryMeta['slug']) => number;
  onNavigate: (path: string) => void;
}

/**
 * Smooth, slow auto-moving horizontal circular category carousel.
 * - Uses seamless duplicated track + requestAnimationFrame drift
 * - Pauses automatically on hover, pointer down, touch, or keyboard focus
 * - Supports left/right circular arrows, swipe scrolling, and pagination dots
 * - Respects prefers-reduced-motion
 */
export function CategoryCarousel({
  categories,
  getToolCount,
  onNavigate,
}: CategoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const [activeDot, setActiveDot] = useState(0);
  const dotCount = 5;

  // Duplicate categories so the infinite drift wraps smoothly
  const looped = [...categories, ...categories];

  const pauseTemporarily = (ms = 2400) => {
    pausedRef.current = true;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, ms);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    // Slow, elegant drift: ~26 px/sec
    const speedPxPerSec = 26;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      if (!pausedRef.current && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += (speedPxPerSec * dt) / 1000;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
          const ratio = (el.scrollLeft % halfWidth) / halfWidth;
          const nextDot = Math.min(dotCount - 1, Math.floor(ratio * dotCount));
          setActiveDot((prev) => (prev === nextDot ? prev : nextDot));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, [categories.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseTemporarily(3200);
    const step = Math.max(180, Math.min(el.clientWidth * 0.65, 360));
    const halfWidth = el.scrollWidth / 2;
    let target = el.scrollLeft + direction * step;
    if (direction < 0 && target < 0) {
      el.scrollLeft = halfWidth + el.scrollLeft;
      target = el.scrollLeft + direction * step;
    }
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const jumpToDot = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseTemporarily(3500);
    const halfWidth = el.scrollWidth / 2;
    const target = (halfWidth / dotCount) * idx;
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActiveDot(idx);
  };

  return (
    <div className="relative">
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scrollByStep(-1)}
        aria-label="Scroll categories left"
        className="hidden sm:flex items-center justify-center absolute -left-2 md:-left-4 top-[42%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E5C2E7] text-[#581C4D] shadow-[0_6px_16px_rgba(139,47,114,0.16)] hover:bg-[#FCE7F3] hover:text-[#8B2F72] transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollByStep(1)}
        aria-label="Scroll categories right"
        className="hidden sm:flex items-center justify-center absolute -right-2 md:-right-4 top-[42%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E5C2E7] text-[#581C4D] shadow-[0_6px_16px_rgba(139,47,114,0.16)] hover:bg-[#FCE7F3] hover:text-[#8B2F72] transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Soft side fade edges */}
      <div
        className="pointer-events-none hidden sm:block absolute left-0 top-0 bottom-8 w-8 bg-gradient-to-r from-[var(--rpb-bg)] to-transparent z-[5]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden sm:block absolute right-0 top-0 bottom-8 w-8 bg-gradient-to-l from-[var(--rpb-bg)] to-transparent z-[5]"
        aria-hidden="true"
      />

      {/* Smooth scrolling circular track */}
      <div
        ref={scrollRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onTouchStart={() => pauseTemporarily(4000)}
        onPointerDown={() => pauseTemporarily(3500)}
        onFocus={() => {
          pausedRef.current = true;
        }}
        onBlur={() => {
          pausedRef.current = false;
        }}
        className="flex items-center gap-3.5 sm:gap-4 md:gap-5 overflow-x-auto no-scrollbar py-4 px-1.5 sm:px-6"
        aria-label="Popular pet tool categories carousel"
      >
        {looped.map((cat, idx) => (
          <CircularCategoryCard
            key={`${cat.slug}-${idx}`}
            category={cat}
            toolCount={getToolCount(cat.slug)}
            onNavigate={onNavigate}
            compact
          />
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-1">
        {Array.from({ length: dotCount }).map((_, idx) => {
          const isActive = idx === activeDot;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => jumpToDot(idx)}
              aria-label={`Jump to categories section ${idx + 1}`}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-5 h-2 bg-gradient-to-r from-[#581C4D] to-[#8B2F72]'
                  : 'w-2 h-2 bg-[#DEC0E2] hover:bg-[#B877BA]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
