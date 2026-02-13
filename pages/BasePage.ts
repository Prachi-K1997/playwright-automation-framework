import { Page } from '@playwright/test';
import { BASE_URL, PAGES } from '../utils/constants';

export class BasePage {
  constructor(
    protected page: Page,
    protected baseURL: string = BASE_URL
  ) {}

  async goto(path: string = PAGES.HOME): Promise<void> {
    const url = path.startsWith('http') ? path : `${this.baseURL}${path}`;
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
      // networkidle can be flaky; domcontentloaded is often enough
    });
  }

  getPage(): Page {
    return this.page;
  }
}
