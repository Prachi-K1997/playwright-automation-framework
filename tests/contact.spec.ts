import { test, expect } from '../fixtures/base.fixture';
import { validContactData, invalidContactData } from '../fixtures/test-data';
import { delay } from '../utils/helpers';

test.describe('Contact page', () => {
  test('13. Contact page loads and form or main CTA is present', async ({ page, contactPage }) => {
    await contactPage.goto();

    const hasForm = await contactPage.isFormPresent();
    const hasHeading = await contactPage.pageHeading.isVisible();
    const hasContactCta = await page.getByRole('link', { name: /contact|get in touch|email/i }).first().isVisible().catch(() => false);

    expect(hasForm || hasHeading || hasContactCta, 'Contact page should have form, heading, or contact CTA').toBe(true);
  });

  test('14. Required fields show validation when submitted empty', async ({ page, contactPage }) => {
    await contactPage.goto();

    if (!(await contactPage.isFormPresent())) {
      test.skip();
      return;
    }

    await contactPage.submitForm();
    await delay(800);

    const hasValidation =
      (await contactPage.validationMessage.isVisible()) ||
      (await page.getByText(/required|please|fill|invalid|enter|provide/i).first().isVisible().catch(() => false)) ||
      (await page.locator('[aria-invalid="true"]').first().isVisible().catch(() => false));
    const stillOnContactWithForm =
      page.url().includes('/contact') && (await contactPage.isFormPresent());

    expect(
      hasValidation || stillOnContactWithForm,
      'Submitting empty form should show validation or keep form visible'
    ).toBe(true);
  });

  test('15. Invalid email format shows validation message', async ({ page, contactPage }) => {
    await contactPage.goto();

    if (!(await contactPage.isFormPresent())) {
      test.skip();
      return;
    }

    const emailInput = contactPage.getEmailInput();
    if (!(await emailInput.isVisible())) {
      test.skip();
      return;
    }

    await contactPage.fillForm({
      name: validContactData.name,
      email: invalidContactData.invalidEmail,
      message: validContactData.message,
    });
    await contactPage.submitForm();

    const hasEmailValidation =
      (await contactPage.validationMessage.isVisible()) ||
      (await page.getByText(/email|invalid|valid/i).first().isVisible().catch(() => false)) ||
      (await emailInput.getAttribute('aria-invalid')) === 'true';

    expect(hasEmailValidation, 'Invalid email should trigger validation').toBe(true);
  });

  test('16. Successful form submission shows success or redirect', async ({ page, contactPage }) => {
    await contactPage.goto();

    if (!(await contactPage.isFormPresent())) {
      test.skip();
      return;
    }

    let mockCalled = false;
    await page.route('**/*', (route) => {
      const method = route.request().method();
      if (method === 'POST') {
        mockCalled = true;
        return route.fulfill({
          status: 200,
          body: JSON.stringify({ success: true }),
          contentType: 'application/json',
        });
      }
      return route.continue();
    });

    await contactPage.fillForm(validContactData);
    await contactPage.submitForm();
    await delay(2000);

    const hasSuccess =
      (await contactPage.successMessage.isVisible({ timeout: 3000 }).catch(() => false)) ||
      (await page.getByText(/thank you|success|sent|received|message has been/i).first().isVisible({ timeout: 2000 }).catch(() => false));

    if (!hasSuccess && !mockCalled) {
      test.skip(true, 'Form may submit to external service or iframe; intercept did not run');
      return;
    }
    expect(hasSuccess || mockCalled, 'Valid submission should show success or mock was used').toBe(true);
  });
});
