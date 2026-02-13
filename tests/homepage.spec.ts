import { test, expect } from '../fixtures/base.fixture';
import { EXPECTED } from '../utils/constants';

test.describe('Homepage - Smoke and critical path', () => {
  test('1. Homepage loads with status 200 and correct title', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(EXPECTED.PAGE_TITLE);
  });

  test('2. Hero section is visible with main heading', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.heroHeading).toContainText(EXPECTED.HERO_HEADING);
  });

  test('3. All four service cards are visible', async ({ page, homePage }) => {
    await homePage.goto();
    for (const serviceName of EXPECTED.SERVICE_NAMES) {
      await expect(
        page.getByRole('heading', { name: new RegExp(serviceName, 'i') })
      ).toBeVisible();
    }
  });

  test('4. Get Started CTA is visible and links to /contact', async ({ homePage }) => {
    await homePage.goto();
    const getStarted = homePage.getStartedLink;
    await expect(getStarted).toBeVisible();
    await expect(getStarted).toHaveAttribute('href', expect.stringContaining('/contact'));
  });
});
