import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MarketingHeader } from "./MarketingHeader";
import { Footer } from "./Footer";
import type { Crumb } from "@/lib/seo";

export function MarketingShell({
  children,
  crumbs,
}: {
  children: React.ReactNode;
  crumbs?: Crumb[];
}) {
  return (
    <div className="flex flex-1 flex-col bg-cream">
      <MarketingHeader />
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-6xl px-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-stone-500">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="hover:text-stone-800">{c.name}</Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <main className="flex flex-1 flex-col items-center gap-20 px-6 pb-24">{children}</main>
      <Footer />
    </div>
  );
}

export function Hero({
  eyebrow,
  title,
  children,
  cta,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  cta?: React.ReactNode;
}) {
  return (
    <section className="flex max-w-3xl flex-col items-center gap-6 pt-12 text-center sm:pt-20">
      {eyebrow && (
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-4 py-1.5 text-xs font-medium text-stone-600">
          <span className="h-1.5 w-1.5 rounded-full bg-clay-500" />
          {eyebrow}
        </div>
      )}
      <h1 className="text-4xl leading-[1.1] font-medium tracking-tight text-stone-900 sm:text-5xl">{title}</h1>
      <p className="max-w-2xl text-lg leading-relaxed text-stone-600">{children}</p>
      {cta}
    </section>
  );
}

export function CardGrid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-6">
          <h3 className="font-serif text-lg font-medium text-stone-900">{item.title}</h3>
          <p className="text-sm leading-relaxed text-stone-600">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-8 text-center text-3xl font-medium tracking-tight text-stone-900">{children}</h2>;
}
