import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Hero, MarketingShell } from "@/components/marketing/MarketingShell";
import { guides } from "@/lib/marketing/guides";
import { breadcrumbSchema, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Student Planning Guides",
  description:
    "Practical guides for college and graduate students: reading a syllabus, planning a semester, managing time, and syncing your class schedule.",
  path: "/guides",
});

export default function GuidesPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }];
  return (
    <MarketingShell crumbs={crumbs}>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <Hero title="Guides for planning your semester">
        Short, practical reads for college, graduate, and professional students.
      </Hero>
      <div className="grid w-full max-w-4xl gap-5 sm:grid-cols-2">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md hover:shadow-stone-900/5"
          >
            <h2 className="font-serif text-xl font-medium text-stone-900">{g.h1}</h2>
            <p className="text-sm leading-relaxed text-stone-600">{g.blurb}</p>
            <span className="mt-auto pt-2 text-xs text-stone-500">{g.readingMinutes} min read</span>
          </Link>
        ))}
      </div>
      <CtaBand source="guides-index" />
    </MarketingShell>
  );
}
