import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

const NAV = [
  { href: "/try", label: "Try it free" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/for/college-students", label: "For students" },
  { href: "/guides", label: "Guides" },
  { href: "/pricing", label: "Pricing" },
];

export function MarketingHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-6">
      <Link href="/" className="flex items-center gap-2 text-stone-900">
        <CalendarDays className="h-5 w-5 text-clay-500" />
        <span className="font-serif text-lg font-medium">{siteConfig.name}</span>
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="text-sm text-stone-600 hover:text-stone-900">
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Link href="/login" className="rounded-full px-4 py-2 text-sm font-medium text-stone-700 hover:text-stone-900">
          Log in
        </Link>
        <Link href="/signup?from=header">
          <Button className="text-sm">Get started</Button>
        </Link>
      </div>
    </header>
  );
}
