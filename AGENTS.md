# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, OpenCode, ...) working in the **IFP landing page** repository: the marketing site for **KEINONE interactive flat panels**, sold by **CV. Galaksi Mitra Pratama**.

> **Single source of truth.** Codex and OpenCode read this file natively; `CLAUDE.md` imports it. Edit here, not in `CLAUDE.md`.

- Production URL: `https://interactiveflatpanelpratama.com` (`site` in `astro.config.mjs`)
- Static site, two pages, no backend, no forms. The only conversion is a WhatsApp chat.
- The project is tracked in Git. Use Git for change tracking and rollback; never create backup folders, `.bak` files or archive copies.

---

## 0. Agentic workflow (MANDATORY)

Every task runs through **`docs/WORK_FLOW.md`** (Galaxy Click task ID → review → clarify → Work Plan → owner approval → execute → owner test → `Landed`).
**Read it in full at the start of every session, before any other action.** It overrides any default "start coding right away" behaviour of your agent.

Non-negotiables (details in `docs/WORK_FLOW.md`):

- **Never assume without data.** Every decision traces to the Galaxy Click task, an owner reply, the code, `docs/`, or the owner's material in `Assets/` and `references/`. Ambiguous, conflicting or missing → numbered questions to the owner, then wait.
- **Task ID first.** No Galaxy Click task ID (`GC-...`) → ask for it. No Galaxy Click tool → stop and tell the owner.
- **No code before the owner approves the Work Plan** (written into the Galaxy Click task description, status `In Review`).
- **Tick the Galaxy Click checklist per item**, not at the end. All ticked and checks pass → `Ready to Test`.
- **Owner owns testing.** Never set `Landed` until the owner says passed. Manual browser and visual acceptance testing belong to the owner, who sends screenshots when something needs to change. Agent verification is the build, the type check and the Hallmark lint (section 9).
- **Exact Galaxy Click status names only:** `TODO` (default, never set on a work task), `BUG`, `In Review`, `In Orbit`, `Ready to Test`, `Landed`. Missing → ask.
- **To the point.** Bullets, tables, checklists, in Galaxy Click and in chat.
- **English everywhere except displayed text.** Workflow, code, comments, commit messages and docs are English. **Text displayed on the site is Indonesian.** Don't translate existing Indonesian copy.

Galaxy Click location: Space `IFP - Interactive Flat Panel Pratama` → List `Landingpage` (list ID `0867ffd5-028e-4063-8993-39e4e6d5d761`). The space has no tags.

| Agent       | Galaxy Click tool                                 | Workflow loaded via                               |
| ----------- | ------------------------------------------------- | ------------------------------------------------- |
| Claude Code | Galaxy Click MCP server (`mcp__galaxy-click__*`)  | `CLAUDE.md` → `@AGENTS.md` + `@docs/WORK_FLOW.md` |
| Codex       | Any Galaxy Click MCP in `~/.codex/config.toml`    | This file → read `docs/WORK_FLOW.md`              |
| OpenCode    | Any Galaxy Click MCP under `mcp` in `opencode.json` | This file → read `docs/WORK_FLOW.md`            |

