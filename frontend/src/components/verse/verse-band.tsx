import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { chapterHref, type VerseRef } from "@/lib/bible/books";
import { VerseSelector } from "./verse-selector";

/** Bar under the header on verse pages: breadcrumb and the preselected dropdowns. */
export function VerseBand({ verseRef }: { verseRef: VerseRef }) {
  const { book, chapter, verse } = verseRef;
  return (
    <div className="relative z-20 border-b border-rule bg-sheet">
      <div className="mx-auto max-w-7xl px-5 pt-4 pb-5 sm:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-slate">
            <li>
              <Link href="/bible" className="transition-colors hover:text-navy">
                Bible
              </Link>
            </li>
            <Sep />
            <li>
              <Link href={`/bible/${book.slug}`} className="transition-colors hover:text-navy">
                {book.name}
              </Link>
            </li>
            <Sep />
            <li>
              <Link href={chapterHref(book, chapter)} className="transition-colors hover:text-navy">
                Chapter {chapter}
              </Link>
            </li>
            <Sep />
            <li aria-current="page" className="text-ink">
              Verse {verse}
            </li>
          </ol>
        </nav>
        {/* Keyed by reference so the controls reset when the reader moves to another verse */}
        <VerseSelector
          key={`${book.slug}/${chapter}/${verse}`}
          layout="bar"
          initial={{ book: book.slug, chapter, verse }}
          className="mt-3"
        />
      </div>
    </div>
  );
}

function Sep() {
  return (
    <li aria-hidden className="text-mist">
      <ChevronRight className="size-3.5" strokeWidth={1.5} />
    </li>
  );
}
