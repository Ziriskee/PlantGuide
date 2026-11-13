# Plantguide Project Documentation — Complete

Last updated: 2026-11-13
Status: Active development — 33 plants, 9 categories, 37 state pages. This revision realigns the doc with what is actually built.

This is the product specification. The skill stack for building and reviewing
code lives in `docs/CODE_BUILDER.md`. Editorial claim rules live in
`docs/EDITORIAL-STANDARD.md`.

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Goals](#2-product-goals)
3. [Tech Stack](#3-tech-stack)
4. [Project Folder Structure](#4-project-folder-structure)
5. [User Types](#5-user-types)
6. [Key Product Rules](#6-key-product-rules)
7. [Theme System](#7-theme-system)
8. [Routes](#8-routes)
9. [Plant Data Model](#9-plant-data-model)
10. [Two Data Layers](#10-two-data-layers)
11. [Plant Page Content Rules](#11-plant-page-content-rules)
12. [Plain-Language Standard](#12-plain-language-standard)
13. [Python Sourcing Layer](#13-python-sourcing-layer)
14. [Design System](#14-design-system)
15. [Accessibility](#15-accessibility)
16. [Commands](#16-commands)
17. [Adding More Plants Later](#17-adding-more-plants-later)
18. [Testing and Verification](#18-testing-and-verification)
19. [Pending Items](#19-pending-items)
20. [Key Decisions Log](#20-key-decisions-log)
21. [Known Issues](#21-known-issues)

---

## 1. Executive Summary

Plantguide is a Next.js field guide for growing food and herbs in real
conditions.

> Know the plant before you plant it.

Each plant page explains how to grow it, what it gives, what can go wrong,
which plants grow well beside it, which should not, and traditional use where
recorded — labelled and never framed as treatment.

The site is global. It must be easy to read, easy to trust, dark by default,
switchable to light from the navbar, and written so a beginner can follow it.

---

## 2. Product Goals

| Goal | Meaning |
|---|---|
| Teach growing, not selling | No market prices, no income promises, no yield hype. |
| Build trust | No invented citations. No fake sources. |
| Keep advice clear | Separate growing advice from traditional use. |
| Protect the reader | Traditional use is never medical advice. |
| Use simple language | Explain or replace words that confuse beginners. |
| Support future growth | New plants are data, not new page templates. |

---

## 3. Tech Stack

| Layer | Tool | Purpose |
|---|---|---|
| Frontend | Next.js App Router | Routes and pages |
| UI | React + TSX | Components |
| Styling | Tailwind v4 | Design tokens |
| Reader data | TypeScript files in `lib/plants/` | Canonical plant pages |
| Editor data | JSON in `data/crops/` | Sourced Nigerian crop records |
| Validation | `scripts/validate_crops.py` | Provenance and safety gate |
| CI | GitHub Actions | Validate, typecheck, build on every PR |

---

## 4. Project Folder Structure

| Path | Purpose |
|---|---|
| `app/` | Routes and layouts |
| `app/layout.tsx` | Fonts, metadata, theme pre-paint script |
| `app/page.tsx` | Landing page |
| `app/states/page.tsx` | Nigerian states index, grouped by agro zone |
| `app/states/[slug]/page.tsx` | State detail: climate, soil, window, crops that grow there |
| `app/plants/page.tsx` | Full index |
| `app/plants/[slug]/page.tsx` | Plant page |
| `app/globals.css` | Design tokens |
| `components/` | UI, one component per file |
| `lib/plants/` | Canonical reader records |
| `lib/plants/index.ts` | Only plant export surface. Do not add `lib/plants.ts`. |
| `lib/states/`|Nigerian states dataset (36 + FCT), agro zones, lookup helpers|
| `lib/categories.ts`|Plant categories and legacy-category mapping|
| `lib/random.ts`|Date-seeded shuffle for the hero pager|
| `lib/site.ts`|Canonical site origin for metadata and the sitemap (`NEXT_PUBLIC_SITE_URL`)|
| `app/sitemap.ts`, `app/opengraph-image.tsx`|Generated sitemap and shared social card|
| `public/images/plants/<slug>/`|Local JPG galleries, 6 per plant. Target ≤200 KB per file; leads may run a little over|
| `app/error.tsx, app/not-found.tsx`|Route error and 404 states|
| `data/crops/` | Editor JSON; `validate_crops.py` is the gate |
| `scripts/` | Python validation and HTML generation |
| `docs/` | Product, editorial, and skill documentation |

---

## 5. User Types

### Reader

Find a plant, read growing steps without confusing words, see what can go
wrong, see neighbours, switch theme, see when the page was reviewed, and
report an error.

### Editor

Add a TypeScript plant record, keep language plain, keep traditional use
separate, set `reviewedAt`. For high-risk Nigerian crops, also maintain JSON
in `data/crops/` and keep the reader record from drifting.

### Developer

Type safety through `lib/plants/index.ts`, CI on every PR, no duplicate plant
modules.

---

## 6. Key Product Rules

| Rule | Explanation |
|---|---|
| Dark mode is default | First visit is dark. |
| Light mode is optional | Navbar icon. |
| No medical advice | Traditional use is recorded practice. |
| No invented citations | If there is no source, say so. |
| No market figures | No prices, income, or yield promises on the site. |
| Companions stay horticulture | Mixing plants as traditional use is a different block. |
| Plain language first | Write for a careful beginner. |
| One canonical reader source | `lib/plants/index.ts` only. |
| Reviewed content | Each plant page shows its own review date. |
| JSON is not a second site | Crop JSON feeds the editorial process and CI validation; the site never reads it. |

---

## 7. Theme System

| Setting | Value |
|---|---|
| Default | Dark (`data-theme="dark"` on `<html>`) |
| Light | `data-theme="light"` |
| Storage | `localStorage` key `plantguide-theme` |
| Toggle | `ThemeToggle` in `SiteNav` |
| Flash prevention | Inline script in `app/layout.tsx` |

---

## 8. Routes

| Route | Purpose | Status |
|---|---|---|
| `/`|Landing: hero pager (daily seeded shuffle across the full index), index invite, coverage, combining, stance. Single search surface is /plants|Built|
| `/plants` | Browse, search, category filters and climate filter chips (Tropical/Subtropical/Temperate/Mediterranean/Arid/Highland); climate matches via search text | Built |
| `/plants/[slug]` | Plant page | Built |
| `/states`|36 states + FCT grouped into six agro zones|Built|
| `/states/[slug]`|State detail: climate, soil, planting window, water, crops|Built|
| `/about`|What the guide is, how entries are written, honest source note, contact block|Built|
| `/sitemap.xml`|All 71 routes; plant entries carry their review date as lastModified|Built|

Unknown slugs call `notFound()`. Slugs are never used to read files.

---

## 9. Plant Data Model

Reader records use the `Plant` type in `lib/plants/types.ts`.

Required on every plant: `slug`, `name`, `latin`, `family`, `category`,
`zones`, `difficulty`, `lifecycle`, `featured`, `blurb`, `facts`, `growing`,
`benefits`, `cautions`, `companions`, `avoid`, `traditional` (object or
`null`), `reviewedAt` (ISO date `YYYY-MM-DD`).

`Pairing.plant` is a display label. When it exactly matches another plant's
`name` (case-insensitive), the plant page links it. Compound labels stay
plain text. When writing new records, use the entry's exact name as the
label (write "Sweet basil", not "Basil") so the link lights up; labels
that rename a plant mid-sentence should be rewritten to match.

Optional fields (media + Nigerian layer):
- `images?: PlantImage[]` — ordered gallery; `images[0]` is the lead image on cards and pages. Each image may carry `alt`; when it does not, the UI falls back to `"<Plant name> (<Latin>)"`, so no image ships unlabelled and editors can add specific descriptions per photo later.
- `states?: string[]` — state slugs recording the crop as reliably growable.
- `varieties?: PlantVariety[]` — named varieties, typed `NASC-released` / `Landrace` / `Introduced`, each with a source. No invented names.
- `nigeriaNote?: string` — one honest line on where the plant fits in Nigeria. Plants with no Nigerian coverage say so instead of padding.

---

## 10. Two Data Layers

| Layer | Path | Audience | Gate |
|---|---|---|---|
| Reader | `lib/plants/*.ts` | Site | TypeScript + completeness assert at import |
| Editor | `data/crops/*.json` | Editorial / CI | `scripts/validate_crops.py` |

The site never reads `web/*.html`. Those files are the generated reference
pages for the sourcing workflow.

**Ugu pilot.** `data/crops/ugu.json` maps to slug `fluted-pumpkin`. The site
does not read `data/crops/` at runtime — the JSON records exist for the
editorial process, and `scripts/validate_crops.py` is their only consumer.
Do not invent source chips for plants that have no JSON record.

Do not put naira figures, income, or yield promises from the JSON onto the
site.

---

## 11. Plant Page Content Rules

Order: facts, varieties (if any), how to grow, what it gives, cautions, good
neighbours, bad neighbours, traditional use (if any), review line.

Traditional use must be labelled, visually separate, recorded practice, and
explicitly not treatment advice.

---

## 12. Plain-Language Standard

Short sentences. Common words. Explain a technical term the first time it
appears. Keep safety warnings sharp. Keep Latin names.

| Term | Explain as |
|---|---|
| silking | when the silk threads appear on the maize ear |
| frost | weather cold enough to freeze and kill tender plants |
| side dressing | adding fertiliser near the plant while it is growing |
| harden off | slowly prepare indoor seedlings for outdoor weather |
| bolt | flower and set seed too early, which spoils a leaf crop |
| dioecious | male and female flowers on separate plants |

---

## 13. Python Sourcing Layer

`scripts/validate_crops.py` is the authoritative JSON gate. Numeric claims
need `sourceIds`. Banned actives appear only as warnings. Farmer practices
need consent. Review dates must be current. Every record needs `openQuestions`.

Regenerate HTML with `python scripts/build_page.py`. Never hand-edit `web/`.

---

## 14. Design System

Colours, fonts, and easing live in the `@theme` block of `app/globals.css`.
Components use token names (`bg-paper`, `text-ink`, `text-clay`, `bg-moss`),
not raw hex.

Avoid glassmorphism-as-brand, gradient text, emoji-as-icons, and sales-sheet
layouts. The existing navbar blur is a functional overlay, not a motif to
copy onto every card.

---

## 15. Accessibility

Keyboard reach, visible focus, labelled controls, `aria-live` on search
counts, no information by colour alone, reduced motion respected.

---

## 16. Commands

```powershell
npm install
npm run dev
npm run build
npm run typecheck
python scripts\validate_crops.py
python scripts\build_page.py
python scripts\audit_crops.py
```

CI runs validate, typecheck, and build on every pull request.

---

## 17. Adding More Plants Later

1. Add `lib/plants/<slug>.ts` exporting a `Plant`.
2. Register it in `lib/plants/index.ts`.
3. If it is a sourced Nigerian crop, also add `data/crops/<id>.json` and keep
   facts aligned. The site never reads the JSON; `validate_crops.py` is its
   only consumer.
4. Run typecheck, validator, and build.
5. Check the plant page, search, companion links, and language.

---

## 18. Testing and Verification

| Check | Expected |
|---|---|
| First visit | Dark mode |
| Theme toggle | Light persists across reload |
| Search by name / category / climate | Results update |
| XSS in search | Plain text |
| Empty results | Friendly empty state |
| Valid slug | Plant page |
| Invalid slug | 404 |
| Traditional use | Only when present; not medical advice |
| Completeness assert | Duplicate slug, empty required section, unmapped category, unresolvable state slug, or bad `reviewedAt` fails the build |
| /states|37 cards grouped in six zones|
| /states/[slug]|Climate, soil, planting window, water + crops that grow there|
| Plant varieties|NASC-released / Landrace / Introduced label beside the name, description below, Source line under it. Section hidden entirely when a plant has no varieties |
| Plant with no Nigerian coverage|Honest note, no empty chip row (e.g. lavender)|
| Plant images|Skeleton while loading; error card with retry on failure; every image has alt text (record `alt`, or the plant-name fallback) |
| Hero pager|Rotates through the full index; pauses on hover; static under reduced motion|
| Inline SVG grep|Get-ChildItem -Recurse -Include *.tsx app,components \| Select-String "<svg"  returns zero|
| CI | Validator, typecheck, build |
| Route navigation | Page loads at top (scroll position reset via `components/scroll-reset.tsx`) |


---

## 19. Pending Items

| Item|Notes|
| ---|---|
| More plants in reviewed batches|Done this batch: cocoyam, tiger nut, African locust bean (dawadawa/iru recorded as one entry with the tree), Roselle (Zobo). Next candidates: moringa, acha (fonio), sesame (beniseed), groundnut|
| Image weight|Fluted-pumpkin and rosemary leads compressed (4.6 MB → 387 KB; AVIF mislabel → 301 KB real JPEG). Remaining files sit near or under the 200 KB target|
| URL-scheme hardening in the validator|Reject javascript:, data:, file:|
| Python unit tests for the validator|Later|
| Per-route Open Graph images|Root card covers every route; per-plant cards are later|
| Farmer interviews|Only with consent; never invent quotes|
| GRO 112-crop migration|Batches of 10, worst-sourced first, after the pilot plants hold|
| CDN migration for images|Trigger: >200 images or >50 MB in public/images|
Done and no longer pending: theme toggle in the navbar, `/plants`,
`/plants/[slug]`, plain-language pass (all initial plants), `/states` +
`/states/[slug]`,
state chips on plant pages, variety rendering on plant pages, category grouping + filters,
climate filter chips on `/plants`,
plant batch: cocoyam, tiger nut, African locust bean (dawadawa/iru as one merged entry), Roselle (Zobo),
`/about` (with contact block awaiting details),
sitemap.xml and a generated Open Graph card (`app/opengraph-image.tsx`; `NEXT_PUBLIC_SITE_URL` must be set at deploy),
alt-text fallback on every image (record `alt` or plant-name default),
CI (`.github/workflows/ci.yml`: validate, typecheck, build),
single search surface on `/plants`, hero crossfade pager from the full index,
local plant images with loading/error states, lucide-react icon migration
(verified: zero inline SVGs), `app/error.tsx` + `app/not-found.tsx`,
UI State Playbook (empty, loading, error, no-results, slow-network adopted),
scroll-reset on route change, spices & aromatics category, legumes category,
fruits & trees category, bulb vegetables category, roots & tubers expansion,
Nigerian kitchen staples batch (waterleaf, scent leaf, garden egg, plantain, bitter leaf).

---

## 20. Key Decisions Log

| Decision | Reason |
|---|---|
| Dark default | Product identity |
| Canonical reader data in `lib/plants/index.ts` | Prevents a duplicate module |
| JSON is editor/provenance, not a second frontend | Stops ugu drift without rewriting every plant |
| Traditional use is its own type | Stops it becoming a “benefit” |
| No invented citations | Trust is the product |
| No market or yield promises on the site | The guide is not a sales sheet |
| CI runs the Python validator | Local honour system is not a gate |
| Nigerian-first scope, global later|Depth in one country before breadth; expand country by country|
| One search surface on  /plants|Two search areas split one job; home points to /plants|
| Local images, CDN deferred|Full control, offline, free until ~200 images or ~50 MB|
| lucide-react, no inline SVGs|Consistent stroke, tree-shakable, typed|
| Hero pager with daily seeded shuffle|Hydration-safe, no setState-in-effect, every plant gets hero exposure|
| UI State Playbook: adopt 5 of 10|Empty, loading, error, no-results, slow-network are reachable; the rest are deferred with named triggers|
| Spices & aromatics as separate category|Rhizomes like ginger/turmeric are distinct from herbs and roots|
| Legumes as separate category|Nitrogen-fixing pulses have unique agronomy and storage needs|
| Fruits & trees for perennial crops|Plantain and ogbono are long-cycle tree/herb crops, not annual veggies|
| Bulb vegetables for alliums|Onion/garlic share specific curing/storage rules unlike root tubers|
| Scroll reset on every route change|Client-side nav preserves scroll by default; explicit reset prevents mid-page starts|

---

## 21. Known Issues

| Issue | Impact | Fix direction |
|---|---|---|
| Crop JSON exists only for ugu|Source chips appear nowhere on the site; the JSON is an editorial layer, validated by CI|Add JSON records only when real sources exist; they are never read by the site|
| State planting windows are indicative|Sowing dates drift year to year|Pages already say to check the current NiMet forecast. The NiMet/FAO/NAERLS attribution now states plainly that the summaries are not independently verified; upgrade to sourced records per state only when the original documents are actually checked|
| Index is 33 plants across 9 categories | Coverage is broad but depth per crop varies | Continue reviewed batches with honest variety/state data |
