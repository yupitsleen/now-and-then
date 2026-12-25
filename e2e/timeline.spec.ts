import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Timeline Page
 *
 * Integration checks that the Timeline page ('/') renders its Wayback comparison UI and that
 * the sites table expands with proper focus management. Detailed scrubber/slider behavior
 * is covered by unit tests (WaybackSlider.test.tsx, TimelineScrubber.test.tsx).
 */

test.describe('Timeline Page - Integration', () => {
  test('timeline page loads with the wayback comparison UI', async ({ page }) => {
    test.slow(); // Wayback archive fetch + lazy map chunks are slow under parallel load.

    await page.goto('/');

    // The comparison maps are the default view.
    await expect(page.locator('.leaflet-container').first()).toBeVisible({ timeout: 30000 });

    // The imagery line is always there, thin, right under the maps.
    const line = page.getByTestId('wayback-slider');
    await expect(line).toBeVisible();

    // The always-visible step buttons don't cover the map's own checkboxes.
    const step = (await page.getByTestId('wayback-before-prev').boundingBox())!;
    const markers = (await page.getByText('Show Map Markers').first().boundingBox())!;
    expect(step.x).toBeGreaterThan(markers.x + markers.width);

    // The events timeline starts minimized.
    const toggle = page.getByRole('button', { name: 'Timeline', exact: true });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect((await line.boundingBox())!.height).toBeLessThanOrEqual((await toggle.boundingBox())!.height);
    await toggle.click();
    await expect(page.getByRole('region', { name: 'Timeline Scrubber' })).toBeVisible();

    // Open, the button sits inside the timeline box instead of taking a row of its own.
    const box = (await page.locator('#timeline-section').boundingBox())!;
    const button = (await toggle.boundingBox())!;
    expect(button.y).toBeGreaterThanOrEqual(box.y);
    expect(button.y + button.height).toBeLessThanOrEqual(box.y + box.height);

    // Minimizing hands its height to the maps (the last one: the mini map comes first).
    const map = page.locator('.leaflet-container').last();
    const openHeight = (await map.boundingBox())!.height;
    await toggle.click();
    await expect(page.locator('#timeline-section')).toHaveCount(0);
    await expect(line).toBeVisible();
    await expect.poll(async () => (await map.boundingBox())!.height).toBeGreaterThan(openHeight + 50);
  });

  test('expanding the sites table takes focus and makes the dimmed content unreachable', async ({ page }) => {
    test.slow();

    await page.goto('/');

    const map = page.locator('.leaflet-container').first();
    await expect(map).toBeVisible({ timeout: 30000 });
    // The map's own overlay controls stand in for "everything the backdrop dims".
    const zoomIn = page.getByRole('checkbox', { name: /zoom to site/i }).first();
    await expect(zoomIn).toBeVisible();

    // The expand button lives in the sidebar's Sites tab, which starts collapsed.
    // Scope to the sidebar: the timeline has its own Sites tab.
    const showFilters = page.getByRole('button', { name: /show filters/i });
    if (await showFilters.isVisible()) await showFilters.click();
    const sidebar = page.getByRole('complementary', { name: /filters/i });
    await sidebar.getByRole('tab', { name: /^sites$/i }).click();
    await sidebar.getByRole('button', { name: /expand/i }).first().click();

    const expanded = page.getByRole('region', { name: /expand/i });
    await expect(expanded).toBeFocused();

    // inert takes the dimmed content out of the tab order — it can't hold focus.
    await zoomIn.focus().catch(() => {});
    await expect(zoomIn).not.toBeFocused();

    // Non-modal: the filter sidebar beside it stays reachable.
    await expect(page.getByRole('tab', { name: /^filters$/i })).toBeVisible();

    // Leaving the expanded view hands the map controls back.
    await page.keyboard.press('Escape');
    await zoomIn.focus();
    await expect(zoomIn).toBeFocused();
  });
});
