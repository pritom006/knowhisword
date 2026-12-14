import { SectionHeading } from "./section-heading";

const STEPS = [
  {
    title: "Choose a verse",
    body: "Pick a book, then a chapter, then a verse. Only real references can be chosen, so you always land on a verse that exists.",
  },
  {
    title: "Read the Scripture",
    body: "The verse appears exactly as written in the World English Bible, a modern, public-domain translation.",
  },
  {
    title: "Understand it, layer by layer",
    body: "A free account adds a plain explanation. Premium adds a version for children, the historical background and everyday application.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="border-y border-rule bg-sheet">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-28">
        <SectionHeading id="how-title" title="How it works" />
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative">
              <span aria-hidden className="block border-t border-rule-strong pt-4 text-sm text-mist tabular-nums">
                Step {i + 1}
              </span>
              <h3 className="mt-3 text-2xl font-normal">{step.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
