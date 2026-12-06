import { Check } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FaqList } from "@/components/marketing/FaqList";
import { Hero, MarketingShell } from "@/components/marketing/MarketingShell";
import { breadcrumbSchema, faqSchema, graph, pageMetadata, softwareSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing: Free for Students",
  description: "Syllaplan is free to use. Upload syllabi, review your schedule, track tasks, and sync to Google, Apple, or Outlook Calendar at no cost.",
  path: "/pricing",
});

const INCLUDED = [
  "Upload syllabi for your classes",
  "AI extraction of schedule, exams, and due dates",
  "Review and edit before anything is saved",
  "Calendar and task list for every class",
  "Combined upcoming agenda",
  "Subscription link for Google, Apple, and Outlook Calendar",
];

const FAQS = [
  { question: "Is Syllaplan really free?", answer: "Yes. Syllaplan is free to use." },
  { question: "Do I need a credit card to sign up?", answer: "No. You only need an email address and a password." },
  { question: "Is there a limit on how many classes I can add?", answer: "Syllaplan doesn't ask you to pick a plan. Add the classes you need." },
];

export default function PricingPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }];
  return (
    <MarketingShell crumbs={crumbs}>
      <JsonLd data={graph(softwareSchema, breadcrumbSchema(crumbs), faqSchema(FAQS))} />
      <Hero title="Free for students">Everything in Syllaplan is free to use. No credit card, no trial clock.</Hero>
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8">
        <p className="font-serif text-4xl font-medium text-stone-900">$0</p>
        <ul className="mt-6 flex flex-col gap-3">
          {INCLUDED.map((i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay-500" />
              {i}
            </li>
          ))}
        </ul>
      </div>
      <FaqList faqs={FAQS} />
      <CtaBand source="pricing" />
    </MarketingShell>
  );
}
