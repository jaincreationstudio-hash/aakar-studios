import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { assetUrl, STUDIO_INFO } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (id: string) => void;
}

const STUDIO_WORLDS = [
  {
    id: 'studio',
    label: '3D & Visual Craft',
    discipline: 'Creative Direction',
    caption: 'Imagination Shaped Into Visual Stories',
    image: STUDIO_INFO.heroVisualPrimary,
    secondaryImage: STUDIO_INFO.heroVisualSecondary,
    tertiaryImage: assetUrl('gd.jpg'),
  },
  {
    id: 'animation',
    label: '2D & 3D Animation',
    discipline: 'Motion & Character',
    caption: 'Storyboarding, Animatics, 3D Models & Lighting',
    image: assetUrl('2d.jpg'),
    secondaryImage: STUDIO_INFO.heroVisualPrimary,
    tertiaryImage: assetUrl('gallery/3.jpg'),
  },
  {
    id: 'archviz',
    label: 'ArchViz & 3D Interior',
    discipline: 'Spatial Visualization',
    caption: 'Architectural Walkthroughs & Photoreal Stills',
    image: STUDIO_INFO.heroVisualSecondary,
    secondaryImage: assetUrl('gallery/4.jpg'),
    tertiaryImage: STUDIO_INFO.heroVisualPrimary,
  },
  {
    id: 'vfx',
    label: 'Media & VFX',
    discipline: 'Film & Broadcast',
    caption: 'Pre-Production, Compositing & SFX Finishing',
    image: assetUrl('ms.jpg'),
    secondaryImage: assetUrl('gallery/12.jpg'),
    tertiaryImage: assetUrl('2d.jpg'),
  },
  {
    id: 'digital',
    label: 'UI/UX & Web',
    discipline: 'Digital Products',
    caption: 'Intuitive Interfaces, Apps & Web Platforms',
    image: assetUrl('ui.jpg'),
    secondaryImage: assetUrl('gallery/13.jpg'),
    tertiaryImage: assetUrl('gallery/11.jpg'),
  },
];

