// Renders /print/work/ from the built site to out/Brian-Do-Selected-Work.pdf.
// Usage: pnpm pdf   (runs `astro build` first)
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { preview } from 'astro';

const OUT = path.resolve('out/Brian-Do-Selected-Work.pdf');
const PORT = 4398;

await mkdir(path.dirname(OUT), { recursive: true });
const server = await preview({ logLevel: 'error', server: { port: PORT, host: '127.0.0.1' } });
try {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: 'print', colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto(`http://127.0.0.1:${PORT}/print/work/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: OUT,
      format: 'Letter',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
  } finally {
    await browser.close();
  }
} finally {
  await server.stop();
}
console.log(`Wrote ${OUT}`);
