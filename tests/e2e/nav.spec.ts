import { expect, test } from '@playwright/test';
import { routes } from './fixtures/routes';

test('skip link is the first tab stop and lands on main', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('primary nav marks the current page', async ({ page }) => {
  await page.goto('/work/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
  await expect(nav.getByRole('link', { name: 'Now' })).not.toHaveAttribute('aria-current', 'page');
});

test('every page has exactly one h1', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('h1')).toHaveCount(1);
  }
});

test('internal links use trailing slashes', async ({ page }) => {
  for (const route of routes.filter((route) => route !== '/print/work/')) {
    await page.goto(route);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
    const pages = hrefs.filter((href) => !href.includes('#') && !/\.[a-z0-9]+$/i.test(href));
    expect(pages.length).toBeGreaterThan(0);
    for (const href of pages) expect(href, `${route} links to ${href}`).toMatch(/\/$/);
  }
});

test('work links resolve and the 404 page is served', async ({ page, request }) => {
  await page.goto('/work/');
  const first = page.locator('article h3 a').first();
  const href = await first.getAttribute('href');
  await first.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.locator('h1')).toBeVisible();

  const missing = await request.get('/definitely-not-here/');
  expect(missing.status()).toBe(404);
});
