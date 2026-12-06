import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FaqList } from "@/components/marketing/FaqList";
import { CardGrid, Hero, MarketingShell, SectionTitle } from "@/components/marketing/MarketingShell";
import { getUseCase, useCases } from "@/lib/marketing/use-cases";
import { breadcrumbSchema, faqSchema, graph, pageMetadata, softwareSchema } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const u = getUseCase(slug);
  if (!u) return {};
  return pageMetadata({ title: u.metaTitle, description: u.metaDescription, path: `/use-cases/${u.slug}` });
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = getUseCase(slug);
  if (!u) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Use cases", path: "/use-cases/syllabus-to-google-calendar" },
    { name: u.name, path: `/use-cases/${u.slug}` },
  ];
  const howTo = {
    "@type": "HowTo",
    name: u.stepsTitle,
    step: u.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
  };

  return (
    <MarketingShell crumbs={crumbs}>
      <JsonLd data={graph(softwareSchema, breadcrumbSchema(crumbs), howTo, faqSchema(u.faqs))} />
      <Hero
        eyebrow={u.name}
        title={u.h1}
        cta={
          <Link href={`/signup?from=${u.slug}`}>
            <Button className="px-6 py-3 text-base">
              Get started free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      >
        {u.intro}
      </Hero>

      <section className="w-full max-w-3xl">
        <SectionTitle>{u.stepsTitle}</SectionTitle>
        <ol className="flex flex-col gap-4">
          {u.steps.map((s, i) => (
            <li key={s.name} className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-clay-50 font-serif text-sm text-clay-600">
                {i + 1}
              </span>
              <div>
                <h3 className="font-serif text-lg font-medium text-stone-900">{s.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="w-full max-w-5xl">
        <SectionTitle>Why use Syllaplan for this</SectionTitle>
        <CardGrid items={u.points} />
      </section>

      <FaqList faqs={u.faqs} />
      <CtaBand source={`${u.slug}-bottom`} />

      <nav aria-label="Related pages" className="flex flex-wrap justify-center gap-2 text-sm">
        <span className="text-stone-500">More:</span>
        {useCases.filter((x) => x.slug !== u.slug).map((x) => (
          <Link key={x.slug} href={`/use-cases/${x.slug}`} className="text-clay-600 underline-offset-2 hover:underline">
            {x.name}
          </Link>
        ))}
      </nav>
    </MarketingShell>
  );
}
