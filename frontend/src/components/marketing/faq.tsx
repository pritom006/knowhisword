import { Plus } from "lucide-react";
import { SectionHeading } from "./section-heading";

export const FAQS = [
  {
    q: "Which Bible translation do you use?",
    a: "Every verse is shown in the World English Bible (WEB), a modern English translation in the public domain. The text is reproduced exactly as published.",
  },
  {
    q: "What can I read without paying?",
    a: "Anyone can read the Scripture for every verse. A free account adds the simple explanation for each published verse. Premium adds the explanation for children, the historical and biblical context, and everyday application.",
  },
  {
    q: "Does every verse have explanations?",
    a: "Every verse of all 66 books has its Scripture. Explanations are added book by book once they have been written and reviewed. If a verse doesn't have them yet, the page says so clearly. We never generate explanations automatically.",
  },
  {
    q: "How much is premium, and can I cancel?",
    a: "Premium is £0.99 a month or £9.99 a year. You can cancel at any time from your account, and you keep premium until the end of the period you've paid for.",
  },
  {
    q: "Is my payment secure?",
    a: "Payments are taken on our payment provider's secure checkout page. Your card details go straight to them. We never see or store them.",
  },
  {
    q: "Is there an app?",
    a: "There's no app to install. KnowHisWords works in any modern browser on a computer, tablet or phone.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-rule bg-sheet">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="faq-title" title="Questions" />
        <div className="divide-y divide-rule border-y border-rule">
          {FAQS.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="size-4 shrink-0 text-mist transition-transform duration-200 group-open:rotate-45"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </summary>
              <p className="max-w-[62ch] pb-6 leading-relaxed text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
