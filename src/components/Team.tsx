import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TEAM_MEMBERS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const leftMembers = [TEAM_MEMBERS[0], TEAM_MEMBERS[2]];
  const rightMembers = [TEAM_MEMBERS[1], TEAM_MEMBERS[3]];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (colLeftRef.current) {
        gsap.fromTo(
          colLeftRef.current,
          { y: 24 },
          {
            y: -26,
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
      if (colRightRef.current) {
        gsap.fromTo(
          colRightRef.current,
          { y: -24 },
          {
            y: 42,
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
  }, [prefersReducedMotion]);

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#182038]/10 bg-[#F2ECE1] py-20 text-[#182038] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B87D14]">
                The People Behind the Craft
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-semibold leading-[1.04] tracking-tight text-balance">
                Our{' '}
                <span className="font-editorial italic font-semibold text-[#B87D14]">
                  Team
                </span>
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-[#4C5366]">
                Multidisciplinary leadership across graphic communication, 3D &amp; spatial AR/VR entertainment, web engineering, and animation direction.
              </p>

              <div className="mt-10 border-t border-[#182038]/12 pt-6 text-xs text-[#4C5366]">
                <p className="font-semibold text-[#182038]">Bengaluru Studio Leadership</p>
                <p className="mt-1">Design · 3D &amp; AR/VR · Engineering · Direction</p>
              </div>
            </div>
          </div>

          {/* Right Staggered Opposing Parallax Columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:gap-10">
            {/* Column 1 */}
            <div ref={colLeftRef} className="flex flex-col gap-8 lg:gap-10">
              {leftMembers.map((member, idx) => (
                <motion.article
                  key={member.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel-light group rounded-2xl border border-white/85 p-5 shadow-[0_18px_45px_-22px_rgba(24,32,56,0.16)]"
                >
                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#F5F2EC] p-5">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role} at Aakar Studios`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-lg object-cover object-top grayscale-[20%] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>

                  <div className="mt-5 border-t border-[#182038]/10 pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#182038]">
                        {member.name}
                      </h3>
                      <span className="font-editorial text-sm font-semibold italic tabular-nums text-[#5B6275]">
                        0{idx === 0 ? 1 : 3}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold tracking-wider uppercase text-[#B87D14]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4C5366]">{member.bio}</p>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Column 2 */}
            <div ref={colRightRef} className="flex flex-col gap-8 sm:mt-16 lg:gap-10">
              {rightMembers.map((member, idx) => (
                <motion.article
                  key={member.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel-light group rounded-2xl border border-white/85 p-5 shadow-[0_18px_45px_-22px_rgba(24,32,56,0.16)]"
                >
                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#F5F2EC] p-5">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role} at Aakar Studios`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-lg object-cover object-top grayscale-[20%] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>

                  <div className="mt-5 border-t border-[#182038]/10 pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#182038]">
                        {member.name}
                      </h3>
                      <span className="font-editorial text-sm font-semibold italic tabular-nums text-[#5B6275]">
                        0{idx === 0 ? 2 : 4}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold tracking-wider uppercase text-[#B87D14]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4C5366]">{member.bio}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
