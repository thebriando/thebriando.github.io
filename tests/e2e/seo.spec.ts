import { expect, test } from '@playwright/test';
import { routes } from './fixtures/routes';

for (const route of routes) {
  test(`${route} has canonical, OG image, and Person JSON-LD`, async ({
    page,
    request,
    baseURL,
  }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(/Brian Do/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe(new URL(route, 'https://thebriando.github.io').href);

    const ogImage = (await page.locator('meta[property="og:image"]').getAttribute('content')) ?? '';
    expect(ogImage).toMatch(/\/og\/.+\.png$/);
    const localImage = ogImage.replace(
      'https://thebriando.github.io',
      (baseURL ?? '').replace(/\/$/, ''),
    );
    const response = await request.get(localImage);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(jsonLd ?? '{}')).toMatchObject({ '@type': 'Person', name: 'Brian Do' });
  });
}

test('robots.txt, sitemap, and llms.txt are served', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap: https://thebriando.github.io/sitemap-index.xml');

  const sitemap = await request.get('/sitemap-0.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain('https://thebriando.github.io/work/parcel-jira-bitbucket/');
  expect(xml).not.toContain('/og/');

  expect((await request.get('/llms.txt')).status()).toBe(200);
});
