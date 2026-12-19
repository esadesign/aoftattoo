import { useState } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { LocaleContent, PageRoute, StudioInfo } from '../types/studio';

interface NavbarProps {
  studio: StudioInfo;
  instagramUrl: string;
  content: LocaleContent['nav'];
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const INSTAGRAM_CTA_LABEL = 'See my Instagram for more photos';

export function Navbar({
  studio,
  instagramUrl,
  content,
  activePage,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { page: PageRoute; label: string }[] = [
    { page: 'home', label: content.home },
    { page: 'portfolio', label: content.portfolio },
    { page: 'contact', label: content.contact },
  ];

  const handleSelectPage = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 navbar-glass border-b border-white/15">
      <div className="max-w-[1200px] mx-auto px-3 md:px-4 lg:px-6 h-16 md:h-20 flex items-center justify-between gap-2 md:gap-3 lg:gap-6">
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="inline-flex items-center gap-2 lg:gap-3 font-display text-[10px] min-[375px]:text-[11px] sm:text-xs lg:text-lg font-bold uppercase tracking-[0.5px] lg:tracking-[2px] text-white whitespace-nowrap shrink-0 text-left hover:text-[#D5D8E0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
        >
          <img
            src="/kuvat/logo.jpg"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 md:h-8 md:w-8 lg:h-12 lg:w-12 object-contain shrink-0 rounded-none logo-fog-blend"
          />
          <span>{studio.name}</span>
        </button>

        <div className="hidden md:flex items-center md:gap-2.5 lg:gap-6 shrink-0">
          <nav aria-label="Primary navigation" className="flex items-center md:gap-3 lg:gap-7">
            {navItems.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleSelectPage(item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2 md:text-[11px] lg:text-sm font-medium tracking-wider uppercase whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 ${
                    isActive
                      ? 'text-white border-white'
                      : 'text-[#B8BCC6] border-transparent hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center md:pl-2.5 lg:pl-5 border-l border-white/15">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 lg:gap-2 rounded-full border border-white/20 bg-white/[0.04] md:px-2.5 lg:px-4 md:py-1.5 lg:py-2 md:text-[11px] lg:text-xs font-medium text-[#E2E4E9] hover:text-white hover:border-white/50 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <Instagram size={14} aria-hidden="true" className="shrink-0" />
              <span>{INSTAGRAM_CTA_LABEL}</span>
            </a>
          </div>
        </div>

        <div className="flex md:hidden items-center gap-2 shrink-0">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={INSTAGRAM_CTA_LABEL}
            title={INSTAGRAM_CTA_LABEL}
            className="rounded-full min-w-[40px] min-h-[40px] flex items-center justify-center border border-white/20 text-[#E2E4E9] hover:border-white hover:text-white transition-colors"
          >
            <Instagram size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? content.menuCloseAria : content.menuOpenAria}
            className="rounded-full min-w-[40px] min-h-[40px] flex items-center justify-center border border-white/20 text-white hover:border-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden navbar-glass border-t border-white/15 px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleSelectPage(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-3 min-h-[44px] text-sm font-medium uppercase tracking-wider border-b border-white/10 transition-colors cursor-pointer ${
                  isActive ? 'text-white font-semibold' : 'text-[#B8BCC6] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="px-3 pt-3 pb-1">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#E2E4E9] hover:border-white/50 hover:text-white transition-colors"
            >
              <Instagram size={16} aria-hidden="true" />
              <span>{INSTAGRAM_CTA_LABEL}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
