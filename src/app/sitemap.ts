import type { MetadataRoute } from "next";
import { projectPages } from "@/components/customComponents/Projects/projectPagesData";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...projectPages.map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/application-form`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
