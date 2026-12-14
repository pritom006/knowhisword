import Link from "next/link";
import { VerseSelector } from "@/components/verse/verse-selector";
import { OpenBible } from "./open-bible";

const QUICK_PICKS = [
  { href: "/bible/genesis/1/3", label: "Genesis 1:3" },
  { href: "/bible/psalms/23/1", label: "Psalm 23:1" },
  { href: "/bible/john/3/16", label: "John 3:16" },
];

export function Hero() {
  return (
    <section id="choose" aria-labelledby="hero-title" className="relative z-20 border-b border-rule">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 lg:pt-20 lg:pb-24">
        <div className="animate-rise">
          <h1
            id="hero-title"
            className="max-w-xl text-[2.5rem] leading-[1.08] font-normal tracking-[-0.01em] sm:text-[3.5rem] lg:text-[4rem]"
            style={{ fontVariationSettings: '"opsz" 72' }}
          >
            Understand the Bible, one verse at a time
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-[1.65] text-slate">
            Pick a book, chapter and verse. Read it in the World English Bible, then see what it means, how to explain
            it to a child, where it comes from and how it speaks to everyday life.
          </p>

          <VerseSelector className="mt-8 max-w-[34rem]" />

          <p className="mt-5 text-[0.9375rem] text-slate">
            Or open{" "}
            {QUICK_PICKS.map((q, i) => (
              <span key={q.href}>
                <Link
                  href={q.href}
                  className="font-medium text-navy underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-navy"
                >
                  {q.label}
                </Link>
                {i < QUICK_PICKS.length - 2 ? ", " : i === QUICK_PICKS.length - 2 ? " or " : ""}
              </span>
            ))}
          </p>
        </div>

        <OpenBible className="mx-auto w-full max-w-[40rem] lg:mr-0" />
      </div>
    </section>
  );
}
