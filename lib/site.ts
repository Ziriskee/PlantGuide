/**
 * Canonical site origin, used by metadata (Open Graph URLs) and the sitemap.
 *
 * Set NEXT_PUBLIC_SITE_URL in the deploy environment before going live —
 * the deployment checklist (docs/DEPLOYMENT-CHECKLIST.md) tracks it. The
 * localhost fallback keeps builds hermetic until a host exists; a build on
 * this machine produces a sitemap that only points at itself, which is
 * harmless but useless, so the variable is not optional in practice.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");
