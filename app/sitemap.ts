import type { MetadataRoute } from "next";
import { plants } from "@/lib/plants";
import { nigerianStates } from "@/lib/states";
import { siteUrl } from "@/lib/site";

/**
 * Every public route. Plant entries carry their own review date as
 * lastModified, because that is when their content actually changed; state
 * pages have no per-record date, so they ship without one rather than a
 * fake "today".
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/plants` },
    { url: `${siteUrl}/states` },
    { url: `${siteUrl}/about` },
  ];

  const plantRoutes: MetadataRoute.Sitemap = plants.map((plant) => ({
    url: `${siteUrl}/plants/${plant.slug}`,
    lastModified: plant.reviewedAt,
  }));

  const stateRoutes: MetadataRoute.Sitemap = nigerianStates.map((state) => ({
    url: `${siteUrl}/states/${state.slug}`,
  }));

  return [...staticRoutes, ...plantRoutes, ...stateRoutes];
}
