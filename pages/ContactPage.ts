import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { PAGES } from '../utils/constants';

export class ContactPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto(PAGES.CONTACT);
  }

  get pageHeading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  get contactForm(): Locator {
    return this.page.locator('form');
  }

  getNameInput(): Locator {
    return this.page.getByLabel(/name/i).first();
  }

  getEmailInput(): Locator {
    return this.page.getByLabel(/email/i).first();
  }

  getMessageInput(): Locator {
    return this.page.getByLabel(/message|comment/i).first();
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: /submit|send|get in touch/i });
  }

  get successMessage(): Locator {
    return this.page.getByText(/thank you|success|sent|received/i);
  }

  get validationMessage(): Locator {
    return this.page.locator('[role="alert"], .error, .invalid-feedback, [aria-invalid="true"]');
  }

  async fillForm(data: { name?: string; email?: string; message?: string }): Promise<void> {
    const nameInput = this.getNameInput();
    const emailInput = this.getEmailInput();
    const messageInput = this.getMessageInput();

    if (await nameInput.isVisible()) {
      if (data.name !== undefined) await nameInput.fill(data.name);
    }
    if (await emailInput.isVisible()) {
      if (data.email !== undefined) await emailInput.fill(data.email);
    }
    if (await messageInput.isVisible()) {
      if (data.message !== undefined) await messageInput.fill(data.message);
    }
  }

  async submitForm(): Promise<void> {
    const btn = this.submitButton;
    if (await btn.isVisible()) {
      await btn.click();
    }
  }

  async isFormPresent(): Promise<boolean> {
    const form = this.contactForm;
    const hasForm = (await form.count()) > 0 && (await form.first().isVisible());
    if (hasForm) return true;
    // Fallback: page has contact form fields (e.g. div-based layout)
    const submitBtn = this.submitButton;
    return (await submitBtn.count()) > 0 && (await submitBtn.first().isVisible());
  }
}
