import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookLabel, parseChapter } from "@/lib/bible/books";
import { getChapterText } from "@/lib/bible/scripture";
import { getPublishedRefs } from "@/lib/content/verse-content";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/bible/[book]/[chapter]">): Promise<Metadata> {
  const { book, chapter } = await params;
  const parsed = parseChapter(book, chapter);
  if (!parsed) return { title: "Chapter not found", robots: { index: false } };
  const name = `${bookLabel(parsed.book, true)} ${parsed.chapter}`;
  return {
    title: `${name} (World English Bible)`,
    description: `Read ${name} verse by verse in the World English Bible and open any verse to understand it.`,
    alternates: { canonical: `/bible/${parsed.book.slug}/${parsed.chapter}` },
    robots: { index: false, follow: true },
  };
}

export default async function ChapterPage({ params }: PageProps<"/bible/[book]/[chapter]">) {
  const { book: bookSlug, chapter: chapterValue } = await params;
  const parsed = parseChapter(bookSlug, chapterValue);
  if (!parsed) notFound();
  const { book, chapter } = parsed;
  const [verses, published] = await Promise.all([getChapterText(book.slug, chapter), getPublishedRefs()]);
  if (!verses) notFound();
  const explained = new Set(
    published.filter((r) => r.book.slug === book.slug && r.chapter === chapter).map((r) => r.verse),
  );
  const title = `${bookLabel(book, true)} ${chapter}`;

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 pb-24 sm:px-8 md:pt-20">
      <nav aria-label="Breadcrumb" className="text-sm text-slate">
        <Link href="/bible" className="hover:text-navy">
          Bible
        </Link>{" "}
        <span aria-hidden>/</span>{" "}
        <Link href={`/bible/${book.slug}`} className="hover:text-navy">
          {book.name}
        </Link>
      </nav>
      <h1 className="mt-3 text-[2.6rem] leading-tight font-medium tracking-[-0.02em] sm:text-6xl">{title}</h1>
      <p className="mt-3 text-slate">
        World English Bible. Select a verse number to read its explanations.
        {explained.size > 0 && <> Verses marked with a gold dot have every layer.</>}
      </p>
      <div className="prose-reading mt-10 text-[1.2rem] leading-[1.9] text-ink">
        {verses.map((text, i) =>
          text ? (
            <span key={i}>
              <Link
                href={`/bible/${book.slug}/${chapter}/${i + 1}`}
                className="relative mr-1 rounded px-1 align-super font-sans text-xs font-medium text-gilt-deep hover:bg-gilt-wash"
                aria-label={`Open verse ${i + 1}`}
              >
                {i + 1}
                {explained.has(i + 1) && (
                  <span aria-hidden className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-gilt" />
                )}
              </Link>
              {text}{" "}
            </span>
          ) : null,
        )}
      </div>
      <div className="mt-12 flex justify-between border-t border-rule pt-6 text-sm font-medium">
        {chapter > 1 ? (
          <Link href={`/bible/${book.slug}/${chapter - 1}`} className="text-navy-500 hover:text-navy">
            Previous chapter
          </Link>
        ) : (
          <span />
        )}
        {chapter < book.chapters.length ? (
          <Link href={`/bible/${book.slug}/${chapter + 1}`} className="text-navy-500 hover:text-navy">
            Next chapter
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
