import { expect, test } from '@playwright/test';
import { routes } from './fixtures/routes';

test('opening content is immediately visible at either motion preference', async ({ page }) => {
  for (const reducedMotion of ['reduce', 'no-preference'] as const) {
    await page.emulateMedia({ reducedMotion });
    for (const route of ['/', '/work/', '/work/parcel-jira-bitbucket/']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('h1')).toHaveCSS('opacity', '1', { timeout: 200 });
      expect(await page.evaluate(() => document.getAnimations().length), route).toBe(0);
    }
  }
});

test('page has no horizontal overflow', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, route).toBeLessThanOrEqual(0);
  }
});
