import { expect, type Page, test } from '@playwright/test';

const toggle = '[data-theme-toggle]';

/**
 * Perceived lightness of the document background, 0 (black) to 1 (white).
 * Chrome reports oklch() backgrounds as oklch(), so handle both that and rgb().
 */
async function backgroundLightness(page: Page): Promise<number> {
  return page.evaluate(() => {
    const color = getComputedStyle(document.documentElement).backgroundColor;
    const numbers = (color.match(/[\d.]+%?/g) ?? []).map((n) =>
      n.endsWith('%') ? Number(n.slice(0, -1)) / 100 : Number(n),
    );
    if (color.startsWith('oklch')) return numbers[0] ?? 0;
    const [r = 0, g = 0, b = 0] = numbers;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  });
}

test('follows the system preference when nothing is stored', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', /./);
  expect(await backgroundLightness(page)).toBeLessThan(0.3);

  await page.emulateMedia({ colorScheme: 'light' });
  expect(await backgroundLightness(page)).toBeGreaterThan(0.8);
});

test('toggle overrides the system and persists across reloads', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.locator(toggle).first().click();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
  expect(await backgroundLightness(page)).toBeGreaterThan(0.8);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await backgroundLightness(page)).toBeGreaterThan(0.8);

  await expect(page.locator(toggle).first()).toHaveAttribute('aria-label', 'Switch to dark theme');
});
