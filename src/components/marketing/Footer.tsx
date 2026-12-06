import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { audiences } from "@/lib/marketing/audiences";
import { useCases } from "@/lib/marketing/use-cases";
import { guides } from "@/lib/marketing/guides";

const linkClass = "hover:text-stone-800";

export function Footer() {
  return (
    <footer className="border-t border-stone-200">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 text-sm text-stone-500 sm:grid-cols-2 lg:grid-cols-4">
        <FooterCol title="Who it's for">
          {audiences.map((a) => (
            <Link key={a.slug} href={`/for/${a.slug}`} className={linkClass}>{a.name}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Use cases">
          {useCases.map((u) => (
            <Link key={u.slug} href={`/use-cases/${u.slug}`} className={linkClass}>{u.name}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Guides">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className={linkClass}>{g.metaTitle}</Link>
          ))}
        </FooterCol>
        <FooterCol title={siteConfig.name}>
          <Link href="/try" className={linkClass}>Try it free</Link>
          <Link href="/how-it-works" className={linkClass}>How it works</Link>
          <Link href="/pricing" className={linkClass}>Pricing</Link>
          <Link href="/signup?from=footer" className={linkClass}>Get started free</Link>
          <Link href="/login" className={linkClass}>Log in</Link>
          <Link href="/privacy" className={linkClass}>Privacy</Link>
          <Link href="/terms" className={linkClass}>Terms</Link>
        </FooterCol>
      </div>
      <div className="border-t border-stone-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-6 py-6 text-sm text-stone-500 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-clay-500" />
            <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
          </div>
          <p>
            Created by{" "}
            <a
              href="https://www.foundryframe.com"
              target="_blank"
              rel="noopener"
              className="font-medium text-stone-700 underline decoration-stone-300 underline-offset-2 hover:text-clay-600"
            >
              Foundry Frame
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="font-sans text-xs font-semibold tracking-wide text-stone-900 uppercase">{title}</h2>
      {children}
    </div>
  );
}
