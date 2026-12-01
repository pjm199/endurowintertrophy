# Enduro Winter Trophy — website

The official site of the Enduro Winter Trophy, the MTB enduro championship of Liguria. It is a static site built with Astro 7, Tailwind 4 and TypeScript. Italian is the primary language; English is prepared.

## Run

```sh
npm install
npm run dev          # or: astro dev --background  (see AGENTS.md)
npm run build        # static output in dist/
npm run preview
npx astro check      # type check
```

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, Aruba hosting…).

**Schedule a daily rebuild**, for example with a cron or CI job: "next race", countdowns and the open/closed state of registration are computed at build time and also corrected in the browser.

## Structure

```
src/content/          ← CONTENT (edit here; CMS-ready)
  events/*.json         one file per race: date, venue, fees, programme, course, results, podiums, photos
  news/*.md             reports
  regulations/*.md      official regulations (verbatim)
  faq.json, sponsors.json
src/data/site.ts      contacts, social, forms, fees, standings PDFs
src/i18n/ui.ts        UI strings + route map per language
src/views/            page templates shared by it/en routes
src/pages/            routes (it at /, en at /en/)
src/components/       design-system components
public/documenti/     result PDFs
docs/                 01 audit · 02 design system · 04 content requests
```

The schemas in `src/content.config.ts` validate all content at build time: a wrong date or missing field fails the build instead of publishing.

## Common tasks

- **New result:**
  1. Copy the PDFs into `public/documenti/classifiche-2026/`.
  2. Add `results` and `podiums` to the event JSON.
  3. Update `standings` in `site.ts`.
- **Sponsors:** edit `src/content/sponsors.json` only (name, logo, url, tier, order, optional description and visual settings). Home, the sponsors page, event pages, championship pages and the footer update automatically. Clean new logos first with `node scripts/clean-logo.mjs`.
- **Course published:** fill `course` in the event JSON.
- **New season:**
  1. Add event JSONs with `"season": 2027`.
  2. Update `site.season` and add the regulations Markdown.
- **New language:**
  1. Add it to `languages` and `routes` in `src/i18n/ui.ts`.
  2. Add `ui` strings.
  3. Add it to `astro.config.mjs` → `i18n.locales`.
  4. Add the page files under `src/pages/<lang>/`.

  Content fields are `{ it, en? }` and fall back to Italian.
- **Fields never published:** `toConfirm` in content files records open questions; it is never rendered.

Registration happens on [ENDU](https://www.endu.net/); official results are the EvoData PDFs.
