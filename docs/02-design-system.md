# 02 — Design system: "Ardesia & Oro"

The visual identity comes from three things already present in EWT's world:

- **Ardesia (slate).** The near-black stone of the Ligurian valleys and the dark backdrop of the start arch.
- **Oro (gold).** The gold of the EWT logo and race plates.
- **Calce (lime-wash).** The warm off-white of Ligurian village walls.

The result is a premium-sport, editorial look with race-day aggression (condensed type, number plates, hazard tape, chamfered corners). It avoids gradients, glassmorphism and SaaS card grids.

All tokens live in `src/styles/global.css` (`@theme`, Tailwind 4).

## Colour

| Token | Hex | Use |
|---|---|---|
| `ink` | #0d0f11 | Primary dark surface, body text on light surfaces |
| `slate` / `slate-2` | #16191d / #20252a | Raised dark surfaces, hover |
| `rule` | #2e343a | Dividers on dark surfaces |
| `calce` / `calce-2` | #efebe4 / #e3ddd2 | Light sections |
| `paper` | #f8f6f2 | Reading surfaces (regulations, FAQ, news) |
| `snow` | #f4f2ee | Text on dark surfaces |
| `mist` | #9aa0a6 | Secondary text on dark surfaces |
| `graphite` | #565b61 | Secondary text on light surfaces |
| `oro` / `oro-hi` | #f2b124 / #ffc94d | Accent, primary CTA, plates (on dark surfaces only for text) |
| `oro-deep` | #8a5d00 | Gold for **text on light surfaces** (AA) |
| `ruggine` | #c4472a | Status: "new date", alerts |

All text pairings were checked for WCAG AA. In particular, never use `oro` text on light surfaces; use `oro-deep`. `SectionHead` takes `tone="light"` for this.

## Typography

- **Archivo Variable** (self-hosted, `wdth` axis 62–125).
  - `.display`: width 62%, weight 850, uppercase. Used for headlines and race names.
  - `.display-xl/lg/md/sm` give fluid sizes.
  - `.heading` is the medium-width version for sub-headings.
- **IBM Plex Mono 500**. Used for `.label` (tracked uppercase kickers), `.data` (times, distances, IDs, codes) and anything that reads like a timing sheet.
- Body text uses Archivo at its normal width. `.lede` is for intro paragraphs.

## Shape & motifs

- **Chamfer** (`.chamfer`, `.chamfer-both`, `--cut`). One clipped corner, borrowed from race plates and number boards. Used on buttons, cards and photos.
- **RoundPlate.** The round number styled as a handlebar plate (`RD 05`), in gold, dark, light or outline tones.
- **TapeBand.** Diagonal hazard-tape marquee, used once per page at most. It respects `prefers-reduced-motion`.
- **Topo.** A generated contour-line texture (`scripts/generate-topo.mjs`) behind dark heroes.
- **SeasonProfile.** The season drawn as a ridge-line elevation profile with a marker for each round.

## Components (`src/components/`)

| Component | Purpose |
|---|---|
| `Header` / `Footer` | Sticky header. Native `<dialog>` mobile menu, language switch, a timed "Iscriviti" CTA. |
| `PageHero` | Breadcrumbs (plus BreadcrumbList JSON-LD), kicker, title, lede, slots |
| `SectionHead` | Index number, kicker, title, optional action link |
| `NextRaceCard` | Next race: countdown, date, entry deadline, ENDU CTA. Falls back to "season over". |
| `EventRow` | Calendar row |
| `Podium` | Top 3 from official results |
| `DocList` | PDF, external and form links with type icons |
| `sponsors/MainSponsor` | Main sponsor: `feature` / `strip` / `lockup` |
| `sponsors/PartnerGroup`, `sponsors/SponsorSection` | Partner tiers and service providers |
| `sponsors/FooterSponsors` | Permanent footer recognition |
| `PhotoSlot` | **Visible placeholder** for a missing real photo, with ID and brief (see `04-content-requests.md`) |
| `Icon` | Inline SVG icon set |

## Sponsor system

All sponsor data lives in one file: `src/content/sponsors.json`. The schema is in `src/content.config.ts` and the helpers in `src/lib/sponsors.ts`. Every appearance on the site reads from that file.

**Tiers**, in order of prominence:
- `main`
- `official`
- `technical`
- `supporting`
- `sponsor` (tier not confirmed, shown as "Sponsor 2026")
- `supplier` (service role, e.g. timing; listed by name, with no logo)

A tier is only assigned when the organisers have confirmed it. Empty tiers are not rendered.

**Main sponsor placements.** Prominence is graded, so no large block repeats on every page:

| Placement | Component | Where |
|---|---|---|
| Lockup "Main sponsor \| logo" | `MainSponsor variant="lockup"` | Home hero (`size="lg"`), event key-facts card |
| Editorial feature | `MainSponsor variant="feature"` | Home (logo-led, between results and race story), sponsors page (with the real RD4 photo of the Deaneasy flag) |
| Slim strip | `MainSponsor variant="strip"` | Under the hero of Championship, Calendar, Results |
| Footer band | `FooterSponsors` | Every page: main sponsor logo, plus the partner names as text |
| Structured data | `EventView` JSON-LD | `sponsor` on every SportsEvent |

**Partners.**
- `PartnerGroup` renders a tier as a label column plus a free-flowing row of logos (deliberately not a card grid).
- `SponsorSection` stacks all tiers plus the service providers.
- `logoBox()` sizes logos for equal visual *area* per tier, so wide wordmarks and square badges carry similar weight. Only the width is set, so aspect ratios are never distorted. `visual.scale` can fine-tune a logo.

**Surface rule.** Partner logos sit only on light surfaces (`paper`/`calce`). The gold Deaneasy mark is the only logo shown on dark surfaces, which gives the main sponsor its own territory. A logo marked `visual.surface: "any"` is allowed on dark.

**Logo preparation.** Run `node scripts/clean-logo.mjs in.png out.png` to remove a flat white background with clean edges and trim the file. Use `--trim-only` for badges that have their own background (e.g. Nautilus).

## Time-sensitive UI on a static site

The pages are built statically, so content that depends on dates is also corrected in the browser:

- `data-until="<ISO instant>"` hides an element once the instant has passed (for example, ENDU buttons after the entry deadline).
- `data-from` shows an element from a given instant.
- `data-countdown="YYYY-MM-DD"` recomputes days to the race (calendar days, Europe/Rome).

A daily rebuild (see README) keeps the server-rendered state correct too.

## Motion

`.reveal` fades and lifts elements in on scroll, only when JS is active, and never under reduced motion. Hover states slide arrows and shift colour; there is no parallax and no autoplay.

## Accessibility

- Skip link, landmark structure and a single `h1` per page.
- Visible focus rings (gold).
- `lang` attributes on foreign-language links.
- Tables have captions and scoped headers.
- The axe-core audit (WCAG 2.1 AA plus best practices) reports 0 violations on all pages.
