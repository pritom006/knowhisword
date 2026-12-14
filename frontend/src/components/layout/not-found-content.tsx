import Link from "next/link";
import { VerseSelector } from "@/components/verse/verse-selector";

export function NotFoundContent() {
  return (
    <section className="relative z-20 mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2">
      <div>
        <p className="text-sm text-mist tabular-nums">Error 404</p>
        <h1 className="mt-3 text-[2.5rem] leading-tight font-normal sm:text-5xl">That page isn’t here</h1>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-slate">
          If you typed a Bible reference, the chapter or verse may not exist in that book. Choose one here and you’ll
          always land on a real verse.
        </p>
        <p className="mt-6 text-slate">
          Or go back to the{" "}
          <Link
            href="/"
            className="font-medium text-navy underline decoration-rule-strong underline-offset-4 hover:decoration-navy"
          >
            home page
          </Link>
        </p>
      </div>
      <VerseSelector className="w-full max-w-[34rem] lg:ml-auto" />
    </section>
  );
}
