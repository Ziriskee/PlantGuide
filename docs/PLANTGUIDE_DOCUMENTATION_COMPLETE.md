# Plantguide Project Documentation — Complete
Last updated: 2026-12-03
Status: Active development — 33 plants, 9 categories, Nigerian-first scope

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
10. [Plant Page Content Rules](#10-plant-page-content-rules)
11. [Plain-Language Standard](#11-plain-language-standard)
12. [Design System](#12-design-system)
13. [Accessibility](#13-accessibility)
14. [Commands](#14-commands)
15. [Adding More Plants](#15-adding-more-plants)
16. [Testing and Verification](#16-testing-and-verification)
17. [Pending Items](#17-pending-items)
18. [Key Decisions Log](#18-key-decisions-log)
19. [Known Issues](#19-known-issues)


---
## 1. Executive Summary
Plantguide is a Next.js field guide for growing food and herbs in real
conditions.

> Know the plant before you plant it.

Each plant page explains how to grow it, what it gives, what can go wrong,
which plants grow well beside it, which should not, and traditional use where
recorded — labelled and never framed as treatment.

The site is Nigerian-first. It must be easy to read, easy to trust, dark by
default, switchable to light from the navbar, and written so a beginner can
follow it.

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
| Nigerian-first | Staples (ugu, ewedu, egusi, cassava, yam) sit beside tomato and maize. |

---

## 3. Tech Stack
| Layer | Tool | Purpose |
|---|---|---|
| Frontend | Next.js 16 App Router | Routes and pages |
| UI | React 19 + TSX | Components |
| Styling | Tailwind v4 | Design tokens |
| Plant data | TypeScript files in `lib/plants/` | Canonical reader records |
| State data | TypeScript in `lib/states/` | 36 states + FCT |
| Category data | TypeScript in `lib/categories.ts` | 9 categories + legacy map |
| Validation | `assertPlants()` in `lib/plants/index.ts` | Completeness gate at import |
| CI | GitHub Actions | Typecheck + build on every PR |

---

## 4. Project Folder Structure
| Path | Purpose |
|---|---|
| `app/` | Routes and layouts |
| `app/layout.tsx` | Fonts, metadata, theme pre-paint script, scroll reset |
| `app/page.tsx` | Landing: hero pager, coverage, combining, stance |
| `app/about/page.tsx` | How the guide is written, variety labels, state-note limits |
| `app/corrections/page.tsx` | Public correction log |
| `app/learn/page.tsx` | How to read a plant page |
| `app/plants/page.tsx` | Full index with search, category + climate filters |
| `app/plants/[slug]/page.tsx` | Plant page |
| `app/states/page.tsx` | 36 states + FCT grouped into six agro zones |
| `app/states/[slug]/page.tsx` | State detail: climate, soil, window, water, crops |
| `app/sitemap.ts` | Generated sitemap for all routes |
| `app/error.tsx` | Route-level error boundary |
| `app/not-found.tsx` | 404 page |
| `app/globals.css` | Design tokens, theme, reveal, grain |
| `components/` | UI, one component per file |
| `components/scroll-reset.tsx` | Resets scroll to top on every route change |
| `components/plant-image.tsx` | Image with skeleton + error states, centralised alt fallback |
| `components/plant-state-chip.tsx` | State chip linking to `/states/[slug]` |
| `lib/plants/` | Canonical plant records, one file per plant |
| `lib/plants/index.ts` | Only plant export surface. Completeness gate runs here. |
| `lib/plants/types.ts` | Plant, PlantImage, PlantVariety, Pairing types |
| `lib/states/` | Nigerian states dataset, agro zones, lookup helpers |
| `lib/categories.ts` | 9 categories + legacy category-to-slug map |
| `lib/random.ts` | Date-seeded shuffle for the hero pager |
| `lib/site.ts` | `siteUrl` constant for sitemap + OG |
| `lib/cn.ts` | Class-name joiner |
| `public/images/plants/<slug>/` | Local JPG galleries, 1–6 per plant |
| `docs/` | Product, editorial, and skill documentation |

---

## 5. User Types
### Reader
Find a plant, read growing steps without confusing words, see what can go
wrong, see neighbours, switch theme, see when the page was reviewed, and
report an error.

### Editor
Add a TypeScript plant record, keep language plain, keep traditional use
separate, set `reviewedAt`.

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
| Scroll resets on navigation | Every route change starts at the top of the page. |
| Images are src-only in records | Alt is generated centrally from the plant name. |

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
| `/` | Landing: hero pager (daily seeded shuffle across the full index), index invite, coverage, combining, stance. Single search surface is `/plants` | Built |
| `/plants` | Browse, search, category and climate filters | Built |
| `/plants/[slug]` | Plant page | Built |
| `/states` | 36 states + FCT grouped into six agro zones | Built |
| `/states/[slug]` | State detail: climate, soil, planting window, water, crops | Built |
| `/about` | How the guide is written, variety labels, state-note limits, who is behind it | Built |
| `/corrections` | Public correction log and how to report an error | Built |
| `/learn` | How to read a plant page | Built |
| `/sitemap.xml` | Auto-generated sitemap of all routes | Built |
| `/learn/words` | Deferred. Explain terms inline first. | Later |

Unknown slugs call `notFound()`. Slugs are never used to read files.

---

## 9. Plant Data Model
Reader records use the `Plant` type in `lib/plants/types.ts`.

Required on every plant: `slug`, `name`, `latin`, `family`, `category`,
`zones`, `difficulty`, `lifecycle`, `featured`, `blurb`, `facts`, `growing`,
`benefits`, `cautions`, `companions`, `avoid`, `traditional` (object or
`null`), `reviewedAt` (ISO date `YYYY-MM-DD`).

Optional fields:
- `images?: PlantImage[]` — ordered gallery; `images[0]` is the lead image on cards and pages. Shape is `{ src: string }` only; alt is generated centrally.
- `states?: string[]` — Nigerian state slugs recording the crop as reliably growable.
- `varieties?: PlantVariety[]` — named varieties, typed `NASC-released` / `Landrace` / `Introduced`, each with a source. No invented names.
- `nigeriaNote?: string` — one honest line on where the plant fits in Nigeria. Plants with no Nigerian coverage say so instead of padding.

`Pairing.plant` is a display label. If it exactly matches another plant's
`name`, the plant page links it. Compound labels stay plain text.

### Completeness gate
`assertPlants()` runs at import time in `lib/plants/index.ts`. It fails the
build if any record has:
- Missing or duplicate slug
- Missing or duplicate name
- Empty required field
- Unknown category (not in the legacy map)
- Unknown state slug
- Invalid `reviewedAt` (not a real past ISO date)
- Empty `growing`, `benefits`, `cautions`, `companions`, or `avoid`
- Malformed `traditional` block
- Malformed `varieties` entry (missing type or source)
- Image `src` that does not start with `/`

---

## 10. Plant Page Content Rules
Order on every plant page:
1. Facts (light, water, soil, spacing, harvest, habit)
2. Where it fits in Nigeria (state chips + nigeriaNote)
3. Varieties you can plant
4. How to grow it
5. What it gives
6. Effects and cautions
7. Good neighbours
8. Bad neighbours
9. Traditional use (if any)
10. Review date and corrections invite

Traditional use must be labelled, visually separate, recorded practice, and
explicitly not treatment advice.

---

## 11. Plain-Language Standard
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

## 12. Design System
Colours, fonts, and easing live in the `@theme` block of `app/globals.css`.
Components use token names (`bg-paper`, `text-ink`, `text-clay`, `bg-moss`),
not raw hex.

Avoid glassmorphism-as-brand, gradient text, emoji-as-icons, and sales-sheet
layouts. The existing navbar blur is a functional overlay, not a motif to
copy onto every card.

---

## 13. Accessibility
Keyboard reach, visible focus, labelled controls, `aria-live` on search
counts, no information by colour alone, reduced motion respected.
`scroll-reset.tsx` ensures every route change starts at the top, which is
also an accessibility requirement for screen-reader and keyboard users.

---

## 14. Commands
```powershell
npm install
npm run dev
npm run build
npm run typecheck
```

CI runs typecheck and build on every pull request.

---

## 15. Adding More Plants
1. Add `lib/plants/<slug>.ts` exporting a `Plant`.
2. Register it in `lib/plants/index.ts` (import + array entry).
3. Drop 1–6 images into `public/images/plants/<slug>/` named `1.jpg` ... `6.jpg`.
4. Run `npm run typecheck` and `npm run build`.
5. Check the plant page, search, companion links, and language.

The completeness gate will reject the build if any field is missing or any
state slug is unknown.

---

## 16. Testing and Verification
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
| Completeness assert | Duplicate slug or empty section fails the build |
| `/states` | 37 cards grouped in six zones |
| `/states/[slug]` | Climate, soil, planting window, water + crops that grow there |
| Plant varieties | NASC-released / Landrace / Introduced badge + source line |
| Plant with no Nigerian coverage | Honest note, no empty chip row (e.g. lavender) |
| Plant images | Skeleton while loading; error card with retry on failure |
| Hero pager | Rotates through the full index; pauses on hover; static under reduced motion |
| Route navigation | Every page starts at the top (scroll reset) |
| Inline SVG grep | `Get-ChildItem -Recurse -Include *.tsx app,components \| Select-String "<svg"` returns zero |
| CI | Typecheck + build |

---

## 17. Pending Items
| Item | Notes |
|---|---|
| More plants in reviewed batches of five | Next candidates: waterleaf variants, ugba/ukwa, uziza, garden-egg variants, additional leafy greens |
| URL-scheme hardening in the validator | Reject `javascript:`, `data:`, `file:` in image `src` |
| Python unit tests for the validator | Later |
| Farmer interviews | Only with consent; never invent quotes |
| CDN migration for images | Trigger: >200 images or >50 MB in `public/images` |
| `/learn/words` glossary | Deferred; explain terms inline first |
| Open Graph images per plant | Later |

Done and no longer pending: theme toggle in the navbar, `/plants`,
`/plants/[slug]`, `/about`, `/corrections`, `/learn`, `/states`,
`/states/[slug]`, `/sitemap.xml`, CI, plain-language pass, varieties + state
chips on plant pages, category grouping + filters, single search surface on
`/plants`, hero crossfade pager from the full index, local plant images with
loading/error states, lucide-react icon migration (verified: zero inline
SVGs), `app/error.tsx` + `app/not-found.tsx`, UI State Playbook (empty,
loading, error, no-results, slow-network adopted), scroll-reset on route
change, all nine categories (herbs, leafy vegetables, fruiting vegetables,
cereals & grains, roots & tubers, fruits & trees, bulb vegetables, legumes,
spices & aromatics).

---

## 18. Key Decisions Log
| Decision | Reason |
|---|---|
| Dark default | Product identity |
| Canonical reader data in `lib/plants/index.ts` | Prevents a duplicate module |
| Traditional use is its own type | Stops it becoming a "benefit" |
| No invented citations | Trust is the product |
| No market or yield promises on the site | The guide is not a sales sheet |
| CI runs typecheck + build | Local honour system is not a gate |
| Nigerian-first scope, global later | Depth in one country before breadth; expand country by country |
| One search surface on `/plants` | Two search areas split one job; home points to `/plants` |
| Local images, CDN deferred | Full control, offline, free until ~200 images or ~50 MB |
| lucide-react, no inline SVGs | Consistent stroke, tree-shakable, typed |
| Hero pager with daily seeded shuffle | Hydration-safe, no setState-in-effect, every plant gets hero exposure |
| UI State Playbook: adopt 5 of 10 | Empty, loading, error, no-results, slow-network are reachable; the rest are deferred with named triggers |
| Spices & aromatics as separate category | Rhizomes like ginger/turmeric are distinct from herbs and roots |
| Legumes as separate category | Nitrogen-fixing pulses have unique agronomy and storage needs |
| Fruits & trees for perennial crops | Plantain, ogbono, locust bean are long-cycle tree/herb crops, not annual veggies |
| Bulb vegetables for alliums | Onion shares specific curing/storage rules unlike root tubers |
| Scroll reset on every route change | Client-side nav preserves scroll by default; explicit reset prevents mid-page starts |
| Images are src-only in records | Alt is generated centrally from the plant name; avoids 198 duplicate alt strings |
| About page uses derived counts | `plantCount`, `categoryCount`, `stateCount`, `varietyCount` are computed from records, not typed by hand |
| Single peppers page with four variety blocks | Peppers share soil/water/pest profiles; separating them duplicates growing advice |

---

## 19. Known Issues
| Issue | Impact | Fix direction |
|---|---|---|
| Index is 33 plants across 9 categories | Coverage is broad but depth per crop varies | Continue batches of 5 with honest variety/state data |
| State planting windows are indicative | Sowing dates drift year to year | Pages already say to check the current NiMet forecast |
| Some plant records have no traditional-use block | By design; no invented claims | Add only when there is a recorded practice |
| Some plants have no state coverage yet | Honest gap, not a padded row | Add states only when the crop is reliably grown there |
| Lavender has no reliable Nigerian coverage | Recorded honestly as a container experiment | Keep the honest note; do not pad |
```

---

