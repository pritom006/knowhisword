import type { Metadata } from "next";
import Link from "next/link";
import { books, testamentLabel, type Testament } from "@/lib/bible/books";

export const metadata: Metadata = {
  title: "All 66 books of the Bible",
  description:
    "Browse every book of the Bible in canonical order, from Genesis to Revelation, and open any chapter and verse.",
  alternates: { canonical: "/bible" },
};

export default function BibleIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-8 md:pt-20">
      <h1 className="text-[2.6rem] leading-tight font-medium tracking-[-0.02em] sm:text-6xl">The Bible</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate">
        66 books in canonical order. Choose a book to see its chapters.
      </p>
      {(["old", "new"] as Testament[]).map((t) => {
        const list = books.filter((b) => b.testament === t);
        return (
          <section key={t} aria-labelledby={`t-${t}`} className="mt-14">
            <h2 id={`t-${t}`} className="flex items-baseline gap-3 border-b border-rule pb-3 text-2xl font-medium">
              {testamentLabel[t]}
              <span className="font-sans text-sm font-normal text-slate">{list.length} books</span>
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 lg:grid-cols-5">
              {list.map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/bible/${b.slug}`}
                    className="group flex items-baseline justify-between gap-2 rounded-md px-2 py-2 hover:bg-sheet"
                  >
                    <span className="font-display text-lg text-navy group-hover:underline group-hover:underline-offset-4">
                      {b.name}
                    </span>
                    <span className="text-xs text-slate tabular-nums">{b.chapters.length}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