export default function Hero({ onNavigate }: HeroProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const mainStageRef = useRef<HTMLDivElement>(null);
  const topInsetRef = useRef<HTMLDivElement>(null);
  const bottomInsetRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const fastDriftX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const fastDriftY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const counterDriftX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const counterDriftY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  useEffect(() => {
    if (prefersReducedMotion || userInteracted) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STUDIO_WORLDS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, userInteracted]);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.to(backdropRef.current, {
          yPercent: 14,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          yPercent: 18,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (mainStageRef.current) {
        gsap.to(mainStageRef.current, {
          yPercent: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (topInsetRef.current) {
        gsap.to(topInsetRef.current, {
          yPercent: -34,
          xPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (bottomInsetRef.current) {
        gsap.to(bottomInsetRef.current, {
          yPercent: 28,
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const activeWorld = STUDIO_WORLDS[activeIdx];

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#FAF7F2] pt-28 pb-8 text-[#182038] sm:pt-32"
    >
      {/* Atmospheric Layered Backdrop (Refracts Behind Frosted Glass Navbar) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={activeWorld.image}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-[0.2] blur-[65px] saturate-150 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_24%,rgba(24,32,56,0.08),transparent_52%),radial-gradient(ellipse_at_22%_72%,rgba(184,125,20,0.12),transparent_55%),linear-gradient(180deg,rgba(250,247,242,0.65)_0%,rgba(242,236,225,0.88)_100%)]" />
      </div>

      {/* Subtle Geometric Studio Orbit (Indigo & Champagne Hairlines) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-8%] z-0 hidden h-[640px] w-[640px] -translate-y-1/2 lg:block"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full animate-[spin_68s_linear_infinite] motion-reduce:animate-none">
          <rect
            x="40"
            y="40"
            width="320"
            height="320"
            rx="128"
            fill="none"
            stroke="#182038"
            strokeOpacity="0.12"
            strokeWidth="1.2"
          />
          <rect
            x="88"
            y="88"
            width="224"
            height="224"
            rx="64"
            fill="none"
            stroke="#B87D14"
            strokeOpacity="0.24"
            strokeWidth="1.2"
            transform="rotate(14 200 200)"
          />
          <circle
            cx="200"
            cy="200"
            r="68"
            fill="none"
            stroke="#182038"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Main Layered Editorial & 3D Exploded Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Typography & Action Column */}
        <div ref={headlineRef} className="lg:col-span-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel-light mb-7 inline-flex items-center gap-3 rounded-xl border border-white/85 px-4 py-2"
          >
            <img
              src={STUDIO_INFO.logo}
              alt="Aakar Studios"
              className="h-4 w-4 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="h-[1px] w-5 bg-[#B87D14]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#182038]">
              Aakar Studios · Multidisciplinary Studio
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.45rem,4.9vw,4.75rem)] font-semibold leading-[0.97] tracking-[-0.03em] text-[#182038]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                WE TURN IDEAS
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                INTO{' '}
                <span className="font-editorial text-[1.18em] font-semibold italic tracking-normal text-[#B87D14]">
                  Extraordinary
                </span>
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                VISUAL EXPERIENCES.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#4C5366] sm:text-lg"
          >
            {STUDIO_INFO.heroSubheadline}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="group inline-flex min-h-[50px] items-center gap-3 rounded-xl bg-[#182038] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FAF7F2] shadow-[0_14px_30px_-10px_rgba(24,32,56,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#273459] hover:text-[#F0B44B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="glass-panel-light inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-white/85 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#182038] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#182038]/30 hover:text-[#B87D14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
            >
              <span>Let&apos;s Talk</span>
            </button>
          </motion.div>
        </div>

        {/* Right Exploded 3-Plane 3D Studio Collage */}
        <div className="relative lg:col-span-6 lg:pl-6">
          <motion.div
            ref={mainStageRef}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformPerspective: 1100,
                  }
            }
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel-light relative z-10 rounded-2xl border border-white/90 p-3.5 shadow-[0_35px_90px_-22px_rgba(24,32,56,0.24)]"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#182038]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeWorld.image}
                  src={activeWorld.image}
                  alt={activeWorld.caption}
                  initial={prefersReducedMotion ? false : { opacity: 0.3, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.3 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#182038]/40 via-transparent to-transparent" />
            </div>

            <div className="mt-3 flex items-center justify-between px-1 pb-1">
              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#B87D14]">
                  {activeWorld.discipline}
                </p>
                <p className="font-editorial text-lg font-semibold italic text-[#182038]">
                  {activeWorld.caption}
                </p>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#182038]">
                0{activeIdx + 1} / 0{STUDIO_WORLDS.length}
              </span>
            </div>
          </motion.div>

          {/* Secondary Top-Right Exploded Plane */}
          <motion.div
            ref={topInsetRef}
            style={prefersReducedMotion ? undefined : { x: counterDriftX, y: counterDriftY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel-light hidden sm:block absolute -top-8 -right-4 z-20 w-40 rounded-xl border border-white/90 p-2 shadow-[0_24px_55px_-16px_rgba(24,32,56,0.26)] xl:-right-8 xl:w-48"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeWorld.tertiaryImage}
                src={activeWorld.tertiaryImage}
                alt=""
                initial={prefersReducedMotion ? false : { opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                transition={{ duration: 0.45 }}
                className="aspect-[3/2] w-full rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </motion.div>

          {/* Secondary Bottom-Left Exploded Plane */}
          <motion.div
            ref={bottomInsetRef}
            style={prefersReducedMotion ? undefined : { x: fastDriftX, y: fastDriftY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel-light hidden sm:block absolute -bottom-10 -left-4 z-20 w-36 rounded-xl border border-white/90 p-2 shadow-[0_26px_65px_-18px_rgba(24,32,56,0.26)] lg:-left-6 lg:w-44"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeWorld.secondaryImage}
                src={activeWorld.secondaryImage}
                alt=""
                initial={prefersReducedMotion ? false : { opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                transition={{ duration: 0.45 }}
                className="aspect-[4/5] w-full rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Bottom Interactive 5-Discipline Frosted Glass Dock */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="glass-panel-light flex flex-col justify-between gap-4 rounded-2xl border border-white/85 p-3 sm:flex-row sm:items-center sm:px-5 sm:py-3.5">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {STUDIO_WORLDS.map((world, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={world.id}
                  type="button"
                  onClick={() => {
                    setUserInteracted(true);
                    setActiveIdx(idx);
                  }}
                  className={`relative px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038] ${
                    isSelected
                      ? 'text-[#B87D14] underline decoration-[#B87D14] decoration-2 underline-offset-8'
                      : 'text-[#4C5366] hover:text-[#182038]'
                  }`}
                >
                  {world.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 self-start text-xs font-semibold text-[#182038] transition-colors hover:text-[#B87D14] sm:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.7, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#B87D14]" aria-hidden="true" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
