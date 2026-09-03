import { expect, test } from '@playwright/test';

test('reduced motion disables every animation and leaves content visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const opacities = await page
    .locator('.reveal, .hero-line')
    .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).opacity));
  expect(opacities.length).toBeGreaterThan(0);
  expect(opacities.every((value) => value === '1')).toBe(true);

  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('page has no horizontal overflow', async ({ page }) => {
  for (const route of ['/', '/work/parcel-jira-bitbucket/']) {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, route).toBeLessThanOrEqual(0);
  }
});
