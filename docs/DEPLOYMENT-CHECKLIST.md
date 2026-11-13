# Deployment Checklist — Before, During, After

Last updated: 2026-11-13
Scope: any website or app this project (or one like it) ships. Project-specific
rows are marked **Plantguide** and point at files that exist in this repo.

---

## Table of Contents

1. [Before Deployment](#1-before-deployment)
2. [During Deployment](#2-during-deployment)
3. [After Deployment](#3-after-deployment)
4. [Plantguide-Specific Gate](#4-plantguide-specific-gate)
5. [Rollback Plan (one paragraph)](#5-rollback-plan-one-paragraph)

---

## 1. Before Deployment

### 1.1 Quality gates

| # | Item | Done when |
|---|---|---|
| 1 | Build passes | `npm run build` (or equivalent) is green from a clean checkout, not just your machine |
| 2 | Typecheck/lint passes | `tsc --noEmit`, linter — no suppressions added to get green |
| 3 | Tests pass | Unit/integration/E2E where they exist; if none exist, say so in the release note |
| 4 | Data validation | **Plantguide:** `python scripts/validate_crops.py` exits 0; the completeness gate in `lib/plants/index.ts` fails nothing |
| 5 | No console errors | Production build opened in a browser: console clean on every route |
| 6 | Dead links | Every internal link resolves; every external link returns 200 |
| 7 | Dependencies audited | `npm audit` (or equivalent) reviewed; no critical/high unresolved without a written reason |

### 1.2 Content and correctness

| # | Item | Done when |
|---|---|---|
| 8 | Spelling pass on real content | Proofread the pages users will actually land on |
| 9 | No placeholder text | Search the repo for `TODO`, `FIXME`, `[Your`, `lorem` — nothing ships visible |
| 10 | Dates reviewed | **Plantguide:** every `reviewedAt` within 730 days |
| 11 | Claims sourced or flagged | **Plantguide:** sourced records carry sources; unsourced pages say so |
| 12 | Images compressed | No asset over ~200 KB unless justified; formats match extensions (the rosemary AVIF-in-JPG lesson) |
| 13 | 404 and error pages checked | `not-found.tsx` and `error.tsx` render styled, not raw |

### 1.3 SEO and metadata

| # | Item | Done when |
|---|---|---|
| 14 | Titles and descriptions | Every route has a real `<title>` and meta description (no template defaults) |
| 15 | Open Graph/Twitter cards | A shared link previews with a title, description and image |
| 16 | Sitemap and robots.txt | `sitemap.xml` generated and reachable; `robots.txt` allows what should be indexed |
| 17 | Canonical URLs | One URL per page; `www`/non-`www` decided and redirected |
| 18 | Favicon and icons | Favicon, apple-touch icon, and PWA icons if applicable |

### 1.4 Performance

| # | Item | Done when |
|---|---|---|
| 19 | Lighthouse baseline | LCP, CLS, INP measured and recorded on the three heaviest pages |
| 20 | Images optimised | Next/image (or equivalent) in use; no full-size originals shipped |
| 21 | JS budget | No route ships megabytes of client JS; heavy routes identified |
| 22 | Caching headers | Static assets cached long; HTML cached correctly for the framework |
| 23 | Reduced-motion and offline behaviour | Animations respect the OS setting; the site is usable on a slow connection |

### 1.5 Accessibility

| # | Item | Done when |
|---|---|---|
| 24 | Keyboard pass | Every interactive element reachable and usable without a mouse |
| 25 | Focus visible | Focus ring visible on dark and light themes |
| 26 | Screen-reader spot check | Landmarks, headings hierarchy, `aria-live` on dynamic counts |
| 27 | Colour contrast | Both themes pass AA for body text (token values checked, not guessed) |

### 1.6 Security and privacy

| # | Item | Done when |
|---|---|---|
| 28 | Secrets out of the repo | No keys in code or git history; `.env` gitignored; secrets live in the host's env settings |
| 29 | Security headers | CSP (even a starter policy), `X-Content-Type-Options`, `Referrer-Policy`, HTTPS enforced |
| 30 | Input safety | User input rendered as text; no `dangerouslySetInnerHTML` on untrusted data; URL schemes validated |
| 31 | Rate limiting | Any form, auth, or API endpoint has abuse protection |
| 32 | Privacy statement | If analytics or storage (e.g. localStorage) is used, the site says so |
| 33 | Admin/DB access | Default credentials changed; database not publicly reachable; backups encrypted |

### 1.7 Operations

| # | Item | Done when |
|---|---|---|
| 34 | Environments decided | Production URL known; staging/preview exists or is consciously skipped |
| 35 | Environment variables listed | Every var the app reads is documented and set in the host |
| 36 | Backups | What can be restored, from where, and how — written down, tested once |
| 37 | Rollback path | Previous build redeployable in one step |
| 38 | CI on the main branch | **Plantguide:** `.github/workflows/ci.yml` runs validate, typecheck, build on every PR |
| 39 | Deploy owner | One named person can trigger, verify, and roll back the deploy |

---

## 2. During Deployment

Work top to bottom; stop at the first red flag.

| # | Item | Notes |
|---|---|---|
| 1 | Freeze content changes | No merges while deploying except the fix being deployed |
| 2 | Deploy from CI, not a laptop | The artifact CI built is the artifact that ships |
| 3 | Run database/storage migrations first | Schema changes land before the code that needs them |
| 4 | Set environment variables | Before first boot, not after |
| 5 | DNS and TLS | Domain resolves; certificate valid; HTTP redirects to HTTPS |
| 6 | Smoke test the critical path | Home → search → detail page → state page, logged out, on a phone |
| 7 | Check the second theme | **Plantguide:** light mode on at least three pages — token inversions hide |
| 8 | Check error pages live | Visit a bad URL in production; confirm the styled 404 |
| 9 | Confirm analytics/error tracking receives events | One real visit should produce data |
| 10 | Unfreeze | Announce done; re-enable content merges |

---

## 3. After Deployment

### 3.1 First 24 hours

| # | Item | Notes |
|---|---|---|
| 1 | Monitor errors | Error tracker/console watched for the first real-traffic wave |
| 2 | Verify SEO basics live | View-source a page: title, description, canonical present |
| 3 | Submit sitemap | To Google Search Console / Bing Webmaster Tools |
| 4 | Real-device sweep | One low-end Android, one iPhone, one desktop — the pages people will use |
| 5 | Check third-party limits | Image CDN, analytics quotas, email quotas — nothing silently failing |

### 3.2 First week

| # | Item | Notes |
|---|---|---|
| 6 | Fix what real users hit | Prioritise by frequency, not by how interesting the bug is |
| 7 | Tag the release | Git tag (e.g. `v0.2.0`) + changelog entry, so rollback has a name |
| 8 | Schedule backups | Automated, and one restore rehearsed |
| 9 | Record the baseline | Performance and error metrics from day one become the regression reference |

### 3.3 Ongoing

| # | Item | Cadence |
|---|---|---|
| 10 | Dependency updates | Monthly; patch promptly, majors with a changelog read first |
| 11 | Content review | **Plantguide:** `reviewedAt` on every plant; re-review anything older than 12 months |
| 12 | Restore rehearsal | Quarterly: actually restore a backup |
| 13 | Dead-link and uptime check | Automated if possible; monthly otherwise |
| 14 | Retire stale experiments | Anything flagged "temporary" gets removed or promoted — no zombie features |

---

## 4. Plantguide-Specific Gate

Minimum that must be green before any Plantguide deploy:

```powershell
python scripts\validate_crops.py   # data provenance
npm run typecheck                  # types
npm run build                      # includes the lib/plants completeness gate
```

Plus manual checks: home, `/plants` search + empty state, one plant page in
both themes, one state page, `/about`, and a bad URL for the 404.

---

## 5. Rollback Plan (one paragraph)

Know the three things before you need them: which previous artifact is good
(the last green CI build or git tag), which command redeploys it (host CLI,
dashboard button, or `git revert` + deploy), and what user data would be lost
by rolling back (usually none for a static site; anything for a database
migration, which is why migrations ship before code). Write those three lines
in the deploy runbook for the host you choose.
