import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CtaBand({
  source,
  heading = "Build your semester calendar in minutes",
  body = "Free to use. Upload a syllabus, review what Syllaplan finds, and you're done.",
}: {
  source: string;
  heading?: string;
  body?: string;
}) {
  return (
    <section className="w-full max-w-5xl rounded-3xl bg-stone-900 px-8 py-14 text-center">
      <h2 className="text-3xl font-medium tracking-tight text-white">{heading}</h2>
      <p className="mx-auto mt-3 max-w-xl text-stone-300">{body}</p>
      <Link href={`/signup?from=${source}`} className="mt-7 inline-block">
        <Button className="px-6 py-3 text-base">
          Get started free
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
      <p className="mt-3 text-xs text-stone-400">No credit card. Takes about two minutes.</p>
    </section>
  );
}
