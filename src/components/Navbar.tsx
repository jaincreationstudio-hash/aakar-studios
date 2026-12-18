import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'team', label: 'Our Team' },
];

export default function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollLockRef = useRef<number>(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      if (Date.now() < scrollLockRef.current) return;

      const sectionIds = ['home', 'about', 'services', 'work', 'team', 'contact'];
      const offset = window.innerHeight * 0.34;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection('contact');
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    scrollLockRef.current = Date.now() + 950;
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 lg:px-10">
        <div
          className={`glass-nav relative mx-auto max-w-[1440px] overflow-hidden rounded-2xl border transition-all duration-300 ${
            scrolled
              ? 'border-white/30 shadow-[0_22px_55px_-14px_rgba(16,23,41,0.45)]'
              : 'border-white/25'
          }`}
        >
          {/* Specular Top Gloss Reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.14] to-transparent"
          />

          <div className="relative z-10 flex h-16 items-center justify-between gap-8 px-5 sm:h-[72px] sm:px-8">
            {/* Zone 1: Prominent Larger Aakar Studios Wordmark */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              className="group flex items-center gap-3.5 whitespace-nowrap shrink-0 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B44B]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 p-1 shadow-md transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10">
                <img
                  src={STUDIO_INFO.logo}
                  alt="Aakar Studios mark"
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-[1.65rem]">
                Aakar Studios
              </span>
            </a>

            {/* Zone 2: Text-Only Highlight Navigation (Zero Background Color Patch) */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`relative py-2 text-sm font-medium tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B44B] ${
                      isActive
                        ? 'text-[#F0B44B] drop-shadow-[0_0_12px_rgba(240,180,75,0.45)]'
                        : 'text-white/75 hover:text-[#F0B44B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-0 bottom-0.5 h-[2px] bg-[#F0B44B]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Glossy Contact Action & Mobile Drawer Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contact');
                }}
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B44B] ${
                  activeSection === 'contact'
                    ? 'border-[#F0B44B]/70 bg-white/15 text-[#F0B44B]'
                    : 'border-white/30 bg-white/12 text-white hover:border-[#F0B44B]/60 hover:bg-white/20 hover:text-[#F0B44B]'
                }`}
              >
                <span>Contact</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B44B]"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX }}
            className="h-[2px] w-full origin-left bg-gradient-to-r from-[#F0B44B] via-white/80 to-[#F0B44B]"
          />
        </div>
      </header>

      {/* Mobile Fullscreen Frosted Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#182038]/95 px-6 pt-28 pb-10 text-[#FAF7F2] backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/12">
              {[...NAV_ITEMS, { id: 'contact', label: 'Contact' }].map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-baseline justify-between py-4 font-display text-2xl font-medium transition-colors ${
                      isActive ? 'text-[#F0B44B]' : 'text-[#FAF7F2] hover:text-[#F0B44B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs tabular-nums text-white/60">0{idx + 1}</span>
                  </a>
                );
              })}
            </nav>

            <div className="border-t border-white/12 pt-6 text-sm text-white/75">
              <p className="text-[#FAF7F2]">{STUDIO_INFO.email}</p>
              <p className="mt-1 tabular-nums">{STUDIO_INFO.phoneDisplay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
