import type { MetadataRoute } from "next";
import { getProjects, getServices } from "@/lib/site/site-content";
import { absolute } from "@/lib/site/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, services] = await Promise.all([getProjects(), getServices()]);
  const date = (value?: string) => (value ? new Date(value) : undefined);
  return [
    { url: absolute("/"), changeFrequency: "weekly", priority: 1 },
    { url: absolute("/case-studies"), changeFrequency: "weekly", priority: 0.8 },
    ...services.map((s) => ({
      url: absolute(`/services/${s.slug}`),
      lastModified: date(s.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projects.map((p) => ({
      url: absolute(`/projects/${p.slug}`),
      lastModified: date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
