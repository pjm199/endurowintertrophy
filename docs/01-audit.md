# Phase 1 — Discovery & audit

Audit date: 1 December 2026. Sources: live site `endurowintertrophy.it` (rendered in headless Chrome,
every page reachable from the navigation), Wayback Machine snapshots from April–July 2026, the 26 PDF
results documents, and the four photos published on the site.

The repository was empty (no code to preserve).

---

## 1. What Enduro Winter Trophy is

- Regional **MTB enduro championship in Liguria**, run under **FCI** rules (regional-level enduro races).
  It has been running **since 2016**, according to the site's own meta description and 2026 homepage copy.
- Open to **muscle bikes and e-bikes**, from youth categories (Esordienti 13–14) up to Master 10 (75+).
- **2026 = "4 Season Edition"**: the circuit grew beyond winter, running from May to December
  (the homepage copy says "Liguria Enduro a 360°").
- Organised by **A.s.d. Stai Fuori**, with "Powered by" sponsor **Deaneasy**. Timing by **EvoData**,
  with results also on **ENDU**.
- Entries go **exclusively through ENDU** (endu.net), and close on the Thursday before each race.
- Audience: Ligurian, Tuscan and Piedmontese club riders and teams (results show FCI clubs from those
  regions plus one Swiss rider), families of youth riders, e-bike riders, and local organisers and trail crews.

## 2. Current site: content inventory

| Page | URL | Content |
|---|---|---|
| Home | `/` | RD5 poster, buttons (E-bike info, RD5 entries, programme, important info, stage info), "Iscrizioni aperte" |
| Calendario | `/calendario` | Descriptive text for the 5 rounds + "NUOVO CALENDARIO" with dates; link to RD4 report |
| Info tappe | `/rd5sestri` | RD5: date, venue + GPS, organiser, FCI fattore K IDs, ENDU link, course-info date, sponsor logos |
| Iscrizioni | `/iscrizioni-e-promo` | Single-race fees (55 / 40 / 80 €), ENDU link |
| Regolamento | `/regolamento` | Full 2026 regulations, Art. 1–19 (≈ 32 KB of text) |
| Classifiche | `/classifiche` | 26 PDFs: championship standings after RD4 + per-round results RD1–RD4 |
| FAQ | `/faq` | Entries, licences/EPS bodies, action cam, uplifts, team gazebos |
| Contatti | `/contatti` | Nicola +39 348 221 4890, Mirko +39 370 129 3977, info@endurowintertrophy.it, map |
| E-bike | `/ebike` | Motor info phone number + compliance declaration form (Google Drive) |
| Programma | `/programma-e-procedure-di-garaprogramma-varese` | RD5 weekend timetable and procedures (the slug says "varese") |
| Info importanti | `/info-importanti` | Gazebo form, e-bike form, action cam form |
| Report tappa | `/report-tappa` | RD4 Varese Ligure press report + 4 photos |

**External services:** ENDU (entries), Microsoft Forms (gazebo request), Google Drive (e-bike and
action cam forms), LegalBlink (cookie/privacy policy), Google Maps, Facebook, Instagram, YouTube
(the YouTube channel only appears in archived snapshots), FCI regulations.

**Media assets found:** logo PNG (1038×362, raster with 3D effects), RD5 poster (1080×1350), **4 original
photos from RD4 Varese Ligure** (24 MP Fujifilm, paddock/start atmosphere, *no trail action*), 7 sponsor
logos, and the ENDU cover image.

**Sponsors shown:** Deaneasy ("Powered by"), Damiani Ottica, Nautilus Immobiliare, FSA, Switch Components,
Newcom, Vittoria. Timing: EvoData (stated in Regolamento Art. 6). No tiering is stated, apart from "Powered by".

## 3. Current information architecture: problems

1. **Homepage communicates nothing**: there is no explanation of what EWT is, no calendar and no results.
   It is just a poster and five buttons. The 2026 positioning text that existed in May has been removed.
2. **Viewport locked at 1024 px** (`<meta name="viewport" content="width=1024">`), so the site is not
   responsive and phones get a zoomed-out desktop page.
