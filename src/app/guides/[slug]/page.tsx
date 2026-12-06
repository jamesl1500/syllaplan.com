import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/marketing/CtaBand";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { getGuide, guides } from "@/lib/marketing/guides";
import { absoluteUrl, breadcrumbSchema, graph, organizationSchema, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata({ title: g.metaTitle, description: g.metaDescription, path: `/guides/${g.slug}`, type: "article" });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const path = `/guides/${g.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: g.metaTitle, path },
  ];
  const article = {
    "@type": "Article",
    headline: g.h1,
    description: g.metaDescription,
    datePublished: g.published,
    dateModified: g.updated,
    mainEntityOfPage: absoluteUrl(path),
    author: { "@id": organizationSchema["@id"] },
    publisher: organizationSchema,
  };
  const others = guides.filter((x) => x.slug !== g.slug);

  return (
    <MarketingShell crumbs={crumbs}>
      <JsonLd data={graph(article, breadcrumbSchema(crumbs))} />
      <article className="w-full max-w-2xl pt-10">
        <h1 className="text-4xl leading-[1.1] font-medium tracking-tight text-stone-900 sm:text-5xl">{g.h1}</h1>
        <p className="mt-3 text-xs text-stone-500">
          Updated <time dateTime={g.updated}>{g.updated}</time> · {g.readingMinutes} min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-stone-700">{g.intro}</p>
        {g.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl font-medium tracking-tight text-stone-900">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-stone-700">{p}</p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-1.5 pl-6 text-stone-700">
                {s.list.map((li) => <li key={li}>{li}</li>)}
              </ul>
            )}
          </section>
        ))}
      </article>
      <CtaBand source={`guide-${g.slug}`} heading={g.cta.heading} body={g.cta.body} />
      <nav aria-label="More guides" className="flex flex-col items-center gap-2 text-sm">
        <span className="text-stone-500">Keep reading</span>
        {others.map((o) => (
          <Link key={o.slug} href={`/guides/${o.slug}`} className="text-clay-600 underline-offset-2 hover:underline">
            {o.h1}
          </Link>
        ))}
      </nav>
    </MarketingShell>
  );
}
