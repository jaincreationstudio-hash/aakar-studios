import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ADDITIONAL_CAPABILITIES, SERVICES } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onSelectProjectType: (serviceTitle: string) => void;
}

export default function Services({ onSelectProjectType }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const capTrackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeService = SERVICES[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { y: 36, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'top 30%',
              scrub: true,
            },
          }
        );
      }

      if (capTrackRef.current) {
        gsap.fromTo(
          capTrackRef.current,
          { xPercent: 3 },
          {
            xPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: capTrackRef.current,
              start: 'top bottom',
              end: 'bottom top',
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
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#E5E8EE] via-[#EDE9E0] to-[#E5E8EE] py-20 text-[#182038] sm:py-28 lg:py-36"
    >
      {/* Soft Studio Color Field Behind Frosted Panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(24,32,56,0.08),transparent_52%),radial-gradient(ellipse_at_20%_70%,rgba(184,125,20,0.11),transparent_54%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#182038]/12 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B87D14]">
              Disciplines &amp; Craft
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-tight text-balance">
              Services Built Around{' '}
              <span className="font-editorial italic font-semibold">Visual Craft.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4C5366] sm:text-base">
            Select or hover any discipline to explore our end-to-end production pipeline across print, animation, VFX, and digital interfaces.
          </p>
        </div>

        {/* Interactive Runway + Sticky Frosted-Glass Visual Stage */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="divide-y divide-[#182038]/12 border-b border-[#182038]/12 lg:col-span-7">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="py-7 sm:py-8"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    className="group flex w-full items-baseline justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#182038]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span
                        className={`font-display text-sm font-semibold tabular-nums transition-colors duration-200 ${
                          isActive ? 'text-[#B87D14]' : 'text-[#5B6275]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <h3
                        className={`font-display text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-4xl lg:text-[2.45rem] ${
                          isActive
                            ? 'translate-x-2 text-[#182038]'
                            : 'text-[#5B6275] group-hover:translate-x-2 group-hover:text-[#182038]'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? 'rotate-45 text-[#B87D14]'
                          : 'text-[#5B6275] group-hover:text-[#182038]'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={service.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 pl-0 sm:pl-12">
                          <p className="max-w-2xl text-sm leading-relaxed text-[#4C5366] sm:text-base">
                            {service.summary}
                          </p>

                          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 text-xs text-[#182038] sm:grid-cols-2 sm:text-sm">
                            {service.highlights.map((highlight) => (
                              <li key={highlight} className="flex items-center gap-2">
                                <span aria-hidden="true" className="font-semibold text-[#B87D14]">
                                  —
                                </span>
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Mobile/Tablet Inline Preview */}
                          <div className="glass-panel-light mt-6 overflow-hidden rounded-xl border border-white/85 p-2 lg:hidden">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              className="aspect-[3/2] w-full rounded-lg object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          <div className="mt-6">
                            <button
                              type="button"
                              onClick={() => onSelectProjectType(service.title)}
                              className="editorial-link text-xs font-semibold tracking-wider uppercase text-[#182038] transition-colors hover:text-[#B87D14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#182038]"
                            >
                              Start a {service.shortTitle} Project
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Mask-Wipe Frosted Visual Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <div ref={stageRef} className="sticky top-28">
              <div className="glass-panel-light rounded-2xl border border-white/90 p-3.5 shadow-[0_28px_70px_-20px_rgba(24,32,56,0.2)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE5DC]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.image}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }
                      }
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.7 }
                      }
                      transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full"
                    >
                      <img
                        src={activeService.image}
                        alt={activeService.imageAlt}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between pt-4 pb-1 px-1">
                  <div>
                    <p className="text-xs text-[#5B6275]">{activeService.index} Studio Discipline</p>
                    <p className="mt-0.5 font-editorial text-xl font-semibold italic text-[#182038]">
                      {activeService.title}
                    </p>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[#B87D14]">
                    0{activeIndex + 1} / 0{SERVICES.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-Scrubbed Additional Creative Capabilities Track */}
        <div className="mt-24 border-t border-[#182038]/12 pt-14">
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#182038] sm:text-3xl">
              Additional Creative Capabilities
            </h3>
            <span className="text-xs text-[#5B6275]">
              Architectural Walkthroughs · Commercial Ads · E-Learning &amp; AR/VR
            </span>
          </div>

          <div ref={capTrackRef} className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {ADDITIONAL_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.title}
                className="glass-panel-light group rounded-2xl border border-white/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B87D14]/45"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-editorial text-2xl font-semibold italic tabular-nums text-[#B87D14]">
                    0{idx + 5}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[#5B6275] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#182038]"
                  />
                </div>
                <h4 className="mt-4 font-display text-xl font-semibold text-[#182038]">
                  {cap.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#4C5366]">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
