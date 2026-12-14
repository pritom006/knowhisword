"use client";

import { RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { forwardRef, useMemo, useRef, useState, useTransition, type FormEvent } from "react";
import { books, bookLabel, getBook, testamentLabel, verseHref, verseNumbers } from "@/lib/bible/books";
import { cn } from "@/lib/utils";
import { Picker, type PickerHandle, type PickerOption } from "./picker";

type Initial = { book: string; chapter: number; verse: number };

const bookOptions: PickerOption[] = books.map((b) => ({
  value: b.slug,
  label: b.name,
  group: testamentLabel[b.testament],
}));

/**
 * Cascading Book > Chapter > Verse selection.
 * Chapter and verse stay disabled until their parent is chosen, and reset
 * whenever the parent changes, so an invalid reference can't be built.
 *
 * "stacked" is the homepage form; "bar" is the single row on verse pages.
 */
export function VerseSelector({
  initial,
  layout = "stacked",
  className,
}: {
  initial?: Initial;
  layout?: "stacked" | "bar";
  className?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [bookSlug, setBookSlug] = useState<string | null>(initial?.book ?? null);
  const [chapter, setChapter] = useState<number | null>(initial?.chapter ?? null);
  const [verse, setVerse] = useState<number | null>(initial?.verse ?? null);
  const [announcement, setAnnouncement] = useState("");

  const chapterRef = useRef<PickerHandle>(null);
  const verseRef = useRef<PickerHandle>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  const book = bookSlug ? getBook(bookSlug) : undefined;

  const chapterOptions = useMemo<PickerOption[]>(
    () => (book ? book.chapters.map((_, i) => ({ value: String(i + 1), label: String(i + 1) })) : []),
    [book],
  );
  const verseOptions = useMemo<PickerOption[]>(
    () => (book && chapter ? verseNumbers(book, chapter).map((v) => ({ value: String(v), label: String(v) })) : []),
    [book, chapter],
  );

  const ready = Boolean(book && chapter && verse);
  const started = Boolean(bookSlug);

  const onBook = (slug: string) => {
    if (slug === bookSlug) return;
    const hadChildren = chapter !== null;
    setBookSlug(slug);
    setChapter(null);
    setVerse(null);
    const name = getBook(slug)?.name ?? "";
    setAnnouncement(`${name} selected.${hadChildren ? " Chapter and verse cleared." : ""} Now choose a chapter.`);
    requestAnimationFrame(() => chapterRef.current?.focus());
  };

  const onChapter = (value: string) => {
    const n = Number(value);
    if (n === chapter) return;
    const hadVerse = verse !== null;
    setChapter(n);
    setVerse(null);
    setAnnouncement(`Chapter ${n} selected.${hadVerse ? " Verse cleared." : ""} Now choose a verse.`);
    requestAnimationFrame(() => verseRef.current?.focus());
  };

  const onVerse = (value: string) => {
    setVerse(Number(value));
    setAnnouncement(`Verse ${value} selected. Ready to read.`);
    requestAnimationFrame(() => submitRef.current?.focus());
  };

  const reset = () => {
    setBookSlug(null);
    setChapter(null);
    setVerse(null);
    setAnnouncement("Selection cleared.");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!book || !chapter || !verse) return;
    startTransition(() => router.push(verseHref({ book, chapter, verse })));
  };

  const summary = ready && book ? `${bookLabel(book, true)} ${chapter}:${verse}` : null;
  const stacked = layout === "stacked";

  const bookPicker = (
    <Picker label="Book" placeholder="Choose a book" options={bookOptions} value={bookSlug} onChange={onBook} />
  );
  const chapterPicker = (
    <Picker
      ref={chapterRef}
      label="Chapter"
      placeholder="Choose"
      disabledHint="Choose a book first"
      options={chapterOptions}
      value={chapter ? String(chapter) : null}
      onChange={onChapter}
      disabled={!book}
      layout="grid"
    />
  );
  const versePicker = (
    <Picker
      ref={verseRef}
      label="Verse"
      placeholder="Choose"
      disabledHint="Choose a chapter first"
      options={verseOptions}
      value={verse ? String(verse) : null}
      onChange={onVerse}
      disabled={!chapter}
      layout="grid"
      align="end"
    />
  );

  return (
    <form onSubmit={onSubmit} aria-label="Choose a verse" className={className}>
      {stacked ? (
        <div className="rounded-[20px] bg-sheet p-3 shadow-lift ring-1 ring-rule">
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2">{bookPicker}</div>
            {chapterPicker}
            {versePicker}
          </div>
          <ReadButton ref={submitRef} ready={ready} pending={pending} summary={summary} className="mt-3 w-full" />
        </div>
      ) : (
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div className="grid flex-1 grid-cols-[1.6fr_1fr_1fr] gap-2">
            {bookPicker}
            {chapterPicker}
            {versePicker}
          </div>
          <ReadButton ref={submitRef} ready={ready} pending={pending} summary={summary} />
        </div>
      )}

      {stacked && started && (
        <button
          type="button"
          onClick={reset}
          className="mt-3 inline-flex items-center gap-2 rounded px-1 text-sm text-slate transition-colors hover:text-navy"
        >
          <RotateCcw className="size-4" strokeWidth={1.5} aria-hidden />
          Start again
        </button>
      )}

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </form>
  );
}

const ReadButton = forwardRef<
  HTMLButtonElement,
  { ready: boolean; pending: boolean; summary: string | null; className?: string }
>(function ReadButton({ ready, pending, summary, className }, ref) {
  return (
    <button
      ref={ref}
      type="submit"
      disabled={!ready || pending}
      aria-label={summary ? `Read and understand ${summary}` : "Read and understand"}
      className={cn(
        "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-control)] px-6 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color,color,transform] duration-150 active:scale-[0.98]",
        ready ? "bg-navy text-white hover:bg-navy-700" : "cursor-not-allowed bg-raised text-mist",
        pending && "cursor-wait",
        className,
      )}
    >
      {pending && (
        <span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden />
      )}
      Read &amp; Understand
    </button>
  );
});
