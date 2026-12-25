import type { MetadataRoute } from "next";
import { projects } from "@/content/portfolio";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  if (!site) return [];
  return [
    { url: site.href, changeFrequency: "monthly", priority: 1 },
    ...projects.map(({ slug }) => ({
      url: new URL(`/projects/${slug}`, site).href,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
