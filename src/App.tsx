import { useEffect, useState } from 'react';
import { ContactPage } from './components/ContactPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { PortfolioPage } from './components/PortfolioPage';
import { DEFAULT_CONTENT } from './data/defaultContent';
import { CategorySlug, PageRoute, StudioContentData } from './types/studio';
import { normalizeStudioContent } from './utils/studioLogic';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] = useState<
    CategorySlug | 'all'
  >('all');
  const [contentData, setContentData] = useState<StudioContentData>(DEFAULT_CONTENT);

  useEffect(() => {
    let isMounted = true;

    fetch('/data/content.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((json: unknown) => {
        if (isMounted) {
          setContentData(normalizeStudioContent(json));
        }
      })
      .catch(() => {
        // Keep in-memory DEFAULT_CONTENT fallback if CMS JSON fetch fails
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleNavigate = (page: PageRoute, category?: CategorySlug | 'all') => {
    if (page === 'portfolio') {
      setSelectedPortfolioCategory(category ?? 'all');
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeLocale = contentData.en;

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#0d0e11]"
        style={{ transform: 'translateZ(0)' }}
      >
        <div className="site-smoke-bg absolute inset-0" />
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-30 mix-blend-screen"
        >
          <filter id="site-smoke-texture">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012"
              numOctaves="3"
              seed="5"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.72  0 0 0 0 0.75  0 0 0 0 0.80  0 0 0 0.6 0"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#site-smoke-texture)" />
        </svg>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col text-[#CCCCCC]">
        <Navbar
          studio={contentData.studio}
          instagramUrl={contentData.studio.instagram}
          content={activeLocale.nav}
          activePage={activePage}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              content={activeLocale}
              studio={contentData.studio}
              onNavigate={handleNavigate}
            />
          )}
          {activePage === 'portfolio' && (
            <PortfolioPage
              content={activeLocale.portfolio}
              items={contentData.portfolio}
              selectedCategory={selectedPortfolioCategory}
              onSelectCategory={setSelectedPortfolioCategory}
            />
          )}
          {activePage === 'contact' && (
            <ContactPage
              content={activeLocale.contact}
              studio={contentData.studio}
            />
          )}
        </main>

        <Footer content={activeLocale.footer} studio={contentData.studio} />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
