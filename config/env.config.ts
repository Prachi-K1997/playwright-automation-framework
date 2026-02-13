/**
 * Environment configuration.
 * Load .env via dotenv when running locally; CI provides env vars directly.
 */

const DEFAULT_BASE_URL = 'https://www.eminexa.com.au';

export const env = {
  /** Application under test base URL */
  get baseUrl(): string {
    return process.env.BASE_URL ?? DEFAULT_BASE_URL;
  },

  /** True when running in CI (e.g. GitHub Actions) */
  get isCi(): boolean {
    return process.env.CI === 'true' || process.env.CI === '1';
  },

  /** Number of retries in CI; 0 locally */
  get retries(): number {
    return this.isCi ? 1 : 0;
  },

  /** Workers in CI (2); undefined locally for default */
  get workers(): number | undefined {
    return this.isCi ? 2 : undefined;
  },

  /** Forbid test.only in CI */
  get forbidOnly(): boolean {
    return !!process.env.CI;
  },
} as const;
