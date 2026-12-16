import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base: MetadataRoute.Sitemap = [
    {
      url: SITE.siteUrl,
      lastModified: new Date(SITE.lastUpdated),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  if (process.env.ENABLE_FUTURE_PAGES === "true") {
    for (const slug of [
      "kite-trips",
      "prea-hub",
      "digital-studio",
      "sound-gallery",
    ]) {
      base.push({
        url: `${SITE.siteUrl}/${slug}`,
        lastModified: new Date(SITE.lastUpdated),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return base;
}
