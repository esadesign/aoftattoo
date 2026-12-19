import { ExternalLink, Star } from 'lucide-react';
import { CategorySlug, LocaleContent, PageRoute, StudioInfo } from '../types/studio';
import { resolvePortfolioCategoryFilter } from '../utils/studioLogic';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';
import { VideoShowcase } from './VideoShowcase';

interface HomePageProps {
  content: LocaleContent;
  studio: StudioInfo;
  onNavigate: (page: PageRoute, category?: CategorySlug | 'all') => void;
}

interface StyleTickerItem {
  label: string;
  isPortfolioStyle: boolean;
}

const STYLE_TICKER_ITEMS: StyleTickerItem[] = [
  { label: 'SAK YANT', isPortfolioStyle: true },
  { label: 'REALISM', isPortfolioStyle: true },
  { label: 'GEOMETRIC', isPortfolioStyle: true },
  { label: 'POLYNESIAN', isPortfolioStyle: true },
  { label: 'FULL SLEEVE', isPortfolioStyle: true },
  { label: 'MINIMAL', isPortfolioStyle: true },
  { label: 'NAILS & EYELASHES', isPortfolioStyle: false },
  { label: 'KARON & KATA PHUKET', isPortfolioStyle: false },
];

export function HomePage({ content, studio, onNavigate }: HomePageProps) {
  const foregroundHeroImage =
    studio.heroImage && studio.heroImage !== '/kuvat/logo.jpg'
      ? studio.heroImage
      : '/kuvat/hero.jpg';

  const handleStyleClick = (styleLabel: string) => {
    const matchedCategory = resolvePortfolioCategoryFilter(
      styleLabel,
      content.portfolio.categories,
    );
    onNavigate('portfolio', matchedCategory);
  };

  return (
    <div>
      <section aria-labelledby="hero-heading" className="relative z-10 overflow-hidden bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <img
            src="/kuvat/logo.jpg"
            alt=""
            className="w-[420px] sm:w-[540px] lg:w-[640px] max-w-[92%] max-h-[92%] object-contain opacity-40"
            style={{
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 55%, transparent 92%)',
              maskImage: 'radial-gradient(ellipse at center, black 55%, transparent 92%)',
            }}
          />
        </div>

        <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative z-30 flex flex-col justify-center space-y-6">
            <p className="text-xs sm:text-sm uppercase tracking-[2px] text-[#B8BCC6]">
              {content.hero.locationLine}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold uppercase tracking-[2px] leading-[1.15] text-white [text-wrap:balance]"
              style={{
                textShadow:
                  '0 0 10px rgba(255, 255, 255, 0.55), 0 0 26px rgba(255, 255, 255, 0.28)',
              }}
            >
              {content.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-[#D5D8E0] leading-relaxed max-w-xl">
              {content.hero.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="cta-primary rounded-full px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[2px] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
              >
                {content.hero.cta}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="cta-secondary rounded-full px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[2px] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
              >
                {content.hero.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative z-20 flex items-center justify-center">
            <div className="w-full max-w-[540px] aspect-[4/3] rounded-xl border border-[#2a2c32] bg-[#0e0f12] shadow-2xl overflow-hidden">
              <StudioImage
                src={foregroundHeroImage}
                alt={content.hero.imageAlt}
                loading="eager"
                fallbackTitle={studio.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <div
        aria-label="Tattoo and beauty services"
        data-testid="style-marquee"
        className="bg-black/45 border-y border-white/15 py-3 px-4 sm:px-6"
      >
        <ul className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-2.5 gap-y-2">
          {STYLE_TICKER_ITEMS.map((item, index) => (
            <li
              key={item.label}
              className="flex items-center gap-2 sm:gap-2.5 font-display text-[11px] font-bold uppercase tracking-[1.3px] text-[#C6CAD3]"
            >
              {item.isPortfolioStyle ? (
                <button
                  type="button"
                  onClick={() => handleStyleClick(item.label)}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[1.3px] text-[#E2E4E9] hover:bg-white/12 hover:border-white/45 hover:text-white active:bg-white/15 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                >
                  {item.label}
                </button>
              ) : (
                <span className="text-[#B8BCC6] whitespace-nowrap">{item.label}</span>
              )}
              {index < STYLE_TICKER_ITEMS.length - 1 && (
                <span aria-hidden="true" className="text-[#6E7380]">
                  •
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 space-y-20">
        <Reveal>
          <section aria-labelledby="why-choose-us-heading" className="space-y-8">
            <div className="border-b border-white/12 pb-4">
              <h2
                id="why-choose-us-heading"
                className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[2px] text-[#C6CAD3]"
              >
                {content.whyChooseUs.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.whyChooseUs.cards.map((card, index) => (
                <Reveal key={card.title} delayMs={index * 80} className="h-full">
                  <article className="luxury-card bg-[#121212]/90 h-full border border-white/15 rounded-xl p-8 flex flex-col gap-4">
                    <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-[2px] text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#E2E4E9] leading-relaxed">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delayMs={40}>
          <VideoShowcase />
        </Reveal>

        <Reveal delayMs={60}>
          <section aria-labelledby="google-reviews-heading" className="space-y-8">
            <div className="border-b border-white/12 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  id="google-reviews-heading"
                  className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[2px] text-[#C6CAD3]"
                >
                  {content.reviews.heading}
                </h2>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-[#E2E4E9]">
                  {content.reviews.ratingSummary}
                </span>
              </div>

              <a
                href={content.reviews.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[1.5px] inline-flex items-center gap-2 self-start sm:self-auto"
              >
                <span>{content.reviews.ctaLabel}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.reviews.items.map((review, index) => (
                <Reveal key={review.author} delayMs={index * 80} className="h-full">
                  <article className="luxury-card bg-[#121212]/90 h-full border border-white/15 rounded-xl p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            size={16}
                            aria-hidden="true"
                            className={
                              starIdx < review.rating
                                ? 'fill-[#F5C542] text-[#F5C542]'
                                : 'text-white/25'
                            }
                          />
                        ))}
                      </div>
                      <p className="text-sm sm:text-base text-[#E2E4E9] leading-relaxed">
                        “{review.text}”
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4 flex items-center justify-between gap-3 text-xs">
                      <span className="font-semibold uppercase tracking-[1.5px] text-white">
                        {review.author}
                      </span>
                      <span className="text-[#9CA0AB]">
                        {review.date || 'Google Review'}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delayMs={80}>
          <section aria-labelledby="nail-salon-heading" className="bg-transparent">
            <div className="luxury-card bg-[#121212]/90 border border-white/15 rounded-xl p-8 sm:p-12 text-center space-y-6">
              <h2
                id="nail-salon-heading"
                className="font-display text-lg sm:text-2xl font-bold uppercase tracking-[2px] text-white"
              >
                {content.nailSalon.title}
              </h2>
              <p className="text-sm sm:text-base text-[#D5D8E0] leading-relaxed max-w-3xl mx-auto">
                {content.nailSalon.body}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-2 text-left">
                <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4 sm:p-5 space-y-1.5">
                  <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[1.5px] text-white">
                    Nails
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C6CAD3] leading-relaxed">
                    Gel manicures, custom nail art, and refreshing nail care services.
                  </p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4 sm:p-5 space-y-1.5">
                  <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[1.5px] text-white">
                    Eyelashes
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C6CAD3] leading-relaxed">
                    Custom eyelash extensions &amp; lash treatments crafted for a clean, lasting finish.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}