import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori, { type SatoriOptions } from 'satori';
import { site } from '@/data/site';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export type OgInput = {
  title: string;
  kicker?: string;
  footer?: string;
};

const FONT_DIR = path.resolve(process.cwd(), 'src/assets/fonts/og');

const palette = {
  bg: '#141312',
  fg: '#efece6',
  muted: '#a39e95',
  accent: '#e3b96f',
};

let fonts: Promise<SatoriOptions['fonts']> | undefined;

function loadFonts(): Promise<SatoriOptions['fonts']> {
  fonts ??= Promise.all([
    readFile(path.join(FONT_DIR, 'instrument-serif-latin-400-normal.woff')),
    readFile(path.join(FONT_DIR, 'instrument-serif-latin-400-italic.woff')),
    readFile(path.join(FONT_DIR, 'geist-latin-400-normal.woff')),
    readFile(path.join(FONT_DIR, 'geist-latin-500-normal.woff')),
  ]).then(([serif, serifItalic, sans, sansMedium]) => [
    { name: 'Instrument Serif', data: serif, weight: 400, style: 'normal' },
    { name: 'Instrument Serif', data: serifItalic, weight: 400, style: 'italic' },
    { name: 'Geist', data: sans, weight: 400, style: 'normal' },
    { name: 'Geist', data: sansMedium, weight: 500, style: 'normal' },
  ]);
  return fonts;
}

/** Satori element helper: every node with several children needs display:flex. */
function el(type: string, style: Record<string, string | number>, children?: unknown) {
  return { type, props: { style, children } };
}

function titleSize(title: string): number {
  if (title.length > 70) return 60;
  if (title.length > 48) return 72;
  return 88;
}

/** Render a 1200x630 PNG for a page. */
export async function renderOg({
  title,
  kicker = site.tagline,
  footer = site.url.replace(/^https?:\/\//, ''),
}: OgInput): Promise<Uint8Array<ArrayBuffer>> {
  const tree = el(
    'div',
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px',
      backgroundColor: palette.bg,
      color: palette.fg,
      fontFamily: 'Geist',
    },
    [
      el(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: palette.muted,
        },
        [
          el('div', { width: 28, height: 3, backgroundColor: palette.accent }),
          el('div', {}, kicker),
        ],
      ),
      el(
        'div',
        {
          display: 'flex',
          fontFamily: 'Instrument Serif',
          fontSize: titleSize(title),
          lineHeight: 1,
          letterSpacing: -2,
          maxWidth: 1000,
          textWrap: 'balance',
        },
        title,
      ),
      el(
        'div',
        {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          fontSize: 26,
          color: palette.muted,
        },
        [
          el('div', { fontWeight: 500, color: palette.fg }, site.name),
          el('div', { fontSize: 22 }, footer),
        ],
      ),
    ],
  );

  const svg = await satori(tree, { width: OG_WIDTH, height: OG_HEIGHT, fonts: await loadFonts() });
  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: OG_WIDTH },
    font: { loadSystemFonts: false },
  })
    .render()
    .asPng();
  // Copy into a fresh ArrayBuffer-backed view so it satisfies BodyInit under TS 6.
  const body = new Uint8Array(png.byteLength);
  body.set(png);
  return body;
}