| Workflow step                       | Call                                                                                   |
| ----------------------------------- | -------------------------------------------------------------------------------------- |
| Before Step 1: lists and statuses   | `get_workspace`                                                                        |
| Step 1: fetch task                  | `get_task` (description, checklist with item IDs)                                      |
| Step 4/5: write or revise Work Plan | `update_task` → `description` (replaces the whole text: keep the owner's spec above the plan) + `add_checklist_items` / `update_checklist_item` |
| Status change                       | `update_task` → `status`                                                               |
| Tick Task List                      | `update_checklist_items` (`checked: true`)                                             |
| Step 7: bug task                    | `create_task` (`title: "BUG: ..."`, `status: "BUG"`, `checklist`, description starts `Parent: GC-...`) |

---

## 1. Business facts

Everything here comes from task `GC-NHHWGO28FNG0` and the owner's replies on 2026-12-01. Add nothing without a source.

| Fact | Value | Source |
| --- | --- | --- |
| Brand on the site | KEINONE only. Never mention or link other panel brands (MAXHUB, Samsung, Horion, ViewSonic, ...) | Owner |
| Seller | CV. Galaksi Mitra Pratama, name links to `https://www.galaksimitrapratama.com/` | Owner |
| Contact | WhatsApp `+62 812-5268-5895` (`wa.me/6281252685895`). No form, no email | Owner |
| Prices | SRP only, from `Assets/2. Harga SRP KEINONE November 2026.jpg`, always shown with their date | Owner |
| Price terms | Unit price, "belum termasuk PPN, ongkir, dan instalasi". Stand sold separately | Owner |
| Not shown | OPS Windows and dongle prices, warranty length, TKDN status, e-Katalog / SIPLah listing: no source yet, ask the owner before adding | Owner, gaps |
| Specs | `Assets/3. Spesifikasi/DataSheet LG6780 - November 2026` (one PDF per size). The 85" sheet repeats the 86" dimensions | Datasheets |
| Room capacity per size | KEINONE SKU cards in `Assets/4. Foto/Foto Produk 55-98` (estimates) | SKU cards |
| Reference site | `smartboardindonesiasolusi.com`: keep its section order, information and tone close, but **the visual design must differ** and sentences are reworded, never copied | Owner (Rev 2) |

### Internal material, never published

`Assets/` and `references/` are git-ignored and never deployed. Copy a file into `src/assets/` only when a page uses it, after checking it for:

- Cost prices: `1. HPP KEINONE ...` is the purchase price. **Never** on the site.
- Old prices and quotations: `Harga Lama/`, `Arsip/`, `Quotation/`, the `kalkulator-*.html` files.
- Personal data: customer names, shipment tracking numbers, phone numbers of others. Crop it out (see `pengiriman-tulungagung.png`, cut from a JNE screenshot without the tracking number or recipient).

---

## 2. Pages and keywords

Keyword data: `references/Laporan-Riset-Keyword-Alternatif-SmartBoard-2026-11-24.pdf` (Semrush, Indonesia desktop). One page per keyword cluster; long-tail variants go inside the page, never on their own page.

| Route | Primary keyword | Variants on the page | Sections |
| --- | --- | --- | --- |
| `/` | interactive flat panel (5.400/bln, KD 20) | interactive flat panel adalah, apa itu interactive flat panel, interaktif flat panel, interactive display, interactive panel | Hero with offer, price per size (widths to scale), apa itu IFP (with a sourced study), features (pinned run), spec register, JNE delivery example, FAQ |
| `/harga-interactive-flat-panel/` | harga interactive flat panel (260, KD 9) + harga papan tulis digital (880) | harga tv touchscreen, harga tv interaktif, harga papan tulis touchscreen / interaktif, jual interactive flat panel | Hero with price range, price register, price factors, costs outside the unit price, FAQ, before-you-ask questions |

SEO rules:

- Title 60 characters or fewer, meta description 140 to 160, keyword once in the first 100 words, in the title and in one or two H2s.
- JSON-LD from each page's frontmatter: `Organization` (in `Base.astro`), `Product` + `AggregateOffer` or one `Offer` per size, `FAQPage`, `BreadcrumbList` on subpages.
- Canonical URLs end with a slash (`trailingSlash: 'always'`). `@astrojs/sitemap` writes `sitemap-index.xml`; `public/robots.txt` points to it.
- Every WhatsApp link goes through `wa(code, text?)` in `src/data/site.ts`; the code (`HERO`, `NAV`, `FAQ-HARGA`, ...) tells the owner which button the lead used.
- Cite sources only from authoritative sites (`.go.id`, `.ac.id`, official manufacturer pages); no blogs that compete for the same keyword.

Copy rules (project skill `penulis-artikel-seo`, Hallmark gate 19):

- Indonesian, semi-formal, readers addressed as "Anda".
- No em or en dashes in displayed text: write "55 sampai 98 inch", "Rp21,9 juta sampai Rp70 juta".
- No invented numbers, testimonials, client counts or reviews. Every figure has a source in this file.
- None of the generated-voice phrases the skill lists ("Di era digital", "solusi terbaik", "canggih", ...).

---

## 3. Repository layout

```
ifp-landingpage/
├── astro.config.mjs          site URL, trailing slash, sitemap, Tailwind vite plugin
├── package.json              scripts: dev, build, preview, check
├── public/                   favicon.png, robots.txt (copied as-is)
├── src/
│   ├── assets/               images the pages use (optimized by astro:assets at build)
│   ├── components/Faq.astro  FAQ rows (<details>), shared by both pages
│   ├── data/site.ts          contact, wa() helper, sizes and prices, specs
│   ├── layouts/Base.astro    <head> SEO, Organization JSON-LD, nav slab, footer
│   ├── pages/                index.astro, harga-interactive-flat-panel.astro
│   └── styles/               global.css (Hallmark stamp, Tailwind, components), tokens.css, base.css
├── .hallmark/                Hallmark brand spec, build log, lint screenshots (shots/ is regenerated)
├── .claude/skills/           project skills: penulis-artikel-seo, audit-seo-gsc
├── docs/WORK_FLOW.md         mandatory agent workflow
├── Assets/                   owner's internal material (git-ignored, never deployed)
└── references/               keyword research (git-ignored)
```

---

## 4. Stack

- Astro 7.4 (static output), TypeScript strict (`astro/tsconfigs/strict`)
- Tailwind CSS 4.3 through `@tailwindcss/vite` (no `tailwind.config`; the theme lives in `src/styles/global.css`)
- `@astrojs/sitemap`; `@astrojs/check` + TypeScript 6 for `npm run check`
- Images through `astro:assets` (`<Image>`, `getImage`), processed by sharp at build
- Fonts from Google Fonts: Chakra Petch 600, IBM Plex Sans 400/500, IBM Plex Mono 500
- Node 22.23.4 or newer (Astro 7 engine requirement)

Don't add a dependency without asking the owner.

---

## 5. Running

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npm run preview    # serves dist/
npm run check      # astro check (types and .astro diagnostics)
```

---

## 6. Design system (Hallmark, Blueprint theme)

The site was built with the `hallmark` skill. Theme: **Blueprint, cyanotype sheet**: a Prussian-blue page (hue moved to 260 to match the KEINONE logo blue), white line ink, Chakra Petch uppercase heads, IBM Plex Sans body, IBM Plex Mono only for measurements, square keylines, no radius, no shadows.

- **Tokens first.** Every colour and font is a token in `src/styles/tokens.css`, mapped to Tailwind names in `@theme inline` (`bg-paper`, `bg-paper-2`, `bg-paper-3`, `text-ink`, `text-muted`, `border-rule`, `border-rule-2`, `font-display`, `font-mono`). Tailwind's default palette is switched off; never write a colour literal in a class or style.
- **Container:** use `.wrap` (capped at 1440px, gutters from `--gutter`). Tailwind owns `.container`, which has no gutters.
- **Section spacing:** `py-(--section-gap)` or `py-(--section-gap-s)`; these tokens shrink on tablets and phones.
- **Components** in `global.css`: `.btn` / `.btn--primary` (one filled primary per page), `.fig` (double keyline), `.dim` (dimension string, measures a real width), `.register` (keylined table that restacks on phones), `.spec` (definition-list register), `.faq`, `.pinned-figure`.
- **Photographs** inside a `data-slot` get the cyanotype treatment from `base.css`. The hero product photo stays in natural colour.
- **The KEINONE red** appears only in the logo, on its light plate in the nav: a red fill on the blue sheet is the second colour the theme refuses.
- **The stamp** at the top of `global.css` records the theme, shape, waivers and dismissals. Keep it as the first lines of the file and update it when the design changes.
- `src/styles/tokens.css` and `base.css` come from `theme.mjs scaffold`; change tokens there, append rules in `global.css`.

---

## 7. Common changes

| Change | Where |
| --- | --- |
| New prices | `sizes` and `site.priceDate` in `src/data/site.ts`; titles, meta, FAQ answers and JSON-LD read from there. Check FAQ answers that name a size |
| Contact or company | `site` in `src/data/site.ts` |
| Specs | `specs` in `src/data/site.ts` |
| FAQ | the `faqs` array in each page's frontmatter (HTML strings; `FAQPage` JSON-LD strips the tags) |
| New image | copy into `src/assets/`, check it for personal data, use `<Image>` with `widths` and `sizes`; inside a `data-slot` for the cyanotype look |
| New page | one keyword cluster per page (section 2), `Base` layout with `title`, `description`, `schema`; link it from the footer list in `Base.astro` |

---

## 8. Project skills

| Skill | Use |
| --- | --- |
| `penulis-artikel-seo` | Writing or rewriting Indonesian page copy and FAQ |
| `audit-seo-gsc` | After launch, once Google Search Console has data (needs two comparable periods) |
| `hallmark` (user skill) | Any new page or section design; run its lint after UI changes |

---

## 9. Code-level checks before `Ready to Test`

| Command | Pass condition |
| --- | --- |
| `npm run build` | Build completes, 2 or more pages, sitemap written |
| `npm run check` | 0 errors, 0 warnings |
| `node <hallmark-skill-dir>/scripts/sloplint.mjs src --genre modern-minimal --url http://localhost:4321/ --url http://localhost:4321/harga-interactive-flat-panel/` (with `npm run preview` running) | 0 FAIL, 0 REFLEX after waivers. The `--url` render tier uses headless Chrome and `puppeteer-core` (point `HALLMARK_PUPPETEER` at a folder where it is installed); it is a lint, not owner testing. Without them, run the static tier: `sloplint.mjs src --genre modern-minimal` |

Report each command and its result in the hand-off. Never claim a check you did not run.
