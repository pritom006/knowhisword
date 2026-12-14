import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { LAYER_ICONS } from "@/components/verse/layer-cards";
import { ShareActions } from "@/components/verse/share-actions";
import { VerseBand } from "@/components/verse/verse-band";
import { LayersSkeleton, VerseLayers } from "@/components/verse/verse-layers";
import { adjacentRefs, chapterHref, formatRef, parseRef, verseHref } from "@/lib/bible/books";
import { getVerseText } from "@/lib/bible/scripture";
import { LAYERS } from "@/lib/content/layers";
import { getPublishedRefs, hasPublishedContent } from "@/lib/content/verse-content";
import { absoluteUrl, site } from "@/lib/site";

/*
 * One reusable template for every verse: /bible/genesis/1/3.
 * Published verses are prerendered at build time; every other valid verse is
 * rendered on first request. Invalid references return a real 404.
 */

// The page reads the reader's session to decide which layers to show.
export const instant = false;

export async function generateStaticParams() {
  const refs = await getPublishedRefs();
  return refs.map((r) => ({ book: r.book.slug, chapter: String(r.chapter), verse: String(r.verse) }));
}

function truncate(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({ params }: PageProps<"/bible/[book]/[chapter]/[verse]">): Promise<Metadata> {
  const { book, chapter, verse } = await params;
  const ref = parseRef(book, chapter, verse);
  if (!ref) return { title: "Verse not found", robots: { index: false } };

  const [text, published] = await Promise.all([
    getVerseText(ref.book.slug, ref.chapter, ref.verse),
    hasPublishedContent(ref),
  ]);
  const reference = formatRef(ref);
  const path = verseHref(ref);
  const title = published ? `${reference} meaning and explanation` : `${reference} (World English Bible)`;
  const description = truncate(
    published
      ? `“${text}” Read ${reference} with a simple explanation, a version for children, historical context and everyday application.`
      : `“${text}” Read ${reference} in the World English Bible.`,
    158,
  );

  return {
    title,
    description,
    alternates: { canonical: path },
    // Only verses with published explanations are worth indexing.
    robots: published ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: `${reference} | ${site.name}`, description, url: absoluteUrl(path), type: "article" },
    twitter: { title: `${reference} | ${site.name}`, description },
  };
}

export default async function VersePage({ params, searchParams }: PageProps<"/bible/[book]/[chapter]/[verse]">) {
  const { book, chapter, verse } = await params;
  const ref = parseRef(book, chapter, verse);
  if (!ref) notFound();

  const text = await getVerseText(ref.book.slug, ref.chapter, ref.verse);
  if (!text) notFound();

  const reference = formatRef(ref);
  const path = verseHref(ref);
  const { prev, next } = adjacentRefs(ref);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Bible", item: absoluteUrl("/bible") },
            { "@type": "ListItem", position: 2, name: ref.book.name, item: absoluteUrl(`/bible/${ref.book.slug}`) },
            {
              "@type": "ListItem",
              position: 3,
              name: `Chapter ${ref.chapter}`,
              item: absoluteUrl(chapterHref(ref.book, ref.chapter)),
            },
            { "@type": "ListItem", position: 4, name: reference, item: absoluteUrl(path) },
          ],
        }}
      />
      <VerseBand verseRef={ref} />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-12 pb-24 sm:px-8 md:pt-16 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
        <article className="min-w-0">
          {/* Scripture: public, verbatim */}
          <header className="animate-rise md:pl-16">
            <h1 className="font-display text-[2.5rem] leading-none font-normal tracking-[-0.02em] sm:text-[3.25rem]">
              {reference}
            </h1>
            {/* The verse as a page of a Bible, with the ribbon marking it */}
            <figure className="relative mt-8 rounded-[var(--radius-sheet)] bg-leaf px-6 pt-7 pb-6 ring-1 ring-rule sm:px-10 sm:pt-9">
              <span aria-hidden className="ribbon ribbon-drop absolute -top-px right-8 h-20 sm:right-12" />
              <blockquote className="pr-8 sm:pr-12">
                <p className="font-scripture text-[1.5rem] leading-[1.6] text-ink sm:text-[1.875rem]">
                  <sup className="mr-1.5 align-super font-sans text-[0.45em] font-medium text-gilt-deep">
                    {ref.verse}
                  </sup>
                  {text}
                </p>
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                <span className="text-sm text-mist">World English Bible, public domain</span>
                <ShareActions title={`${reference} | ${site.name}`} path={path} />
              </figcaption>
            </figure>
          </header>

          <div className="mt-10">
            <Suspense fallback={<LayersSkeleton />}>
              <VerseLayers verseRef={ref} searchParams={searchParams} />
            </Suspense>
          </div>
        </article>

        <aside className="lg:pt-24" aria-label="Verse navigation">
          <div className="space-y-8 lg:sticky lg:top-28">
            <nav aria-label="Layers on this page" className="hidden lg:block">
              <p className="text-sm text-mist">On this page</p>
              <ul className="mt-3 space-y-1 border-l border-rule">
                {LAYERS.map((l) => {
                  const Icon = LAYER_ICONS[l.key];
                  return (
                    <li key={l.key}>
                      <a
                        href={`#layer-${l.key}`}
                        className="-ml-px flex h-8 items-center gap-2 border-l border-transparent pl-4 text-sm text-slate transition-colors hover:border-navy hover:text-navy"
                      >
                        <Icon className="size-4" strokeWidth={1.5} aria-hidden />
                        {l.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {prev && (
                <Link
                  href={verseHref(prev)}
                  className="group rounded-[12px] bg-sheet p-4 ring-1 ring-rule transition-colors hover:bg-raised"
                >
                  <span className="flex items-center gap-1.5 text-sm text-mist">
                    <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden />
                    Previous verse
                  </span>
                  <span className="mt-1 block text-[0.9375rem] font-medium text-ink">{formatRef(prev)}</span>
                </Link>
              )}
              {next && (
                <Link
                  href={verseHref(next)}
                  className="group col-start-2 rounded-[12px] bg-sheet p-4 text-right ring-1 ring-rule transition-colors hover:bg-raised lg:col-start-1 lg:text-left"
                >
                  <span className="flex items-center justify-end gap-1.5 text-sm text-mist lg:justify-start">
                    Next verse
                    <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="mt-1 block text-[0.9375rem] font-medium text-ink">{formatRef(next)}</span>
                </Link>
              )}
            </div>
            <Link
              href={chapterHref(ref.book, ref.chapter)}
              className="flex items-center gap-2 text-sm font-medium text-navy transition-colors hover:text-navy-700"
            >
              <BookOpen className="size-4" strokeWidth={1.5} aria-hidden />
              Read all of {ref.book.slug === "psalms" ? "Psalm" : `${ref.book.name} chapter`} {ref.chapter}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
