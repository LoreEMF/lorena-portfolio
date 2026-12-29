import type { MetadataRoute } from "next";
import { projects } from "@/content/portfolio";
import { getSiteUrl, navigation } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  if (!site) return [];
  return [
    ...navigation.map(({ href }) => ({
      url: new URL(href, site).href,
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : 0.8,
    })),
    ...projects.map(({ slug }) => ({
      url: new URL(`/projects/${slug}`, site).href,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
