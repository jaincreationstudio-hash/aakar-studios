import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetUrl, STUDIO_INFO } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'Graphic Design',
  '2D & 3D Animation',
  'Architectural Walkthroughs & Stills',
  'Media Production',
  'Visual Effects & Compositing',
  'SFX',
  'UI/UX, App & Web Development',
  'Commercial Advertisements',
];

const PIPELINE_STEPS = [
  {
    num: '01',
    title: 'Concept & Storyboard',
    detail: 'Visual strategy, creative direction, storyboarding, and animatics.',
  },
  {
    num: '02',
    title: 'Design & 3D Craft',
    detail: 'Graphic systems, 3D modeling, textures, characters, and architectural lighting.',
  },
  {
    num: '03',
    title: 'Production & VFX',
    detail: 'Live media production, compositing, SFX, and motion finishing.',
  },
  {
    num: '04',
    title: 'Digital & Interactive',
    detail: 'UI/UX interfaces, web engineering, mobile apps, and e-learning delivery.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameLeftRef = useRef<HTMLDivElement>(null);
  const frameCenterRef = useRef<HTMLDivElement>(null);
  const frameRightRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (frameLeftRef.current) {
        gsap.fromTo(
          frameLeftRef.current,
          { y: 36 },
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

      if (frameCenterRef.current) {
        gsap.fromTo(
          frameCenterRef.current,
          { y: -28 },
          {
            y: 34,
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

      if (frameRightRef.current) {
        gsap.fromTo(
          frameRightRef.current,
          { y: 48 },
          {
            y: -44,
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

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0.15 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: progressBarRef.current,
              start: 'top 85%',
              end: 'top 35%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#182038]/10 bg-[#F2ECE1] text-[#182038]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        {/* Top Editorial Heading */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#182038]/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B87D14]">
              Our Philosophy
            </p>
          </div>
          <div className="lg:col-span-9">
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.15rem,4.1vw,3.9rem)] font-semibold leading-[1.04] tracking-tight text-balance"
            >
              Creativity Shaped by{' '}
              <span className="font-editorial italic font-semibold text-[#B87D14]">
                Imagination.
              </span>{' '}
              Built With{' '}
              <span className="font-editorial italic font-semibold">Technology.</span>
            </motion.h2>
          </div>
        </div>

        {/* Studio Narrative + 3-Frame Opposing Parallax Triptych */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="grid grid-cols-12 items-center gap-4 lg:col-span-6">
            <div
              ref={frameLeftRef}
              className="glass-panel-light col-span-5 rounded-xl border border-white/85 p-2 shadow-lg"
            >
              <img
                src={STUDIO_INFO.heroVisualSecondary}
                alt="Isometric 3D architectural render by Aakar Studios"
                loading="lazy"
                className="aspect-[3/4] w-full rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              ref={frameCenterRef}
              className="glass-panel-light col-span-7 rounded-xl border border-white/85 p-2.5 shadow-xl"
            >
              <img
                src={STUDIO_INFO.heroVisualPrimary}
                alt="Aakar Studios multidisciplinary creative workspace"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
              <p className="pt-2 pb-0.5 font-editorial text-sm italic text-[#4C5366]">
                Design, Animation &amp; Spatial Visualization
              </p>
            </div>

            <div
              ref={frameRightRef}
              className="glass-panel-light col-span-6 col-start-4 -mt-6 rounded-xl border border-white/85 p-2 shadow-xl"
            >
              <img
                src={assetUrl('gd.jpg')}
                alt="Aakar Studios creative studio concept"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-display text-2xl leading-snug font-medium text-[#182038] sm:text-[1.85rem]">
              {STUDIO_INFO.aboutLead}
            </p>

            <p className="mt-6 text-base leading-relaxed text-[#4C5366] sm:text-lg">
              {STUDIO_INFO.aboutBody}
            </p>

            <div className="mt-12">
              <div className="mb-4 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-[#5B6275]">
                <span>Studio Production Pipeline</span>
                <span className="text-[#B87D14]">End-to-End Execution</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-[#182038]/12">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#182038] via-[#B87D14] to-[#182038]"
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PIPELINE_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="glass-panel-light rounded-xl border border-white/85 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="font-editorial text-lg font-semibold italic tabular-nums text-[#B87D14]">
                      {step.num}
                    </span>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#182038]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4C5366]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Distinct Glossy Translucent Glass Marquee Divider Band */}
      <div className="glass-marquee-band relative overflow-hidden border-y border-white/25 py-4 text-[#FAF7F2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent"
        />
        <div className="relative z-10 flex w-max items-center gap-10 animate-[marquee_30s_linear_infinite] motion-reduce:animate-none">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display text-sm font-medium tracking-wider uppercase text-white/95 sm:text-base">
                {item}
              </span>
              <span aria-hidden="true" className="text-sm font-bold text-[#F0B44B]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
