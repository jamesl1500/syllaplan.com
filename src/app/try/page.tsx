import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/marketing/FaqList";
import { Hero, MarketingShell } from "@/components/marketing/MarketingShell";
import { DemoUploader } from "@/components/demo/DemoUploader";
import { breadcrumbSchema, faqSchema, graph, pageMetadata, softwareSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Try It Free: Syllabus to Schedule Preview",
  description:
    "Upload a syllabus PDF and see the schedule, exams, and due dates Syllaplan finds. No account needed for the preview.",
  path: "/try",
});

const FAQS = [
  { question: "Do I need an account to try it?", answer: "No. You can upload one syllabus PDF and see a preview with no signup. Create a free account to save everything, review and edit each date, and sync to your calendar." },
  { question: "What happens to the PDF I upload?", answer: "It is sent to Anthropic's Claude to read, held in memory only while it's processed, and not saved by Syllaplan. We don't keep the file or the results from the no-account preview." },
  { question: "Why is the preview limited?", answer: "The preview shows the first few items of each type and has a daily limit per visitor, which keeps it free for everyone. A free account removes the limits on what you can see and save." },
  { question: "Is the extraction always right?", answer: "No. AI can misread a date, which is why a full account shows every item for you to review and edit before anything is saved. Always check dates against your syllabus." },
];

export default function TryPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Try it free", path: "/try" }];
  return (
    <MarketingShell crumbs={crumbs}>
      <JsonLd data={graph(softwareSchema, breadcrumbSchema(crumbs), faqSchema(FAQS))} />
      <Hero eyebrow="No signup needed" title="See your syllabus turn into a schedule">
        Upload one syllabus PDF and watch Syllaplan pull out the meeting times, exams, and due dates. It takes under a minute.
      </Hero>
      <DemoUploader />
      <FaqList faqs={FAQS} />
    </MarketingShell>
  );
}
