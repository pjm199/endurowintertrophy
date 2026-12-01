# 04 — Content requests & open questions

Everything the organisers need to supply or confirm. Nothing below was invented. Where information is missing, the site either shows a clearly marked placeholder or leaves the item out.

## A. Questions that affect official information (please confirm)

Full detail in `01-audit.md`, conflict table.

| # | Question | What the site does now |
|---|---|---|
| C1 | Is **Riccò del Golfo** cancelled for 2026, rather than postponed? | Shows the 5-round "nuovo calendario" |
| C3 | RD4 women: is there an official **3rd place** (the report names Greta Catalano; the official PDF lists 2 finishers)? | Shows 2 places plus a note |
| C4 | RD4 report says Ravaioli "confirmed her leadership", but the standings show a 3-way tie at 200 pts | Changed to "ha vinto la gara femminile" |
| C5 | RD4 organiser: Stai Fuori, Spuncia Cinghiali, or both? | "A.s.d. Stai Fuori, con Spuncia Cinghiali" |
| C6 | Saturday race-office hours: 15–18 (RD5 programme) or 16–18 (regulations)? | Event page shows the programme times |
| C11 | Which **gazebo form** is current? (`forms.cloud.microsoft/e/6HPpmEVNzS`, `forms.office.com/...` in the regulations, `.../Kp9jWbb7Ns`) | Uses `6HPpmEVNzS` everywhere except the verbatim regulations |
| C14 | Points from 12th to 80th: exactly "−1 per place"? | Table shows places 1–11 only |
| C2 | Anything to communicate to 6-round season-pass holders? | Season pass not shown |
| C7–C10, C12, C13 | Minor (deadline wording, e-bike women in art. 14, e-bike women standings "dopo RD3", missing RD2 women PDF, RD5 naming, IG label) | See audit |

## B. Missing information

- **RD2 Uscio-Gattorna and RD3 Genova Voltri:** venue/HQ address, organiser, programme, course data (stages, km, elevation). The pages currently show "non pubblicato".
- **RD5 course:** announced for Friday 4 December 2026. Add `course` to `src/content/events/rd5-riva-trigoso.json`; the "in arrivo" notice then disappears automatically.
- **RD5 results** after 13 December: PDFs go in `public/documenti/classifiche-2026/`, with `results` and `podiums` added to the event JSON. Final standings go in `src/data/site.ts` → `standings`.
- **RD4 report publication date** (the site uses 17 Nov 2026).
- **Sponsors:**
  - **Tiers.** Deaneasy is shown as Main Sponsor. The other six (Vittoria, FSA, Switch Components, Damiani Ottica, Nautilus Immobiliare, Newcom) appear as "Sponsor 2026" because no source says which are official, technical or supporting partners. Tell us each one's tier and it's a one-field change in `src/content/sponsors.json`.
  - **Website URLs** for the six. Only Deaneasy's (https://deaneasy.it/, verified) is known.
  - **Vector logos (SVG/AI/EPS).** The FSA, Switch Components and Vittoria files are only 251 px wide (the originals on the old site), so they look soft on retina screens. A higher-resolution Nautilus Immobiliare logo would help too.
  - **Deaneasy:** an approved short description, if the sponsor wants one; the `description` field is ready. Also confirm the wording "Main sponsor" / "powered by Deaneasy" (the old site used "Powered by").
  - **EvoData:** a logo and URL, if it should appear as more than a text credit.
- **EvoData:** is there an online live-timing or results page to link to?
- **Historical archive (2016–2025):** results, champions, photos. This would enable an "Albo d'oro" section; no page exists yet so as not to leave it empty.
- **Logo in vector format** (SVG/AI/PDF). The current PNG has a dark halo and is low resolution.
- **English:** the regulations are only summarised in English (and marked unofficial). An official translation would be needed to publish one.

## C. Photo brief

Real photos only. Minimum 2400 px on the long side, with the photographer credit and permission to publish. Each placeholder on the site shows its ID.

| ID | Where | Subject | Orientation |
|---|---|---|---|
| HERO (upgrade) | Home hero, OG image — currently the RD4 start photo | Rider at full speed in a special stage, Ligurian landscape readable | Landscape 3:2 and portrait 4:5 crop |
| RD1-A / RD2-A / RD3-A | Event gallery | Special-stage action at that round | Landscape |
| RD1-B / RD2-B / RD3-B | Event gallery | Paddock / start ramp | 4:3 |
| RD1-C / RD2-C / RD3-C | Event gallery | Podium & prize-giving | 4:3 |
| RD5-A/B/C | Event gallery after 13 Dec | Same as above | |
| TER-1 | Championship → territory | Trail with sea view above Sestri Levante | 16:9 |
| TER-2 | Championship → territory | Val di Vara woods | 16:9 |
| TER-3 | Championship → territory | Ridge / Alta Via dei Monti Liguri | 16:9 |
| MED-1 | Media | Action shot, landscape, cover quality | 16:9 |
| MED-2 | Media | Detail: number plate, chip, course tape | 3:4 |
| MED-3 | Media | Podium | 3:4 |

How to add a photo:

1. Put the file in `src/assets/photos/`.
2. Reference it in the event JSON (`gallery: [{ "src": "../../assets/photos/x.jpg", "alt": { "it": "…" } }]`) or replace the `PhotoSlot` in the view.
3. Astro generates AVIF/WebP automatically.

### Retouched photos

`rd4-varese-start-rider.jpg` and `rd4-varese-start-ramp.jpg` were **retouched**: the start-arch backdrop printed the outdated 6-round calendar, so those rows were blurred to avoid showing wrong dates. The unretouched originals are kept outside the repo. Please confirm this is acceptable, or supply alternative shots.
