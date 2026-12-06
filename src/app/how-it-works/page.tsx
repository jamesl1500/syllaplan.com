import { CalendarDays, ListChecks, UploadCloud, CalendarSync } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FaqList } from "@/components/marketing/FaqList";
import { Hero, MarketingShell } from "@/components/marketing/MarketingShell";
import { breadcrumbSchema, faqSchema, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How Syllaplan Works",
  description:
    "Upload a syllabus PDF, review the dates Claude finds, and get a calendar and task list. See each step and how your data is handled.",
  path: "/how-it-works",
});

const STEPS = [
  { icon: UploadCloud, title: "1. Upload a syllabus PDF", body: "Add one PDF per class. Any layout works, from a clean table to a ten-page wall of text. Files up to 15 MB." },
  { icon: CalendarDays, title: "2. Claude reads it", body: "Claude reads the document and pulls out recurring class times, exam dates, holidays, and assignment due dates." },
  { icon: ListChecks, title: "3. You review and confirm", body: "Every extracted item is shown for you to check, edit, add to, or delete. Nothing is saved until you confirm." },
  { icon: CalendarSync, title: "4. Use it where you already plan", body: "Track tasks and view your agenda in Syllaplan, and subscribe Google, Apple, or Outlook Calendar to one live link." },
];

const FAQS = [
  { question: "How accurate is the extraction?", answer: "It's usually good, but syllabi vary and AI can misread a date. That's why you review every item before it's saved, and can edit anything." },
  { question: "What happens to my PDF?", answer: "It's sent to Anthropic's Claude API to extract the schedule and stored privately in your account. Only you can access it, and you can delete your account and data at any time." },
  { question: "What if the syllabus doesn't list a date?", answer: "Syllaplan can only extract what's written in the document. You can add missing dates yourself during review." },
];

export default function HowItWorksPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "How it works", path: "/how-it-works" }];
  return (
    <MarketingShell crumbs={crumbs}>
      <JsonLd data={graph(breadcrumbSchema(crumbs), faqSchema(FAQS))} />
      <Hero title="From PDF to calendar in four steps">
        Syllaplan does the tedious part, reading and copying dates, and leaves the judgment calls to you.
      </Hero>
      <ol className="grid w-full max-w-4xl gap-5 sm:grid-cols-2">
        {STEPS.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-clay-50 text-clay-600">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-xl font-medium text-stone-900">{title}</h2>
            <p className="text-sm leading-relaxed text-stone-600">{body}</p>
          </li>
        ))}
      </ol>
      <FaqList faqs={FAQS} />
      <CtaBand source="how-it-works" />
    </MarketingShell>
  );
}
