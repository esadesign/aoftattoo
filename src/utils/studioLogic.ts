import { DEFAULT_CONTENT } from '../data/defaultContent';
import {
  BookingFormErrors,
  BookingFormValues,
  CategoryMeta,
  CategorySlug,
  LocaleContent,
  PortfolioItem,
  StudioContentData,
} from '../types/studio';

export interface GroupedPortfolioSection {
  category: CategoryMeta;
  items: PortfolioItem[];
}

export function groupPortfolioByCategory(
  items: PortfolioItem[],
  categories: CategoryMeta[],
  activeCategory: CategorySlug | 'all',
): GroupedPortfolioSection[] {
  const targetCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((category) => category.slug === activeCategory);

  return targetCategories.map((category) => ({
    category,
    items: items.filter((item) => item.category === category.slug),
  }));
}

export function filterPortfolioItems(
  items: PortfolioItem[],
  activeCategory: CategorySlug | 'all',
): PortfolioItem[] {
  if (activeCategory === 'all') {
    return items;
  }
  return items.filter((item) => item.category === activeCategory);
}

const CATEGORY_ALIASES: Record<string, CategorySlug> = {
  'sak yant': 'sak-yant',
  sakyant: 'sak-yant',
  'sak-yant': 'sak-yant',
  realism: 'realistic',
  realistic: 'realistic',
  'realistic style': 'realistic',
  'realistic style tattoos': 'realistic',
  geometric: 'geometric',
  geometry: 'geometric',
  'geometric style': 'geometric',
  'geometric style tattoos': 'geometric',
  polynesian: 'polynesian',
  'polynesian style': 'polynesian',
  'polynesian style tattoos': 'polynesian',
  'full sleeve': 'full-sleeve',
  fullsleeve: 'full-sleeve',
  'full-sleeve': 'full-sleeve',
  'full sleeve tattoos': 'full-sleeve',
  'half sleeve': 'half-sleeve',
  halfsleeve: 'half-sleeve',
  'half-sleeve': 'half-sleeve',
  'half sleeve tattoos': 'half-sleeve',
  'full back': 'full-back',
  fullback: 'full-back',
  'full-back': 'full-back',
  'full back tattoos': 'full-back',
  coverup: 'coverup',
  'cover up': 'coverup',
  'cover-up': 'coverup',
  'cover-up tattoos': 'coverup',
  minimal: 'minimal',
  minimalist: 'minimal',
  'minimal tattoos': 'minimal',
  'small job': 'small-jobs',
  'small jobs': 'small-jobs',
  'small-job': 'small-jobs',
  'small-jobs': 'small-jobs',
  'small job tattoos': 'small-jobs',
};

export function resolvePortfolioCategoryFilter(
  rawLabel: string,
  categories: CategoryMeta[],
): CategorySlug | 'all' {
  const normalized = rawLabel.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized || normalized === 'all') {
    return 'all';
  }

  const normalizedSlug = normalized.replace(/\s+/g, '-');
  const directMatch = categories.find(
    (category) =>
      category.slug.toLowerCase() === normalizedSlug ||
      category.label.toLowerCase() === normalized,
  );
  if (directMatch) {
    return directMatch.slug;
  }

  const aliasSlug = CATEGORY_ALIASES[normalized] ?? CATEGORY_ALIASES[normalizedSlug];
  if (aliasSlug && categories.some((category) => category.slug === aliasSlug)) {
    return aliasSlug;
  }

  const prefixMatch = categories.find((category) => {
    const labelLower = category.label.toLowerCase();
    return labelLower.startsWith(normalized) || normalized.startsWith(category.slug.replace(/-/g, ' '));
  });
  if (prefixMatch) {
    return prefixMatch.slug;
  }

  return 'all';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateBookingForm(
  values: BookingFormValues,
  validationMessages: LocaleContent['contact']['validation'],
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!values.name.trim()) {
    errors.name = validationMessages.nameRequired;
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = validationMessages.emailInvalid;
  }

  if (!values.message.trim()) {
    errors.message = validationMessages.messageRequired;
  }

  return errors;
}

export function buildMailtoUrl(
  studioEmail: string,
  values: BookingFormValues,
): string {
  const cleanName = values.name.trim();
  const cleanEmail = values.email.trim();
  const cleanMessage = values.message.trim();

  const subject = encodeURIComponent(
    `Tattoo Session Inquiry from ${cleanName}`,
  );
  const body = encodeURIComponent(
    `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
  );

  return `mailto:${studioEmail}?subject=${subject}&body=${body}`;
}

export function normalizeStudioContent(raw: unknown): StudioContentData {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_CONTENT;
  }

  const candidate = raw as Partial<StudioContentData>;

  return {
    studio: {
      ...DEFAULT_CONTENT.studio,
      ...(candidate.studio ?? {}),
    },
    portfolio:
      Array.isArray(candidate.portfolio) && candidate.portfolio.length > 0
        ? candidate.portfolio
        : DEFAULT_CONTENT.portfolio,
    en: {
      ...DEFAULT_CONTENT.en,
      ...(candidate.en ?? {}),
      nav: { ...DEFAULT_CONTENT.en.nav, ...(candidate.en?.nav ?? {}) },
      hero: { ...DEFAULT_CONTENT.en.hero, ...(candidate.en?.hero ?? {}) },
      whyChooseUs: {
        ...DEFAULT_CONTENT.en.whyChooseUs,
        ...(candidate.en?.whyChooseUs ?? {}),
      },
      reviews: {
        ...DEFAULT_CONTENT.en.reviews,
        ...(candidate.en?.reviews ?? {}),
        items:
          Array.isArray(candidate.en?.reviews?.items) &&
          candidate.en.reviews.items.length > 0
            ? candidate.en.reviews.items
            : DEFAULT_CONTENT.en.reviews.items,
      },
      nailSalon: {
        ...DEFAULT_CONTENT.en.nailSalon,
        ...(candidate.en?.nailSalon ?? {}),
      },
      portfolio: {
        ...DEFAULT_CONTENT.en.portfolio,
        ...(candidate.en?.portfolio ?? {}),
      },
      contact: {
        ...DEFAULT_CONTENT.en.contact,
        ...(candidate.en?.contact ?? {}),
        validation: {
          ...DEFAULT_CONTENT.en.contact.validation,
          ...(candidate.en?.contact?.validation ?? {}),
        },
      },
      footer: { ...DEFAULT_CONTENT.en.footer, ...(candidate.en?.footer ?? {}) },
    },
  };
}
