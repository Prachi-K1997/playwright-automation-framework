export const BASE_URL = process.env.BASE_URL || 'https://www.eminexa.com.au';

export const PAGES = {
  HOME: '/',
  CONTACT: '/contact',
  SERVICES: '/services',
  ABOUT: '/about',
} as const;

export const TIMEOUTS = {
  DEFAULT: 15000,
  NAVIGATION: 15000,
  ASSERTION: 10000,
} as const;

export const VIEWPORT = {
  MOBILE: { width: 375, height: 667 },
  DESKTOP: { width: 1280, height: 720 },
} as const;

export const EXPECTED = {
  PAGE_TITLE: 'Eminexa - Web Development & Software Solutions',
  HERO_HEADING: 'Empowering Businesses with Digital Solutions',
  SERVICE_NAMES: [
    'Web Development',
    'Custom Software',
    'API Development',
    'Hosting & Maintenance',
  ],
  WHY_CHOOSE_ITEMS: [
    'Transparent communication and project management',
    'Modern, scalable, and maintainable technology stack',
    'Custom solutions tailored to your business needs',
    'Experienced team of developers and designers',
  ],
} as const;
