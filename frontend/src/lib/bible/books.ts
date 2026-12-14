import booksData from "@/data/bible/books.json";

/**
 * Canonical Bible structure (66 books). Safe to use on client and server:
 * it holds chapter and verse counts only, never text.
 */
export type Testament = "old" | "new";

export type Book = {
  id: string;
  slug: string;
  name: string;
  testament: Testament;
  /** Verse count for each chapter, in order. */
  chapters: number[];
  /** Verse numbers the WEB omits, keyed by chapter number. */
  omitted: Record<string, number[]>;
};

export type VerseRef = {
  book: Book;
  chapter: number;
  verse: number;
};

export const books = booksData as Book[];

const bySlug = new Map(books.map((b) => [b.slug, b]));

export function getBook(slug: string): Book | undefined {
  return bySlug.get(slug.toLowerCase());
}

export function chapterCount(book: Book) {
  return book.chapters.length;
}

/** Valid verse numbers for a chapter, skipping verses the translation omits. */
export function verseNumbers(book: Book, chapter: number): number[] {
  const total = book.chapters[chapter - 1];
  if (!total) return [];
  const omitted = new Set(book.omitted[String(chapter)] ?? []);
  return Array.from({ length: total }, (_, i) => i + 1).filter((v) => !omitted.has(v));
}

function toInt(value: string | number) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** Parses URL segments into a validated reference, or null when invalid. */
export function parseRef(
  bookSlug: string,
  chapterValue: string | number,
  verseValue: string | number,
): VerseRef | null {
  const book = getBook(bookSlug);
  const chapter = toInt(chapterValue);
  const verse = toInt(verseValue);
  if (!book || !chapter || !verse) return null;
  if (!verseNumbers(book, chapter).includes(verse)) return null;
  return { book, chapter, verse };
}

export function parseChapter(bookSlug: string, chapterValue: string | number) {
  const book = getBook(bookSlug);
  const chapter = toInt(chapterValue);
  if (!book || !chapter || chapter > book.chapters.length) return null;
  return { book, chapter };
}

/** Psalms is referred to in the singular: "Psalm 23:1". */
export function bookLabel(book: Book, withChapter: boolean) {
  return withChapter && book.slug === "psalms" ? "Psalm" : book.name;
}

export function formatRef(ref: VerseRef) {
  return `${bookLabel(ref.book, true)} ${ref.chapter}:${ref.verse}`;
}

export function refKey(ref: VerseRef) {
  return `${ref.book.slug}/${ref.chapter}/${ref.verse}`;
}

export function verseHref(ref: { book: { slug: string }; chapter: number; verse: number }) {
  return `/bible/${ref.book.slug}/${ref.chapter}/${ref.verse}`;
}

export function chapterHref(book: Book, chapter: number) {
  return `/bible/${book.slug}/${chapter}`;
}

/** Previous and next verse, crossing chapter and book boundaries. */
export function adjacentRefs(ref: VerseRef): { prev: VerseRef | null; next: VerseRef | null } {
  const verses = verseNumbers(ref.book, ref.chapter);
  const idx = verses.indexOf(ref.verse);
  const bookIdx = books.indexOf(ref.book);

  let prev: VerseRef | null = null;
  if (idx > 0) prev = { ...ref, verse: verses[idx - 1] };
  else if (ref.chapter > 1) {
    const pv = verseNumbers(ref.book, ref.chapter - 1);
    prev = { book: ref.book, chapter: ref.chapter - 1, verse: pv[pv.length - 1] };
  } else if (bookIdx > 0) {
    const pb = books[bookIdx - 1];
    const pv = verseNumbers(pb, pb.chapters.length);
    prev = { book: pb, chapter: pb.chapters.length, verse: pv[pv.length - 1] };
  }

  let next: VerseRef | null = null;
  if (idx < verses.length - 1) next = { ...ref, verse: verses[idx + 1] };
  else if (ref.chapter < ref.book.chapters.length) {
    next = { book: ref.book, chapter: ref.chapter + 1, verse: verseNumbers(ref.book, ref.chapter + 1)[0] };
  } else if (bookIdx < books.length - 1) {
    const nb = books[bookIdx + 1];
    next = { book: nb, chapter: 1, verse: verseNumbers(nb, 1)[0] };
  }

  return { prev, next };
}

export const testamentLabel: Record<Testament, string> = {
  old: "Old Testament",
  new: "New Testament",
};
