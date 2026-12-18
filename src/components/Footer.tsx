import { STUDIO_INFO, STUDIO_LOCATION } from '../data/studioData';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'team', label: 'Our Team' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="overflow-hidden border-t border-[#182038]/12 bg-[#E4DFD5] text-[#182038]">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-10 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Statement */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3 text-[#182038] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B87D14]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
                <img
                  src={STUDIO_INFO.logo}
                  alt="Aakar Studios mark"
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-[#182038]">
                {STUDIO_INFO.name}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4C5366]">
              Design-driven creative and digital production studio crafting animation, graphic communication, architectural visualization, VFX, and web experiences.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#182038]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="editorial-link text-[#4C5366] transition-colors hover:text-[#182038]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary with Clickable Location */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#182038]">
              Bengaluru Studio
            </h3>
            <a
              href={STUDIO_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-sm leading-relaxed text-[#4C5366] transition-colors hover:text-[#182038]"
            >
              {STUDIO_INFO.address}
            </a>
            <div className="mt-4 flex flex-col gap-1.5 text-sm">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="w-fit font-medium text-[#182038] transition-colors hover:text-[#B87D14]"
              >
                {STUDIO_INFO.email}
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                className="w-fit font-medium tabular-nums text-[#182038] transition-colors hover:text-[#B87D14]"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#182038]/12 pt-6 text-xs text-[#4C5366] sm:flex-row sm:items-center">
          <p>{STUDIO_INFO.copyright}</p>
          <p>Bengaluru, Karnataka · India</p>
        </div>
      </div>
    </footer>
  );
}
