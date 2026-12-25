import { test, expect } from '@playwright/test';

/**
 * E2E Tests - Comparison Mode
 *
 * Purpose: Test critical comparison mode workflows that require full page context:
 * - Timeline page loading with comparison UI
 * - Site selection enabling dual maps
 * - Maps displaying different time periods
 * - Site name display in comparison view
 *
 * Note: Detailed interactions (scrubber drag, date labels, colors, sync toggle) are covered by:
 * - WaybackSlider.test.tsx (67 unit tests)
 * - ComparisonMapView.test.tsx (58 unit tests)
 */

test.describe('Comparison Mode - Critical Workflows', () => {
  test('Timeline page loads with comparison view', async ({ page }) => {
    await page.goto('/');

    // Page should load successfully
    await expect(page).toHaveTitle(/then & now/i);

    // Map should be visible (Timeline page always shows map)
    const map = page.locator('.leaflet-container').first();
    await expect(map).toBeVisible({ timeout: 5000 });
  });

  test('maps start at the earliest and latest imagery and stay there from site to site', async ({ page }) => {
    await page.goto('/');
    const sidebar = page.getByRole('complementary');
    const before = page.getByTestId('date-label-before');
    const after = page.getByTestId('date-label-after');
    await expect(before).toHaveValue(/^2014-02/, { timeout: 30000 });
    const latest = await after.inputValue();
    expect(Number(latest.slice(0, 4))).toBeGreaterThanOrEqual(2025);

    for (const name of [/Iqrit/, /Great Omari Mosque/]) {
      const row = sidebar.getByRole('row', { name });
      await row.click();
      await expect(row).toHaveClass(/ring-2/);
      await expect(before).toHaveValue(/^2014-02/);
      await expect(after).toHaveValue(latest);
    }
  });

  test('dragging a scrubber changes that map on release', async ({ page }) => {
    await page.goto('/');
    const before = page.getByTestId('date-label-before');
    const after = page.getByTestId('date-label-after');
    await expect(before).toHaveValue(/^2014-02/, { timeout: 30000 });
    const latest = await after.inputValue();
    const line = (await page.getByRole('slider', { name: /imagery/i }).boundingBox())!;
    const y = line.y + line.height / 2;

    await page.mouse.move(line.x + 1, y);
    await page.mouse.down();
    // Wandering off the thin line keeps hold of the scrubber.
    await page.mouse.move(line.x + line.width * 0.75, y - 100, { steps: 5 });
    await expect(page.getByTestId('wayback-drag-date')).toBeVisible();
    await expect(before).toHaveValue(/^2014-02/);
    await page.mouse.up();

    await expect(before).toHaveValue(/^2023/);
    await expect(after).toHaveValue(latest);
  });

  test('with map sync on, only a site with an event moves the imagery dates', async ({ page }) => {
    await page.goto('/');
    const sidebar = page.getByRole('complementary');
    const before = page.getByTestId('date-label-before');
    const after = page.getByTestId('date-label-after');
    await expect(after).toBeVisible({ timeout: 30000 });
    await sidebar.getByRole('tab', { name: /^settings$/i }).click();
    await sidebar.getByRole('radio', { name: 'Sync Map Version', exact: true }).check();
    await sidebar.getByRole('tab', { name: /^sites$/i }).click();
    const dates = [await before.inputValue(), await after.inputValue()];

    const cemetery = sidebar.getByRole('row', { name: /Deir el-Balah Bronze Age Cemetery/ });
    await cemetery.click();
    await expect(cemetery).toHaveClass(/ring-2/);
    expect([await before.inputValue(), await after.inputValue()]).toEqual(dates);

    // 1948, before the archive starts: the first release after it, not the newest
    await sidebar.getByRole('row', { name: /Iqrit/ }).click();
    await expect(after).toHaveValue(dates[0]);

    // Destroyed 2023-12-07
    await sidebar.getByRole('row', { name: /Great Omari Mosque/ }).click();
    await expect(after).not.toHaveValue(dates[1]);
    expect(await after.inputValue() > '2023-12-07').toBe(true);
    expect(await before.inputValue() < '2023-12-07').toBe(true);
  });

  /*
   * FIXME — rebuild as real journeys in the workflow phase (docs/REDESIGN_TEST_PLAN.md →
   * "Select site → comparison view"). The original versions of the three tests below guarded
   * on `.timeline-dot` / `[data-testid="timeline-dot"]`, selectors that do not exist: timeline
   * dots are D3-rendered inside an aria-hidden SVG, so `count()` was always 0 and every
   * assertion was silently skipped. Real site selection happens via the Previous/Next event
   * buttons (aria-label "Go to next/previous event"); rebuild these to select a
   * site that way, then assert dual maps render, differing imagery periods, and the site name.
   */
  test.fixme('selecting a site enables dual-map comparison', async () => {});
  test.fixme('before/after maps show different imagery periods', async () => {});
  test.fixme('selected site name is shown in the comparison view', async () => {});
});
