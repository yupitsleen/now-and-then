import { test, expect } from '@playwright/test';

/**
 * E2E Tests - Locations
 *
 * Each site group is its own URL (/gaza, /west-bank, /lebanon, /cuba, /ukraine) with its own name, sites and flag colors.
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

  test('/west-bank shows the West Bank and its site', async ({ page }) => {
    await page.goto('/west-bank');

    await expect(page.getByRole('heading', { name: 'West Bank Then & Now' })).toBeVisible();
    await expect(page.getByText('Al-Khadra Mosque').first()).toBeVisible({ timeout: 30000 });
  });

  test('/lebanon shows Lebanon and its site', async ({ page }) => {
    await page.goto('/lebanon');

    await expect(page.getByRole('heading', { name: 'Lebanon Then & Now' })).toBeVisible();
    await expect(page.getByText('St. George Melkite Catholic Church').first()).toBeVisible({ timeout: 30000 });
  });

  test('/ukraine shows Ukraine and its site', async ({ page }) => {
    await page.goto('/ukraine');

    await expect(page.getByRole('heading', { name: 'Ukraine Then & Now' })).toBeVisible();
    await expect(page.getByText('Savur-Mohyla Memorial').first()).toBeVisible({ timeout: 30000 });
  });

  test('every Gaza site is listed on first load', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Filters' }).click({ timeout: 30000 });
    const count = page.getByText(/Showing \d+ of \d+ sites/).first();
    await expect(count).toBeVisible({ timeout: 30000 });
    const [shown, total] = (await count.innerText()).match(/\d+/g) ?? [];
    expect(shown).toBe(total);
  });

  test('the header picker switches location, and the logo stays on it', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Change location: Gaza' }).click();
    const cuba = page.getByRole('menuitem', { name: 'Cuba' });
    await expect(cuba.locator('[data-flag=cuba]')).toBeVisible();
    await cuba.click();

    await expect(page).toHaveURL(/\/cuba\/$/);
    await expect(page.getByText('Hotel Saratoga').first()).toBeVisible({ timeout: 30000 });

    await page.getByRole('button', { name: /go to home page/i }).click();
    await expect(page).toHaveURL(/\/cuba\/?$/);

    await page.getByRole('button', { name: 'Change location: Cuba' }).click();
    await page.getByRole('menuitem', { name: 'Gaza' }).click();
    await expect(page).toHaveURL(/\/gaza\/$/);
    await expect(page.getByRole('heading', { name: 'Gaza Then & Now' })).toBeVisible();
  });
});