3. **Race information is spread over 5 pages** (`rd5sestri`, `programma…`, `info-importanti`, `ebike`,
   `iscrizioni-e-promo`), and each one is overwritten for every new round, so **past-round info is lost**
   (RD1–RD4 info pages no longer exist).
4. **Same page title on every page** (with the "Ligura" typo), so SEO titles are useless; 1 JSON-LD block, generic.
5. **FAQ questions are hyperlinked to `toscanoenduroseries.it/f-a-q`** (another championship's site).
   This is leftover copy-paste and should be removed.
6. Results are only PDF links with no context and no indication of what is official.
7. Visit counter, Aruba "Powered by" badges and an English-only cookie banner on an Italian site.
8. Broken internal link `/undefined` ("cookie policy").
9. Three different gazebo form URLs (see §4).
10. Images are uploaded without alt text.

## 4. Conflicts and inconsistencies (need confirmation)

| # | Issue | Where | How the new site handles it |
|---|---|---|---|
| C1 | **Calendar changed from 6 to 5 rounds.** The original 2026 calendar (archived May 2026 + printed start backdrop visible in the RD4 photos) was: Sestri Levante 24/05 · Varese Ligure (June) · Uscio-Gattorna · Genova Voltri · **Riccò del Golfo** · Riva Trigoso. The current "NUOVO CALENDARIO" has 5 rounds, with Varese moved to 15/11 and **Riccò del Golfo gone**. The e-bike women's standings PDF still has a "Ricco del G." column. | calendario, PDFs, photos | Uses the current 5-round calendar. **Confirm Riccò del Golfo is cancelled** (not postponed). |
| C2 | **Season pass for 6 rounds** (275 € / 200 € + 1 free round + "Rokko" gift) was sold in April. With 5 rounds the terms changed implicitly. | archived iscrizioni | Season pass is not shown (no longer on sale). Confirm whether anything needs to be told to pass holders. |
| C3 | **RD4 women's podium**: the report says 1 Ravaioli, 2 Montrucchio, **3 Greta Catalano**. The *official* RD4 women's classification PDF lists **only 2 finishers** (Ravaioli, Montrucchio). | report-tappa vs PDF | Shows only podiums verified in the official PDFs; women's 3rd place is omitted with a note. |
| C4 | The RD4 report says Ravaioli "confirmed her overall leadership", but the women's standings after RD4 show **three riders tied on 200 pts** (Ellecosta, Bertoni, Ravaioli). | report vs standings PDF | Sentence kept out of the published article excerpt. Confirm wording. |
| C5 | The RD4 report headline credits **"ASD Spuncia Cinghiali"**, but the body says it was organised by **ASD Stai Fuori** with Spuncia Cinghiali as local trail builders. | report-tappa | Event page shows "A.s.d. Stai Fuori, with Spuncia Cinghiali (trail builders)". Confirm. |
| C6 | **Saturday licence check hours**: Regolamento Art. 6 says **16:00–18:00**, but the RD5 programme says **15:00–18:00** (RD1 said 15:00–18:30). | regolamento vs programma | The event programme is shown on the event page (it is event-specific); the regulations are reproduced verbatim. Confirm. |
| C7 | **Entry deadline**: Regolamento says "entro le **24:00** del giovedì", the old entries page said "**23:59**". | | Uses the regulation wording. |
| C8 | Regolamento Art. 14: per-race overall classifications are "femminile / maschile / e-bike maschile", but **e-bike women's** classifications are published per race and are in the season classification. | regolamento vs classifiche | Verbatim; flag for the next revision of the regulations. |
| C9 | The **e-bike women's standings** are still "dopo RD3", while all the others are "dopo RD4". | classifiche | Labelled exactly as published ("dopo RD3"). |
| C10 | **RD2 Uscio** has no women's overall classification PDF (RD1 has one). | classifiche | Only the published documents are listed. |
| C11 | **Gazebo form**: the FAQ and info page use `forms.cloud.microsoft/e/6HPpmEVNzS`, the Regolamento uses an older `forms.office.com/...` URL, and info-importanti has a third unlabelled link `forms.cloud.microsoft/e/Kp9jWbb7Ns`. | | Uses `6HPpmEVNzS` (most recent, used twice). **Confirm.** |
| C12 | RD5 is named "Sestri Levante" (info page, ENDU, poster) **and** "Riva Trigoso" (calendar, report). | | Title "Riva Trigoso", place line "Sestri Levante (GE)". Both names appear, so search works for either. |
| C13 | The Instagram link label in the regulations still reads "EWT 2019/20". | regolamento | Neutral label used in the UI. |
| C14 | Points table "dal 12° al 80° scarto di un punto" is ambiguous (70 pts at 11th, then −1 per place up to 80th?). | Art. 14 | Regulations verbatim. The results page shows only the unambiguous places 1–11 (200 … 70) and quotes the 12th–80th rule as written. The English summary paraphrases it as "one point less per place". **Confirm.** |
| C15 | Not published anywhere: **RD2 & RD3 venues, organisers, programmes**, and **RD5 course** (announced for Fri 4 Dec 2026). | | Fields left empty; the UI shows "Info percorso in arrivo" with the announced date. |

## 5. Content that must be preserved

- Calendar (5 rounds, dates, place names, descriptive copy per round).
- RD5: date, venue + GPS link, organiser, FCI IDs (183430 / 183433), ENDU link, fees, full weekend
  programme with notes, course-info publication date.
- RD1 (from archive): venue, FCI IDs, stage list with distances and elevation, programme.
- Full 2026 regulations (verbatim; this is the official text).
- All 26 results/standings PDFs (re-hosted under `/documenti/classifiche-2026/`, since the current URLs
  depend on the Aruba subscription).
- FAQ (without the foreign links), forms (gazebo, e-bike compliance, action cam), contacts, socials.
- Sponsors and their logos; legal links (LegalBlink cookie and privacy policy).
- RD4 report and photos.

## 6. Proposed information architecture

```
/                     Home: identity, next race, season profile, results, story, sponsors
/campionato/          What EWT is, format, categories, points, territory
/calendario/          Season 2026: all rounds
/gare/[round]/        Event page: key facts, programme, course, entries, documents, results, gallery
/iscrizioni/          How to enter (ENDU), fees, licences, day licence, deadlines
/classifiche/         Championship standings + per-round results (PDF), official sources
/media/               News/reports + photo gallery + social channels
/news/[slug]/         Article
/info/                Race-weekend info: forms, e-bike, action cam, paddock/gazebo, documents
/regolamento/         Full 2026 regulations with a table of contents
/faq/                 FAQ
/sponsor/             Partners + "become a partner" contact
/contatti/            Contacts
/en/...               English: home, calendar, races, entering (international riders), results, rules summary, contact
```

Legacy URLs (`/rd5sestri`, `/iscrizioni-e-promo`, `/report-tappa`, `/ebike`, `/info-importanti`,
`/programma-e-procedure-di-garaprogramma-varese`, `/home`, `/sestri-levante`, `/spazi-gazebo`) redirect to the new pages.

## 7. Technical recommendations

- **Astro 7 + Tailwind 4 + TypeScript**, fully static output (any static host: Netlify, Vercel,
  Cloudflare Pages, or plain Aruba hosting).
- **Content collections** (JSON/Markdown + Zod schemas) for events, news, regulations, FAQ and sponsors,
  which keeps content separate from presentation and is CMS-ready (Decap, Keystatic, Sanity…).
- **No React**: interactivity is minimal (mobile menu, countdown, ToC highlight), so small vanilla scripts are enough.
- Astro `<Picture>` with AVIF/WebP and responsive sizes; self-hosted fonts.
- Built-in i18n routing (IT default without a prefix, `/en/`).
- A daily rebuild (CI cron) keeps the "next race" state current without a backend.

## 8. Missing assets / information to request

See `docs/04-content-requests.md` for the full photo brief and open questions.
