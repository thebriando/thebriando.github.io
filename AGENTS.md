# AGENTS.md

This file provides guidance to AI coding agents working with code in this repository.

Personal site: a static Astro 7 site (`output: 'static'`, `trailingSlash: 'always'`) with no
client-side framework. It deploys to GitHub Pages from `main` through `.github/workflows/deploy.yml`.
Bun 1.4 is the package manager, script runner, and runtime. Don't use npm, pnpm, or node.

## Commands

```sh
bun install
bun dev                 # http://localhost:4321
bun run verify          # lint → check → test → build → test:e2e (the same gates as CI)

bun run lint            # biome ci . (read-only; `bun run format` writes fixes)
bun run check           # astro check (TypeScript + .astro type checking)
bun run test            # Vitest unit tests (tests/unit/**/*.test.ts)
bun run build           # → dist/
bun run test:e2e        # Playwright + axe against `astro preview` of dist/ (build first)
bun run lhci            # Lighthouse CI budgets against dist/
bun run pdf             # build, then render /print/work/ to out/Brian-Do-Selected-Work.pdf
```

Single tests:

```sh
bun --bun vitest run tests/unit/og.test.ts
bun --bun vitest run -t "name of test"
bunx --bun playwright test tests/e2e/theme.spec.ts --project=desktop
```

- Run `bunx --bun playwright install chromium` once before the first e2e run.
- E2E tests run against the **built** site, so run `bun run build` first. In an agent shell, Astro 7
  daemonizes `astro preview` instead of keeping it in the foreground, so Playwright's `webServer`
  can't manage it. Start `bun run preview` yourself and `reuseExistingServer` will pick it up.
- Vitest's global setup (`tests/unit/setup/sync-content.ts`) runs `astro sync` and copies the data
  store into `.astro/`, so unit tests can call `getCollection` from `astro:content`.
- `bunfig.toml` sets `minimumReleaseAge` to one day. A package version published less than 24h ago
  won't install. This is intentional, so don't remove it.

## Architecture

**Content lives in collections, not in pages.** All editable content is under `src/content/` and
is validated by the zod schemas in `src/content.config.ts`. A frontmatter or YAML field that breaks
the schema fails the build. Pages read collections only through the helpers in
`src/lib/collections.ts` (`getPublishedWork`, `getExperience`, `getLatestNow`, `getTools`), which
handle `draft` filtering and sorting by `order`/`updated`. Use those helpers rather than calling
`getCollection` directly.

- `work/*.mdx`: case studies. Each one becomes `/work/<slug>/` (`src/pages/work/[slug].astro` +
  `CaseStudyLayout`), an OG image, and an entry on the print sheet. `company` is a zod enum, and
  `metrics` must have 1–4 items.
- `experience/*.yaml`: one file per role. Leave out `end` for the current role. Dates are `YYYY-MM`,
  and `bullets` is capped at 4.
- `now/*.md`: the newest `updated` entry is the one rendered on `/now/`.
- `tools/*.yaml`: rendered on `/now/#tools` (the old `/uses/` page redirects there).
- `src/data/site.ts`: identity, email, nav, education, side projects. `seo.ts` (JSON-LD) and `og.ts`
  both read from it.

**Copy is duplicated outside the collections.** When you change job title, reach numbers, project
count, etc., also update `public/llms.txt` (hand-written), the hard-coded titles in
`src/pages/og/[...slug].png.ts` (for example "Four projects…"), the print page, and
`public/brian-do-resume.pdf` if the resume itself changed.

**OG images** are generated at build time. `src/pages/og/[...slug].png.ts` is a static endpoint
that uses `src/lib/og.ts` (Satori → resvg) to emit `/og/home.png`, `/og/work.png`, `/og/now.png`, and
`/og/work/<slug>.png`. Satori can't parse WOFF2, so it loads the `.woff` files in
`src/assets/fonts/og/`. The site's own fonts come from the Astro Fonts API in `astro.config.mjs`.
Satori also requires `display: flex` on any element that has several children. `BaseLayout` takes an
`ogSlug` prop that selects the image.

**Print/PDF**: `src/pages/print/work.astro` + `PrintLayout` + `src/styles/print.css` make up a hidden
Letter-size sheet. It is excluded from the sitemap, as is `/og/`. `scripts/work-pdf.mjs` serves
`dist/` with Astro's `preview()` and prints it through `Bun.WebView` (Chrome backend; set
`CHROME_PATH` to override).

**Styling & theming**: Tailwind 4 with every token in `src/styles/global.css` under `@theme`.
`--color-*: initial` wipes the default palette, so only the semantic tokens exist (`bg`, `bg-raised`,
`fg`, `fg-muted`, `line`, `accent`). Each one is a single oklch `light-dark()` value. The theme follows
the system by default, and `data-theme` on `<html>` overrides it. An inline script in `Head.astro`
applies the `localStorage` choice before first paint, and `ThemeToggle.astro` writes it. The custom
`dark:` variant respects both. The type scale is fluid CSS variables (`--text-display`, etc.).

**Motion/JS budget**: page transitions are cross-document CSS View Transitions (`@view-transition`
in `global.css`, with `view-transition-name: work-<id>` shared between `WorkCard` and the case-study
`<h1>`). There's no `ClientRouter`, and animation is CSS-only and respects reduced motion. Client
JS is limited to small inline `<script>`s in components (theme toggle, `RevealEmail`). Stylesheets
are inlined (`inlineStylesheets: 'always'`). Lighthouse CI enforces a 20 kB script budget, a11y and
SEO scores of 1.0, and perf ≥ 0.95, so keep new client JS minimal.

**RevealEmail**: the email address is shipped reversed and base64-encoded, so neither the address nor
a `mailto:` appears in the HTML until a visitor clicks Reveal. Don't render the raw email anywhere
else in markup.

## Tests

- `tests/e2e/fixtures/routes.ts` lists every HTML route and is shared by the a11y, SEO, and nav
  specs. Keep it in sync when you add or remove pages.
- E2E runs in two Playwright projects, `mobile` (375px) and `desktop` (1440px). axe checks run on
  every route.
- `lighthouserc.cjs` has its own URL list. Update it along with the routes fixture.

## Conventions

- Biome handles formatting and linting: 2 spaces, 100 columns, single quotes, semicolons, trailing
  commas, organized imports. In `.astro` files the unused-import and unused-variable rules are off.
- Import alias: `@/*` → `src/*`.
- Dependencies are pinned to exact versions, apart from `@types/node`.
