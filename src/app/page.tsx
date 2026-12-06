import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, UploadCloud, ListChecks, ArrowRight, ShieldCheck, CalendarSync, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FaqList } from "@/components/marketing/FaqList";
import { MarketingShell, SectionTitle } from "@/components/marketing/MarketingShell";
import { audiences } from "@/lib/marketing/audiences";
import { useCases } from "@/lib/marketing/use-cases";
import { faqSchema, graph, organizationSchema, pageMetadata, softwareSchema, websiteSchema, type Faq } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
  title: "Turn Any Syllabus Into a Calendar",
  description:
    "Upload a syllabus PDF and get your class schedule, exams, and due dates on a calendar. Free for college, graduate, MBA, law, nursing, and PhD students.",
  path: "/",
  }),
  // The title already carries the brand, so skip the layout's " | Syllaplan" template.
  title: { absolute: "Syllaplan: Turn Any Syllabus Into a Calendar" },
};

const FAQS: Faq[] = [
  { question: "Is Syllaplan free to use?", answer: "Yes, Syllaplan is free to use." },
  { question: "Who is Syllaplan for?", answer: "Anyone with a syllabus: undergraduates, master's and doctoral students, and students in professional programs like MBA, law, and nursing. If your course gives you a PDF syllabus, it works." },
  { question: "What file formats can I upload?", answer: "PDF syllabi, up to 15 MB. Most schools export syllabi as PDF, and most word processors can save or print to PDF." },
  { question: "Is my syllabus data private?", answer: "Your uploaded PDF is sent to Claude to extract the schedule, then stored in your private account. It's never shared with other students. You can delete your account and everything tied to it at any time from account settings." },
  { question: "Does it work for any class or school?", answer: "Yes. Syllaplan reads the schedule, exam dates, and assignments directly from whatever syllabus you upload, so it isn't tied to a specific school or course format." },
  { question: "What if Claude gets a date wrong?", answer: "Nothing saves automatically. After Claude extracts your schedule, you review and can edit every date, time, and assignment before confirming it to your calendar." },
  { question: "Can I see my classes in Google Calendar, Apple Calendar, or Outlook?", answer: "Yes. Syllaplan gives you a calendar subscription link you can add to any of them, and it stays up to date as your classes change." },
];

const STEPS = [
  { icon: UploadCloud, step: "01", title: "Upload", body: "Drop in a syllabus PDF for each class. No formatting or cleanup needed." },
  { icon: CalendarDays, step: "02", title: "Review", body: "Claude extracts your schedule, exams, and due dates. You confirm before anything saves." },
  { icon: ListChecks, step: "03", title: "Track", body: "Get a calendar and task list for every class, kept in one place." },
];

export default function Home() {
  return (
    <MarketingShell>
      <JsonLd data={graph(organizationSchema, websiteSchema, softwareSchema, faqSchema(FAQS))} />

      <section className="flex max-w-3xl flex-col items-center gap-7 pt-12 text-center sm:pt-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-4 py-1.5 text-xs font-medium text-stone-600">
          <span className="h-1.5 w-1.5 rounded-full bg-clay-500" />
          For college, graduate, and professional students
        </div>
        <h1 className="text-5xl leading-[1.08] font-medium tracking-tight text-stone-900 sm:text-6xl">
          Turn any syllabus into
          <br />
          <span className="italic text-clay-600">a calendar</span> in seconds.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-stone-600">
          Upload a syllabus PDF for each class. Claude reads it and finds your schedule, exams,
          readings, and deadlines. You review everything, then it becomes a calendar and task list
          you can rely on.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link href="/signup?from=home-hero">
            <Button className="px-6 py-3 text-base">
              Get started free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/try">
            <Button variant="secondary" className="px-6 py-3 text-base">Try it without signing up</Button>
          </Link>
        </div>
        <p className="text-xs text-stone-500">Free. No credit card. Preview a syllabus with no account.</p>
      </section>

      <section className="grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, step, title, body }) => (
          <div key={step} className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md hover:shadow-stone-900/5">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-clay-50 text-clay-600">
                <Icon className="h-5 w-5" />
              </div>
              <span className="font-serif text-sm text-stone-300">{step}</span>
            </div>
            <h2 className="font-serif text-lg font-medium text-stone-900">{title}</h2>
            <p className="text-sm leading-relaxed text-stone-600">{body}</p>
          </div>
        ))}
      </section>

      <section className="w-full max-w-5xl">
        <SectionTitle>Built for every kind of student</SectionTitle>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <Link
              key={a.slug}
              href={`/for/${a.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-stone-900/5"
            >
              <GraduationCap className="h-5 w-5 text-clay-500" />
              <h3 className="font-serif text-base font-medium text-stone-900">{a.name}</h3>
              <p className="text-sm leading-relaxed text-stone-600">{a.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid w-full max-w-5xl gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-6">
          <CalendarSync className="h-6 w-6 text-clay-500" />
          <h2 className="font-serif text-xl font-medium text-stone-900">Works with the calendar you already use</h2>
          <p className="text-sm leading-relaxed text-stone-600">One subscription link keeps Google, Apple, or Outlook Calendar in sync with your classes.</p>
          <ul className="mt-1 flex flex-col gap-1.5 text-sm">
            {useCases.slice(0, 3).map((u) => (
              <li key={u.slug}>
                <Link href={`/use-cases/${u.slug}`} className="text-clay-600 underline-offset-2 hover:underline">{u.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-6">
          <ShieldCheck className="h-6 w-6 text-clay-500" />
          <h2 className="font-serif text-xl font-medium text-stone-900">You stay in control</h2>
          <p className="text-sm leading-relaxed text-stone-600">AI can misread a date, so nothing is saved until you&apos;ve checked it. Your files are private to your account and you can delete everything at any time.</p>
          <Link href="/how-it-works" className="text-sm text-clay-600 underline-offset-2 hover:underline">See how your data is handled</Link>
        </div>
      </section>

      <FaqList faqs={FAQS} />
      <CtaBand source="home-bottom" />
    </MarketingShell>
  );
}
