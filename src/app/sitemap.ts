import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { CONTENT_UPDATED } from "@/lib/site-config";
import { audiences } from "@/lib/marketing/audiences";
import { useCases } from "@/lib/marketing/use-cases";
import { guides } from "@/lib/marketing/guides";

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(CONTENT_UPDATED);
  const entry = (path: string, priority: number, changeFrequency: Entry["changeFrequency"], lastModified = updated): Entry => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    entry("/try", 0.9, "monthly"),
    entry("/how-it-works", 0.8, "monthly"),
    entry("/pricing", 0.7, "monthly"),
    ...audiences.map((a) => entry(`/for/${a.slug}`, 0.8, "monthly")),
    ...useCases.map((u) => entry(`/use-cases/${u.slug}`, 0.8, "monthly")),
    entry("/guides", 0.6, "weekly"),
    ...guides.map((g) => entry(`/guides/${g.slug}`, 0.6, "monthly", new Date(g.updated))),
    entry("/signup", 0.6, "yearly"),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
  ];
}
