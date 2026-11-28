# thebriando.github.io

Personal site for Brian Do. Editorial, static, and fast: Astro 7 with zero client-side framework,
native View Transitions, `light-dark()` theming, self-hosted fonts, and build-time OG images.
Deployed to GitHub Pages from `main`.

## Stack

| Layer     | Choice                                                                                |
| --------- | ------------------------------------------------------------------------------------- |
| Framework | [Astro 7](https://astro.build) (`output: 'static'`), MDX content collections          |
| Styling   | Tailwind CSS 4 (`@theme` tokens in oklch) plus scoped CSS; motion is CSS-only         |
| Fonts     | Astro Fonts API: Instrument Serif, Geist, Geist Mono (self-hosted, subset, preloaded) |
| OG images | Satori + resvg at build time (`src/pages/og/[...slug].png.ts`)                        |
| Quality   | Biome, `astro check`, Vitest, Playwright + axe, Lighthouse CI                         |
| Runtime   | [Bun](https://bun.sh) 1.4 (package manager, script runner, and runtime)               |

## Develop

Install [Bun 1.4+](https://bun.sh/docs/installation), then:

```sh
bun install
bun dev           # http://localhost:4321
bun verify        # lint, typecheck, unit tests, build, e2e
```

Other scripts: `bun run build`, `bun run preview`, `bun run check`, `bun run lint`, `bun run format`,
`bun run test`, `bun run test:e2e` (run `bunx --bun playwright install chromium` once), `bun run lhci`.

`bun run pdf` renders the hidden `/print/work/` sheet to `out/Brian-Do-Selected-Work.pdf`, a
Letter-size PDF of the work entries for anyone who asks for one. It uses the same content
collections and design tokens as the site, so it stays in sync with the work pages.

## Edit content

Everything editable lives under `src/content/` and is validated by `src/content.config.ts`.

- **Work entry:** add `src/content/work/<slug>.mdx` with the frontmatter shown in an existing file.
  Set `draft: true` to keep it out of the build. The `order` field controls listing position.
  Sections: The problem, My part, How we did it, What changed.
- **Experience:** one YAML file per role in `src/content/experience/`. Omit `end` for the current role.
- **Now:** add a new dated file in `src/content/now/`; the newest `updated` wins. Its body is the
  "At work" paragraph; recent SoFi work is listed under it automatically.
- **Tools:** one YAML file per category in `src/content/tools/`, shown on `/now/`.
- **Everything else** (name, email, nav, education, side projects): `src/data/site.ts`.
- **Resume PDF:** replace `public/brian-do-resume.pdf`.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repository
settings, set Pages → Source to **GitHub Actions**. The site URL is configured in
`astro.config.mjs` (`site`); a custom domain only needs `public/CNAME` and a new `site` value.
