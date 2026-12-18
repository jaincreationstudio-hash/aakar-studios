import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_WORKS,
  PortfolioWork,
} from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeWork, setActiveWork] = useState<PortfolioWork | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredWorks =
    selectedCategory === 'All'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((work) => work.category === selectedCategory);

  const isAllView = selectedCategory === 'All';
  const col1Works = PORTFOLIO_WORKS.filter((_, i) => i % 3 === 0);
  const col2Works = PORTFOLIO_WORKS.filter((_, i) => i % 3 === 1);
  const col3Works = PORTFOLIO_WORKS.filter((_, i) => i % 3 === 2);

  useEffect(() => {
    if (prefersReducedMotion || !isAllView || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (col1Ref.current) {
        gsap.fromTo(
          col1Ref.current,
          { y: 24 },
          {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
      if (col2Ref.current) {
        gsap.fromTo(
          col2Ref.current,
          { y: -28 },
          {
            y: 44,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
      if (col3Ref.current) {
        gsap.fromTo(
          col3Ref.current,
          { y: 36 },
          {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [prefersReducedMotion, isAllView]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [selectedCategory]);

  useEffect(() => {
    if (!activeWork) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveWork(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredWorks.findIndex((item) => item.id === activeWork.id);
        if (idx !== -1 && filteredWorks.length > 1) {
          setActiveWork(filteredWorks[(idx + 1) % filteredWorks.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredWorks.findIndex((item) => item.id === activeWork.id);
        if (idx !== -1 && filteredWorks.length > 1) {
          setActiveWork(
            filteredWorks[(idx - 1 + filteredWorks.length) % filteredWorks.length]
          );
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWork, filteredWorks]);

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (!activeWork || filteredWorks.length <= 1) return;
    const idx = filteredWorks.findIndex((item) => item.id === activeWork.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % filteredWorks.length
        : (idx - 1 + filteredWorks.length) % filteredWorks.length;
    setActiveWork(filteredWorks[nextIdx]);
  };

  const renderWorkCard = (work: PortfolioWork) => {
    const isCompactAsset = work.width < 320;
    return (
      <motion.article
        key={work.id}
        layout={!prefersReducedMotion}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel-light group flex flex-col rounded-2xl border border-white/85 p-3 shadow-[0_20px_50px_-24px_rgba(24,32,56,0.16)] transition-transform duration-300 hover:-translate-y-1"
      >
        <button
          type="button"
          onClick={() => setActiveWork(work)}
          aria-label={`Inspect ${work.category} work`}
          className="relative flex flex-1 flex-col overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
        >
          <div
            className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-[#EAE3D6] ${
              isCompactAsset ? 'min-h-[250px] p-6 sm:p-8' : 'aspect-[16/10]'
            }`}
          >
            <img
              src={work.image}
              alt={`${work.category} — Aakar Studios portfolio piece`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                isCompactAsset
                  ? 'max-h-[230px] w-auto max-w-full object-contain shadow-md'
                  : 'h-full w-full object-cover'
              }`}
            />

            <div className="pointer-events-none absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#182038]/85 text-[#FAF7F2] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-4 px-2 pt-4 pb-1">
            <div>
              <p className="text-[11px] font-medium tracking-wider uppercase text-[#5B6275]">
                {work.disciplineGroup}
              </p>
              <h3 className="mt-0.5 font-display text-lg font-semibold tracking-tight text-[#182038] transition-colors group-hover:text-[#B87D14]">
                {work.category}
              </h3>
            </div>
            <span className="font-editorial text-base font-semibold italic tabular-nums text-[#B87D14]">
              {String(work.id).padStart(2, '0')}
            </span>
          </div>
        </button>
      </motion.article>
    );
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#182038]/10 bg-[#FAF7F2] py-20 text-[#182038] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#182038]/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B87D14]">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-tight text-balance">
              Studio Exhibition Across{' '}
              <span className="font-editorial italic font-semibold text-[#B87D14]">
                13 Disciplines.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4C5366] sm:text-base">
            Filter by category or click any piece to inspect the original studio work in our lightbox viewer.
          </p>
        </div>

        {/* Interactive Category Tabs (Text-Highlight Glass Strip) */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038] ${
                  isSelected
                    ? 'border-[#182038] bg-[#182038] text-[#FAF7F2]'
                    : 'border-white/85 bg-white/65 text-[#4C5366] backdrop-blur-md hover:border-[#182038]/30 hover:text-[#B87D14]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Opposing Parallax Masonry Exhibition ("All") or Focused Grid */}
        {isAllView ? (
          <>
            <div className="mt-12 hidden items-start gap-7 lg:grid lg:grid-cols-3">
              <div ref={col1Ref} className="flex flex-col gap-7">
                {col1Works.map((work) => renderWorkCard(work))}
              </div>
              <div ref={col2Ref} className="mt-14 flex flex-col gap-7">
                {col2Works.map((work) => renderWorkCard(work))}
              </div>
              <div ref={col3Ref} className="mt-6 flex flex-col gap-7">
                {col3Works.map((work) => renderWorkCard(work))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
              {PORTFOLIO_WORKS.map((work) => renderWorkCard(work))}
            </div>
          </>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredWorks.map((work) => renderWorkCard(work))}
          </div>
        )}
      </div>

      {/* Sunlit Frosted-Glass Lightbox Viewer */}
      <AnimatePresence>
        {activeWork && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeWork.category} lightbox viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveWork(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF7F2]/94 p-5 text-[#182038] backdrop-blur-xl sm:p-8 lg:p-12"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B87D14]">
                  {activeWork.disciplineGroup} · Archive #{String(activeWork.id).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                  {activeWork.category}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveWork(null)}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#182038]/20 bg-white text-[#182038] transition-colors hover:bg-[#182038] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-light mx-auto my-6 flex max-h-[70vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-2xl border border-white p-4 shadow-2xl sm:p-8"
            >
              <img
                src={activeWork.image}
                alt={`${activeWork.category} — Aakar Studios portfolio piece`}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[#182038]/15 pt-4"
            >
              <span className="text-xs font-medium tabular-nums text-[#4C5366]">
                {filteredWorks.findIndex((item) => item.id === activeWork.id) + 1} /{' '}
                {filteredWorks.length}
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateLightbox('prev')}
                  aria-label="Previous work"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#182038]/20 bg-white px-4 py-2 text-xs font-semibold text-[#182038] transition-colors hover:border-[#182038] hover:text-[#B87D14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox('next')}
                  aria-label="Next work"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#182038]/20 bg-white px-4 py-2 text-xs font-semibold text-[#182038] transition-colors hover:border-[#182038] hover:text-[#B87D14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
