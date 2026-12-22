import { test, expect } from '@playwright/test';

/**
 * E2E Tests - Locations
 *
 * Each location is its own URL (/gaza, /cuba) with its own name, sites and flag colors.
 */

test.describe('Locations', () => {
  test('/cuba shows Cuba: its name, its site and its colors', async ({ page }) => {
    await page.goto('/cuba');

    await expect(page).toHaveTitle('Then & Now: Cuba');
    await expect(page.getByRole('heading', { name: 'Cuba Then & Now' })).toBeVisible();
    await expect(page.getByText('Hotel Saratoga').first()).toBeVisible({ timeout: 30000 });

    const brand = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-brand').trim()
    );
    expect(brand).toBe('#002a8f');
  });
});
