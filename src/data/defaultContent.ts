import { CategorySlug, StudioContentData } from '../types/studio';

export const CATEGORY_ORDER: CategorySlug[] = [
  'sak-yant',
  'realistic',
  'geometric',
  'polynesian',
  'full-sleeve',
  'half-sleeve',
  'full-back',
  'coverup',
  'minimal',
  'small-jobs',
];

export const DEFAULT_CONTENT: StudioContentData = {
  studio: {
    name: 'Aof Tattoo Studio Phuket',
    heroImage: '/kuvat/hero.jpg',
    email: 'aof@aoftattoostudio.com',
    phone: '+66 92 701 3659',
    address: '98, 98 Kata Rd, Karon, Amphoe Mueang Phuket, Phuket 83100, Thailand',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=98%20Kata%20Rd%2C%20Karon%2C%20Amphoe%20Mueang%20Phuket%2C%20Phuket%2083100%2C%20Thailand&t=&z=16&ie=UTF8&iwloc=&output=embed',
    instagram: 'https://www.instagram.com/aoftattoophuket/',
  },
  portfolio: [
    {
      image: '/images/sak-yant/sak-yant-01.jpg',
      category: 'sak-yant',
      title: 'Sacred Yantra Upper Back Sak Yant',
    },
    {
      image: '/images/realistic/realistic-01.jpg',
      category: 'realistic',
      title: 'Black & Grey Realism Lion Portrait',
    },
    {
      image: '/images/geometric/geometric-01.jpg',
      category: 'geometric',
      title: 'Sacred Geometry Dotwork Chest & Shoulder',
    },
    {
      image: '/images/polynesian/polynesian-01.jpg',
      category: 'polynesian',
      title: 'Traditional Polynesian Upper Arm Band',
    },
    {
      image: '/images/full-sleeve/full-sleeve-01.jpg',
      category: 'full-sleeve',
      title: 'Irezumi Koi & Peony Full Sleeve',
    },
    {
      image: '/images/half-sleeve/half-sleeve-01.jpg',
      category: 'half-sleeve',
      title: 'Neo-Japanese Dragon Half Sleeve',
    },
    {
      image: '/images/full-back/full-back-01.jpg',
      category: 'full-back',
      title: 'Hannya & Serpent Full Back Masterpiece',
    },
    {
      image: '/images/coverup/coverup-01.jpg',
      category: 'coverup',
      title: 'Raven & Botanical Blackwork Cover-Up',
    },
    {
      image: '/images/minimal/minimal-01.jpg',
      category: 'minimal',
      title: 'Single-Needle Lotus & Crescent Wrist',
    },
    {
      image: '/images/small-jobs/small-jobs-01.jpg',
      category: 'small-jobs',
      title: 'Fine-Line Compass & Wave Ankle Piece',
    },
  ],
  en: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      contact: 'Contact',
      menuOpenAria: 'Open navigation menu',
      menuCloseAria: 'Close navigation menu',
    },
    hero: {
      title: 'AOF TATTOO STUDIO PHUKET',
      subtitle:
        'Expertise in various tattoo styles including Japanese, Realism, Geometric, and authentic Sak Yant — plus our in-house salon for custom Nails and Eyelashes (eyelash extensions & lash treatments).',
      cta: 'Explore Styles',
      secondaryCta: 'Contact Us',
      imageAlt:
        'Master tattoo artist Aof working on a traditional Sak Yant tattoo at Aof Tattoo Studio Phuket',
      locationLine: 'Karon / Kata · Phuket, Thailand',
    },
    whyChooseUs: {
      heading: 'Why Choose Us?',
      cards: [
        {
          title: '✨ Custom Artworks',
          description:
            'Every tattoo is unique. We collaborate closely with you to turn your vision, references, and ideas into a lifelong masterpiece.',
        },
        {
          title: '🛡️ Strict Hygiene',
          description:
            'Your health is our priority. We use 100% sterile, single-use disposable needles and follow world-class hygiene regulations.',
        },
        {
          title: '🎋 Authentic Sak Yant',
          description:
            'Experience traditional Thai Sak Yant tattoos, handcrafted carefully using either traditional bamboo techniques or modern machines.',
        },
      ],
    },
    reviews: {
      heading: 'What Our Clients Say',
      ratingSummary: '4.9 ★ · Google Reviews',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Aof+Tattoo+Studio+98+Kata+Rd+Karon+Phuket',
      ctaLabel: 'Read All Reviews on Google',
      items: [
        {
          author: 'Shane M.',
          rating: 5,
          text: 'Incredible tattoo work and service at a very fair price. I am blown away with the detail and quality of the tiger. Thank you Aof Tattoo Studio. Highly recommended.',
          date: 'Google Review',
        },
        {
          author: 'Chaipop T.',
          rating: 5,
          text: 'Cool tattoo shop with the good price & best quality.',
          date: 'Google Review',
        },
        {
          author: 'Amitiel B.',
          rating: 5,
          text: 'Service is one of the greatest in the whole country. Designs are like I imagined, and small corrections are done without a problem.',
          date: 'Google Review',
        },
      ],
    },
    nailSalon: {
      title: '💅 Also Located Here: Nails & Eyelashes Salon',
      body: 'Visiting with a partner or looking for complete beauty care? Our studio also features a professional salon in the exact same location offering Nails and Eyelashes — from gel manicures and nail art to custom eyelash extensions and lash treatments — all in one visit!',
    },
    portfolio: {
      heading: 'Our Masterworks',
      intro:
        'Explore our expertise across a wide variety of styles. Click on contact to book your custom session.',
      allFilter: 'All',
      emptyState: 'No portfolio pieces are currently listed in this category.',
      viewFullLabel: 'View full size',
      viewBadgeLabel: 'View',
      closeLightboxLabel: 'Close gallery lightbox',
      prevImageLabel: 'Previous artwork',
      nextImageLabel: 'Next artwork',
      categories: [
        { slug: 'sak-yant', label: 'Sak Yant (Bamboo & Machine)' },
        { slug: 'realistic', label: 'Realistic Style Tattoos' },
        { slug: 'geometric', label: 'Geometric Style Tattoos' },
        { slug: 'polynesian', label: 'Polynesian Style Tattoos' },
        { slug: 'full-sleeve', label: 'Full Sleeve Tattoos' },
        { slug: 'half-sleeve', label: 'Half Sleeve Tattoos' },
        { slug: 'full-back', label: 'Full Back Tattoos' },
        { slug: 'coverup', label: 'Cover-up Tattoos' },
        { slug: 'minimal', label: 'Minimal Tattoos' },
        { slug: 'small-jobs', label: 'Small Job Tattoos' },
      ],
    },
    contact: {
      heading: 'Contact & Location',
      intro: 'Have questions, want to book a session, or find the studio?',
      formHeading: 'Book a Session',
      nameLabel: 'Name',
      namePlaceholder: 'John Doe',
      emailLabel: 'Email',
      emailPlaceholder: 'email@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your tattoo idea, size, and placement...',
      submitLabel: 'Send Message',
      sentTitle: 'Inquiry Prepared',
      sentMessage:
        'Your booking details have been prepared for your email app. You can also message us directly via email or WhatsApp below.',
      openMailClientLabel: 'Open Email App Again',
      resetFormLabel: 'Send Another Inquiry',
      validation: {
        nameRequired: 'Please enter your name.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please describe your tattoo idea, size, and placement.',
      },
      infoHeading: 'Studio Info',
      emailLabelInfo: 'Email',
      phoneLabelInfo: 'Phone / WhatsApp',
      addressLabelInfo: 'Address',
      nailHeading: 'Nail & Eyelash Salon Enquiries',
      nailBody:
        'Want to book a nail or eyelash appointment (eyelash extensions & lash treatments) at the same location? Feel free to ask about availability and services when contacting us!',
      mapHeading: 'Where I Work',
      mapTitle: 'Map showing Aof Tattoo Studio Phuket at 98 Kata Rd, Karon, Phuket',
      faqHeading: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'How much does a tattoo cost?',
          answer:
            'The price depends on the size, detail, and technique (bamboo or machine). Contact me with your design idea for a personal price estimate.',
        },
        {
          question: 'Do you help with the design/sketch?',
          answer:
            'Yes, absolutely! Every tattoo is custom-made. We will work together on the design and adjustments to make sure it is exactly what you want.',
        },
        {
          question: 'Does getting a tattoo hurt?',
          answer:
            'Pain is personal and depends on the body placement. Generally, traditional bamboo tattoos hurt less and heal significantly faster than machine tattoos.',
        },
        {
          question: 'How should I prepare for my session?',
          answer:
            "Get a good night's sleep, eat a proper meal before coming, and stay hydrated. Do not drink alcohol 24 hours before your appointment.",
        },
        {
          question: 'How do I take care of my new tattoo?',
          answer:
            'Keep the tattoo clean, avoid swimming, saunas, and direct sunlight for the first 2 weeks. Apply the aftercare cream provided or recommended by the studio.',
        },
        {
          question: 'Is it safe and hygienic?',
          answer:
            'Your safety is my highest priority. I use 100% sterile, single-use disposable needles and follow strict professional hygiene standards.',
        },
      ],
    },
    footer: {
      copyright: '© 2026 Aof Tattoo Studio Phuket. All rights reserved.',
      instagramLabel: 'Instagram',
    },
  },
};