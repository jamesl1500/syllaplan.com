import { describe, expect, it } from "vitest";
import { audiences } from "./audiences";
import { useCases } from "./use-cases";
import { guides } from "./guides";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/lib/site-config";

const SUFFIX = " | Syllaplan".length;
const all = [
  ...audiences.map((x) => ({ kind: "audience", slug: x.slug, title: x.metaTitle, desc: x.metaDescription, h1: x.h1 })),
  ...useCases.map((x) => ({ kind: "use-case", slug: x.slug, title: x.metaTitle, desc: x.metaDescription, h1: x.h1 })),
  ...guides.map((x) => ({ kind: "guide", slug: x.slug, title: x.metaTitle, desc: x.metaDescription, h1: x.h1 })),
];

describe("marketing content integrity", () => {
  it("has unique slugs per section and URL-safe slugs", () => {
    for (const list of [audiences, useCases, guides]) {
      const slugs = list.map((x) => x.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("keeps titles and descriptions within search-result limits", () => {
    for (const p of all) {
      expect(p.title.length + SUFFIX, `${p.slug} title`).toBeLessThanOrEqual(65);
      expect(p.desc.length, `${p.slug} description`).toBeGreaterThanOrEqual(80);
      expect(p.desc.length, `${p.slug} description`).toBeLessThanOrEqual(165);
    }
  });

  it("has no duplicate titles, descriptions, or H1s across pages", () => {
    for (const key of ["title", "desc", "h1"] as const) {
      const vals = all.map((p) => p[key]);
      expect(new Set(vals).size, key).toBe(vals.length);
    }
  });

  it("only links related audiences that exist", () => {
    const slugs = new Set(audiences.map((a) => a.slug));
    for (const a of audiences) for (const r of a.related) expect(slugs.has(r), `${a.slug} -> ${r}`).toBe(true);
  });

  it("gives every page FAQs/steps so structured data is populated", () => {
    for (const a of audiences) expect(a.faqs.length).toBeGreaterThanOrEqual(3);
    for (const u of useCases) {
      expect(u.steps.length).toBeGreaterThanOrEqual(3);
      expect(u.faqs.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("lists every content page in the sitemap with absolute, unique URLs", () => {
    const urls = sitemap().map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const u of urls) expect(u.startsWith(siteConfig.url)).toBe(true);
    for (const a of audiences) expect(urls).toContain(`${siteConfig.url}/for/${a.slug}`);
    for (const u of useCases) expect(urls).toContain(`${siteConfig.url}/use-cases/${u.slug}`);
    for (const g of guides) expect(urls).toContain(`${siteConfig.url}/guides/${g.slug}`);
    for (const p of ["/try", "/how-it-works", "/pricing", "/guides", "/signup"]) expect(urls).toContain(`${siteConfig.url}${p}`);
    expect(urls).not.toContain(`${siteConfig.url}/login`);
  });
});
