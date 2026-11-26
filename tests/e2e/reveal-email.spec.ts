import { expect, test } from '@playwright/test';
import { EMAIL } from './fixtures/routes';

test('email stays out of the HTML until revealed', async ({ page }) => {
  const response = await page.goto('/');
  const html = (await response?.text()) ?? '';
  expect(html).not.toContain(EMAIL);
  expect(html).not.toContain('href="mailto:');

  await page.getByRole('button', { name: 'Reveal email address' }).click();

  const link = page.getByRole('link', { name: EMAIL });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', `mailto:${EMAIL}`);
  await expect(link).toBeFocused();
  await expect(page.getByRole('button', { name: 'Reveal email address' })).toBeHidden();
});

test('copy button writes the revealed email to the clipboard and announces it', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');

  await page.getByRole('button', { name: 'Reveal email address' }).click();
  await page.getByRole('button', { name: `Copy ${EMAIL} to clipboard` }).click();

  await expect(page.locator('[data-copy-status]')).toHaveText('Copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(EMAIL);
});
