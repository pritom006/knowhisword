import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, getBook, testamentLabel } from "@/lib/bible/books";

export async function generateStaticParams() {
  return books.map((b) => ({ book: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/bible/[book]">): Promise<Metadata> {
  const book = getBook((await params).book);
  if (!book) return { title: "Book not found", robots: { index: false } };
  return {
    title: `${book.name}: all chapters`,
    description: `Choose a chapter of ${book.name} to read it verse by verse in the World English Bible.`,
    alternates: { canonical: `/bible/${book.slug}` },
    robots: { index: false, follow: true },
  };
}

export default async function BookPage({ params }: PageProps<"/bible/[book]">) {
  const book = getBook((await params).book);
  if (!book) notFound();
  return (
    <div className="mx-auto max-w-5xl px-5 pt-14 pb-24 sm:px-8 md:pt-20">
      <nav aria-label="Breadcrumb" className="text-sm text-slate">
        <Link href="/bible" className="hover:text-navy">
          Bible
        </Link>{" "}
        <span aria-hidden>/</span> {testamentLabel[book.testament]}
      </nav>
      <h1 className="mt-3 text-[2.6rem] leading-tight font-medium tracking-[-0.02em] sm:text-6xl">{book.name}</h1>
      <p className="mt-3 text-lg text-slate">
        {book.chapters.length} {book.chapters.length === 1 ? "chapter" : "chapters"}
      </p>
      <ul className="mt-10 grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10">
        {book.chapters.map((verses, i) => (
          <li key={i}>
            <Link
              href={`/bible/${book.slug}/${i + 1}`}
              title={`${verses} verses`}
              className="grid h-14 place-items-center rounded-[var(--radius-control)] bg-sheet text-[0.9375rem] font-medium text-ink tabular-nums ring-1 ring-rule transition-colors hover:bg-raised"
            >
              {i + 1}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
