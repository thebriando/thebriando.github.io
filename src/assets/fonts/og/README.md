Static `.woff` copies used only by the build-time OG image renderer (`src/lib/og.ts`).
Satori cannot parse WOFF2, so these are the Fontsource `.woff` builds of
Instrument Serif and Geist. Both are licensed under the SIL Open Font License 1.1.
The site itself loads fonts through Astro's Fonts API (see `astro.config.mjs`).
