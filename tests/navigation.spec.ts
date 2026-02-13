import { test, expect } from '../fixtures/base.fixture';
import { PAGES } from '../utils/constants';

test.describe('Navigation', () => {
  test('5. Header/footer navigation links resolve correctly', async ({ page, homePage }) => {
    await homePage.goto();

    const navLinks = [
      { name: 'Home', path: PAGES.HOME },
      { name: 'Services', path: PAGES.SERVICES },
      { name: 'About', path: PAGES.ABOUT },
      { name: 'Contact', path: PAGES.CONTACT },
    ];

    for (const { name, path } of navLinks) {
      const link = page.getByRole('link', { name: new RegExp(name, 'i') }).first();
      if ((await link.count()) > 0 && (await link.isVisible())) {
        await expect(link).toHaveAttribute('href', expect.stringContaining(path === '/' ? '' : path));
      }
    }
  });

  test('6. Explore All Services navigates to /services and page loads', async ({ page, homePage, servicesPage }) => {
    await homePage.goto();
    await homePage.clickExploreAllServices();
    await expect(page).toHaveURL(/\/services/);
    await expect(servicesPage.pageHeading).toBeVisible({ timeout: 10000 });
  });

  test('7. Learn More About Us navigates to /about and page loads', async ({ page, homePage, aboutPage }) => {
    await homePage.goto();
    await homePage.clickLearnMoreAboutUs();
    await expect(page).toHaveURL(/\/about/);
    await expect(aboutPage.pageHeading).toBeVisible({ timeout: 10000 });
  });

  test('8. Get Started / Get in Touch navigate to /contact', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.clickGetStarted();
    await expect(page).toHaveURL(/\/contact/);

    await homePage.goto();
    const getInTouch = homePage.getInTouchLink;
    if (await getInTouch.isVisible()) {
      await getInTouch.click();
      await expect(page).toHaveURL(/\/contact/);
    }
  });

  test('9. Browser back/forward preserves expected URL', async ({ page, homePage }) => {
    await homePage.goto();
    const homeUrl = page.url();

    await homePage.clickExploreAllServices();
    await expect(page).toHaveURL(/\/services/);

    await page.goBack();
    await expect(page).toHaveURL(homeUrl);

    await page.goForward();
    await expect(page).toHaveURL(/\/services/);
  });
});
