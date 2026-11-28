// Renders /print/work/ from the built site to out/Brian-Do-Selected-Work.pdf with Bun.WebView.
// Usage: bun run pdf   (runs `astro build` first)
// Needs a Chrome/Chromium; Bun finds an installed one or Playwright's. Set CHROME_PATH to override.
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { preview } from 'astro';

const OUT = path.resolve('out/Brian-Do-Selected-Work.pdf');
const PORT = 4398;

await mkdir(path.dirname(OUT), { recursive: true });
const server = await preview({ logLevel: 'error', server: { port: PORT, host: '127.0.0.1' } });
try {
  await render();
} finally {
  await server.stop();
}
console.log(`Wrote ${OUT}`);

async function render() {
  // The PDF printer only exists in Chrome (WebKit has no CDP), and `url: false` stops Bun from
  // attaching to a Chrome you already have open.
  await using view = new Bun.WebView({
    backend: {
      type: 'chrome',
      url: false,
      ...(process.env.CHROME_PATH && { path: process.env.CHROME_PATH }),
    },
  });

  // cdp() needs a live session, so open a blank page, set print media, then load the real one.
  await view.navigate('about:blank');
  await view.cdp('Emulation.setEmulatedMedia', {
    media: 'print',
    features: [
      { name: 'prefers-color-scheme', value: 'light' },
      { name: 'prefers-reduced-motion', value: 'reduce' },
    ],
  });
  await view.navigate(`http://127.0.0.1:${PORT}/print/work/`);
  await view.evaluate('document.fonts.ready.then(() => true)');

  // Letter size; preferCSSPageSize lets the sheet's @page rule win, as before.
  const { data } = await view.cdp('Page.printToPDF', {
    paperWidth: 8.5,
    paperHeight: 11,
    printBackground: true,
    preferCSSPageSize: true,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
  });
  await Bun.write(OUT, Buffer.from(data, 'base64'));
}
