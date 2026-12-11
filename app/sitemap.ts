import type { MetadataRoute } from "next";
import { names } from "@/lib/names";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/hakkinda/`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/kaynakca/`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];

  const namePages: MetadataRoute.Sitemap = names.map((entry) => ({
    url: `${site.url}/isim/${entry.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...namePages];
}
