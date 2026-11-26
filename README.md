# thebriando.github.io

Personal site for Brian Do. Astro 7 with zero client-side framework, `light-dark()` theming,
self-hosted fonts, and build-time OG images.
Deployed to GitHub Pages from `main`.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | [Astro 7](https://astro.build) (`output: 'static'`), MDX content collections |
| Styling | Tailwind CSS 4 (`@theme` tokens in oklch) plus scoped CSS |
| Fonts | Astro Fonts API: Instrument Serif, Geist, Geist Mono (self-hosted, subset, preloaded) |
| OG images | Satori + resvg at build time (`src/pages/og/[...slug].png.ts`) |
| Quality | Biome, `astro check`, Vitest, Playwright + axe, Lighthouse CI |
| Runtime | Node 24 LTS, pnpm 12 |

## Develop

Install [pnpm 12](https://pnpm.io/installation) (a native binary; Corepack cannot run it), then:

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm verify       # lint, typecheck, unit tests, build, e2e
```

Other scripts: `pnpm build`, `pnpm preview`, `pnpm check`, `pnpm lint`, `pnpm format`,
`pnpm test`, `pnpm test:e2e` (run `pnpm exec playwright install chromium` once), `pnpm lhci`.

`pnpm pdf` renders the hidden `/print/work/` sheet to `out/Brian-Do-Selected-Work.pdf`, a
Letter-size PDF of the work entries for anyone who asks for one. It uses the same content
collections and design tokens as the site, so it stays in sync with the work pages.

## Design

The site uses a field-notes layout: compact serif headings, warm paper and charcoal themes,
and a numbered work index. Project rows lead with the first metric in each work entry; case
studies and the print sheet show the full set. Keep page content visible immediately rather than
adding entrance or scroll animations.

## Edit content

Everything editable lives under `src/content/` and is validated by `src/content.config.ts`.

- **Work entry:** add `src/content/work/<slug>.mdx` with the frontmatter shown in an existing file.
  Set `draft: true` to keep it out of the build. The `order` field controls listing position.
  Sections: Problem, My role, Approach, Outcome.
- **Experience:** one YAML file per role in `src/content/experience/`. Omit `end` for the current role.
- **Now:** add a new dated file in `src/content/now/`; the newest `updated` wins.
- **Uses:** one YAML file per category in `src/content/uses/`.
- **Everything else** (name, email, nav, education, side projects): `src/data/site.ts`.
- **Resume PDF:** replace `public/brian-do-resume.pdf`.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repository
settings, set Pages → Source to **GitHub Actions**. The site URL is configured in
`astro.config.mjs` (`site`); a custom domain only needs `public/CNAME` and a new `site` value.
