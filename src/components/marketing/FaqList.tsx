import type { Faq } from "@/lib/seo";

export function FaqList({ faqs, heading = "Frequently asked questions" }: { faqs: Faq[]; heading?: string }) {
  return (
    <section className="w-full max-w-3xl">
      <h2 className="mb-8 text-center text-3xl font-medium tracking-tight text-stone-900">{heading}</h2>
      <div className="flex flex-col divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
        {faqs.map((faq) => (
          <details key={faq.question} className="group p-6">
            <summary className="cursor-pointer list-none font-medium text-stone-900 marker:content-none">
              {faq.question}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
