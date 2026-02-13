/**
 * Reusable base test setup: extends Playwright test with page object fixtures.
 * Tests inject homePage, contactPage, servicesPage, aboutPage instead of instantiating manually.
 */

import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactPage } from '../pages/ContactPage';
import { ServicesPage } from '../pages/ServicesPage';
import { AboutPage } from '../pages/AboutPage';

export type PageObjectFixtures = {
  homePage: HomePage;
  contactPage: ContactPage;
  servicesPage: ServicesPage;
  aboutPage: AboutPage;
};

export const test = base.extend<PageObjectFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  contactPage: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
  servicesPage: async ({ page }, use) => {
    await use(new ServicesPage(page));
  },
  aboutPage: async ({ page }, use) => {
    await use(new AboutPage(page));
  },
});

export { expect } from '@playwright/test';
