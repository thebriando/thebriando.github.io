import { expect, test } from '@playwright/test';
import { EMAIL } from './fixtures/routes';

test('copy button writes the email to the clipboard and announces it', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');

  const button = page.locator('[data-copy-button]').first();
  await button.click();

  await expect(page.locator('[data-copy-status]').first()).toHaveText('Copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(EMAIL);
});
