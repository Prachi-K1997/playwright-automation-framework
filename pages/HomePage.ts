import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { PAGES } from '../utils/constants';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto(PAGES.HOME);
  }

  get heroHeading(): Locator {
    return this.page.getByRole('heading', {
      name: 'Empowering Businesses with Digital Solutions',
      level: 1,
    });
  }

  get getStartedLink(): Locator {
    return this.page.getByRole('link', { name: 'Get Started' }).first();
  }

  get getStartedInHero(): Locator {
    return this.page.getByRole('main').getByRole('link', { name: 'Get Started' });
  }

  get exploreAllServicesLink(): Locator {
    return this.page.getByRole('link', { name: 'Explore All Services' });
  }

  get learnMoreAboutUsLink(): Locator {
    return this.page.getByRole('link', { name: 'Learn More About Us' });
  }

  get getInTouchLink(): Locator {
    return this.page.getByRole('link', { name: 'Get in Touch' });
  }

  get whyChooseEminexaSection(): Locator {
    return this.page.getByRole('heading', { name: 'Why Choose Eminexa?' });
  }

  getServiceCardByName(name: string): Locator {
    return this.page.getByRole('heading', { name }).locator('..');
  }

  async getServiceCardsCount(): Promise<number> {
    const cards = this.page.locator('text=Web Development, Custom Software, API Development, Hosting').first();
    const serviceHeadings = await this.page.getByRole('heading', { name: /Web Development|Custom Software|API Development|Hosting & Maintenance/ }).all();
    return serviceHeadings.length;
  }

  async getAllServiceCardHeadings(): Promise<string[]> {
    const headings = this.page.getByRole('heading', {
      name: /Web Development|Custom Software|API Development|Hosting & Maintenance/,
    });
    const count = await headings.count();
    const texts: string[] = [];
    for (let i = 0; i < count; i++) {
      texts.push((await headings.nth(i).textContent())?.trim() || '');
    }
    return texts;
  }

  getWhyChooseListItems(): Locator {
    return this.page.locator('text=Transparent communication').locator('..').locator('..').locator('li');
  }

  async getWhyChooseBulletTexts(): Promise<string[]> {
    const section = this.page.locator('text=Why Choose Eminexa?').locator('..');
    const items = section.locator('li');
    const count = await items.count();
    const texts: string[] = [];
    for (let i = 0; i < count; i++) {
      texts.push((await items.nth(i).textContent())?.trim() || '');
    }
    return texts;
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedInHero.click();
  }

  async clickExploreAllServices(): Promise<void> {
    await this.exploreAllServicesLink.click();
  }

  async clickLearnMoreAboutUs(): Promise<void> {
    await this.learnMoreAboutUsLink.click();
  }

  getNavLink(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  getAllLinks(): Locator {
    return this.page.locator('a[href]');
  }
}
