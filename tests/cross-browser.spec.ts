import { test, expect } from '../fixtures/base.fixture';
import { EXPECTED } from '../utils/constants';
import { VIEWPORT } from '../utils/constants';

test.describe('Cross-browser and viewport', () => {
  test('17. Critical smoke tests pass on Chromium, Firefox, WebKit', async ({ page, homePage }) => {
    await homePage.goto();

    await expect(page).toHaveTitle(EXPECTED.PAGE_TITLE);
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.getStartedLink).toBeVisible();
  });

  test('18. Hero and main CTAs visible and clickable on mobile viewport', async ({ page, homePage }) => {
    await page.setViewportSize(VIEWPORT.MOBILE);

    await homePage.goto();

    await expect(homePage.heroHeading).toBeVisible();
    const getStartedInHero = page.getByRole('main').getByRole('link', { name: 'Get Started' });
    await expect(getStartedInHero).toBeVisible();
    await expect(getStartedInHero).toBeEnabled();

    await getStartedInHero.scrollIntoViewIfNeeded();
    await getStartedInHero.click();
    await expect(page).toHaveURL(/\/contact/);
  });
});
