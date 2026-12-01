# Interactive Flat Panel Pratama

Landing site for **KEINONE interactive flat panels**, sold by [CV. Galaksi Mitra Pratama](https://www.galaksimitrapratama.com/).
Live at `https://interactiveflatpanelpratama.com`. Leads come in through WhatsApp (`+62 812-5268-5895`).

| Page | Target keyword |
| --- | --- |
| `/` | interactive flat panel, papan interaktif digital |
| `/interactive-flat-panel-adalah/` | interactive flat panel adalah |
| `/harga-interactive-flat-panel/` | harga interactive flat panel, harga papan tulis digital |

## Stack

Astro 7.4 (static) · Tailwind CSS 4.3 (`@tailwindcss/vite`) · `@astrojs/sitemap` · TypeScript (strict). Design built with the Hallmark skill, Coral theme in the owner palette (`#FF5A00` `#052354` `#FFB875` `#FFDEBC` `#FFF5EB` `#FFFFFF`); see `AGENTS.md` section 6.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Scripts

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
npm run check     # astro check (types and .astro diagnostics)
```

## Structure

```
src/
  assets/        images used by the pages (optimized at build)
  components/    Faq.astro
  data/site.ts   contact details, WhatsApp helper, prices per size, specs
  layouts/       Base.astro: <head> SEO, JSON-LD, nav, footer
  pages/         index.astro, interactive-flat-panel-adalah.astro, harga-interactive-flat-panel.astro
  styles/        global.css (Tailwind + components), tokens.css, base.css
public/          favicon.png, robots.txt, fonts/ (General Sans), textures/ (paper SVGs)
```

`Assets/` and `references/` hold internal material (cost prices, old quotations, datasheets, keyword research). They are git-ignored and must never be deployed.

## Updating prices

Edit `sizes` and `site.priceDate` in `src/data/site.ts`, then rebuild. Page titles, meta descriptions, tables, FAQ answers and JSON-LD read from that file. Read the FAQ answers that name a specific size after a price change.

## Deploy

Run `npm run build` and upload `dist/` to any static host. URLs end with a slash (`/harga-interactive-flat-panel/`), so no rewrite rules are needed. Submit `https://interactiveflatpanelpratama.com/sitemap-index.xml` in Google Search Console after the first deploy.

## Contributing (AI agents included)

Read `AGENTS.md` and `docs/WORK_FLOW.md` first. Every change starts from a Galaxy Click task (`GC-...`) and an approved Work Plan.
