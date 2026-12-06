import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FaqList } from "@/components/marketing/FaqList";
import { CardGrid, Hero, MarketingShell, SectionTitle } from "@/components/marketing/MarketingShell";
import { audiences, getAudience } from "@/lib/marketing/audiences";
import { breadcrumbSchema, faqSchema, graph, pageMetadata, softwareSchema } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getAudience(slug);
  if (!a) return {};
  return pageMetadata({ title: a.metaTitle, description: a.metaDescription, path: `/for/${a.slug}` });
}

export default async function AudiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getAudience(slug);
  if (!a) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Who it's for", path: "/for/college-students" },
    { name: a.name, path: `/for/${a.slug}` },
  ];
  const related = a.related.map((s) => getAudience(s)).filter((x) => x !== undefined);

  return (
    <MarketingShell crumbs={crumbs}>
      <JsonLd data={graph(softwareSchema, breadcrumbSchema(crumbs), faqSchema(a.faqs))} />
      <Hero
        eyebrow={`For ${a.name.toLowerCase()}`}
        title={a.h1}
        cta={
          <Link href={`/signup?from=${a.slug}`}>
            <Button className="px-6 py-3 text-base">
              Get started free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      >
        {a.intro}
      </Hero>

      <section className="w-full max-w-5xl">
        <SectionTitle>The problem</SectionTitle>
        <CardGrid items={a.problems} />
      </section>

      <section className="w-full max-w-3xl">
        <SectionTitle>What Syllaplan pulls from your syllabus</SectionTitle>
        <ul className="grid gap-3 rounded-2xl border border-stone-200 bg-white p-6 sm:grid-cols-2">
          {a.pulls.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm text-stone-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay-500" />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-xs text-stone-500">
          You review everything before it&apos;s saved. Syllaplan only reads what&apos;s in your document.
        </p>
      </section>

      <section className="w-full max-w-5xl">
        <SectionTitle>How it helps</SectionTitle>
        <CardGrid items={a.benefits} />
      </section>

      <FaqList faqs={a.faqs} />

      <CtaBand source={`${a.slug}-bottom`} />

      <nav aria-label="Related pages" className="flex flex-wrap justify-center gap-2 text-sm">
        <span className="text-stone-500">Also for:</span>
        {related.map((r) => (
          <Link key={r.slug} href={`/for/${r.slug}`} className="text-clay-600 underline-offset-2 hover:underline">
            {r.name}
          </Link>
        ))}
        <Link href="/how-it-works" className="text-clay-600 underline-offset-2 hover:underline">How it works</Link>
      </nav>
    </MarketingShell>
  );
}
