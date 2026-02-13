/**
 * Reusable test helpers.
 */

import { Page } from '@playwright/test';

/**
 * Resolve a relative or absolute href against the current page URL.
 */
export function getAbsoluteUrl(page: Page, href: string): string {
  if (href.startsWith('http')) return href;
  return new URL(href, page.url()).toString();
}

/**
 * Check if a URL is same-origin with the current page.
 */
export function isSameOrigin(page: Page, url: string): boolean {
  return url.startsWith(new URL(page.url()).origin);
}

/**
 * Wait a short time for UI to settle (e.g. after form submit).
 * Prefer expect().toBeVisible({ timeout }) over fixed delays when possible.
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
