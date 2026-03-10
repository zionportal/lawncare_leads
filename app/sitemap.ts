import type { MetadataRoute } from "next";
import { locationSlugs } from "@/lib/locationPages";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.lawncareservicesnearyou.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const baseRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${siteUrl}/areas-served`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9
    }
  ];

  const locationRoutes: MetadataRoute.Sitemap = locationSlugs.map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8
  }));

  return [...baseRoutes, ...locationRoutes];
}
