import { test, expect } from '../fixtures/base.fixture';
import { EXPECTED } from '../utils/constants';
import { getAbsoluteUrl, isSameOrigin } from '../utils/helpers';

test.describe('Content and UX', () => {
  test('10. Why Choose Eminexa section shows expected bullet points', async ({ page, homePage }) => {
    await homePage.goto();

    await expect(homePage.whyChooseEminexaSection).toBeVisible();

    for (const expectedText of EXPECTED.WHY_CHOOSE_ITEMS) {
      await expect(
        page.getByText(new RegExp(expectedText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'))
      ).toBeVisible();
    }
  });

  test('11. Key images on homepage have valid src', async ({ page, homePage }) => {
    await homePage.goto();

    const images = page.locator('img[src]');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const src = await images.nth(i).getAttribute('src');
      expect(src).toBeTruthy();
      expect(src).not.toContain('undefined');
      expect(src).not.toContain('null');
    }
  });

  test('12. Key links on homepage are not broken', async ({ page, homePage }) => {
    await homePage.goto();

    const keyLinks = [
      homePage.getStartedLink,
      homePage.exploreAllServicesLink,
      homePage.learnMoreAboutUsLink,
    ];

    let atLeastOneVerified = false;
    for (const link of keyLinks) {
      if (await link.isVisible()) {
        const href = await link.getAttribute('href');
        expect(href).toBeTruthy();
        if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
          const url = getAbsoluteUrl(page, href);
          if (isSameOrigin(page, url)) {
            const response = await page.request.get(url, { timeout: 15000, maxRedirects: 5 }).catch(() => null);
            if (response) {
              expect(response.status(), `Link ${href} should not be broken`).toBeLessThan(400);
              atLeastOneVerified = true;
            }
          }
        }
      }
    }
    expect(atLeastOneVerified, 'At least one key link should be verified').toBe(true);
  });
});
