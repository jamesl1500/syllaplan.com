import { describe, expect, it } from "vitest";
import { absoluteUrl, breadcrumbSchema, faqSchema, jsonLdString, pageMetadata } from "./seo";

describe("seo helpers", () => {
  it("builds absolute URLs without a trailing slash for the root", () => {
    expect(absoluteUrl("/")).not.toMatch(/\/$/);
    expect(absoluteUrl("/pricing")).toMatch(/\/pricing$/);
  });

  it("escapes < so JSON-LD can't close the script tag", () => {
    const out = jsonLdString({ a: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out).a).toBe("</script><script>alert(1)</script>");
  });

  it("emits canonical and matching social tags", () => {
    const m = pageMetadata({ title: "Pricing", description: "d", path: "/pricing" });
    expect(m.alternates?.canonical).toBe("/pricing");
    expect(m.openGraph?.title).toBe("Pricing | Syllaplan");
    expect(m.robots).toBeUndefined();
    expect(pageMetadata({ title: "x", description: "d", path: "/x", noindex: true }).robots).toEqual({ index: false, follow: false });
  });

  it("numbers breadcrumbs from 1", () => {
    const b = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "A", path: "/a" }]);
    expect(b.itemListElement.map((i) => i.position)).toEqual([1, 2]);
  });

  it("maps FAQs to schema.org Questions", () => {
    const f = faqSchema([{ question: "q?", answer: "a" }]);
    expect(f.mainEntity[0].acceptedAnswer.text).toBe("a");
  });
});
