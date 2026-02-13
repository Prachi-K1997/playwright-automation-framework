import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { PAGES } from '../utils/constants';

export class ServicesPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto(PAGES.SERVICES);
  }

  get pageHeading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  get mainContent(): Locator {
    return this.page.locator('main').or(this.page.locator('article')).or(this.page.locator('[role="main"]')).first();
  }
}
