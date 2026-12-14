import "server-only";
import { cacheLife } from "next/cache";
import { sampleExplanations, type ExplanationRecord } from "@/data/content/sample-explanations";
import { getBook, type VerseRef } from "../bible/books";
import { LAYERS, canRead, type LayerKey, type Tier } from "./layers";

/**
 * Data access layer for verse explanations.
 *
 * Entitlements are enforced here, on the server. A layer the reader cannot
 * open is returned without its text, so premium content never reaches the
 * HTML, the RSC payload or the API.
 */
export type LayerView =
  | { key: LayerKey; state: "open"; text: string }
  | { key: LayerKey; state: "register" }
  | { key: LayerKey; state: "locked" };

export type VerseContentView =
  { status: "unavailable" } | { status: "published"; sample: boolean; layers: LayerView[] };

async function getPublishedRecord(bookSlug: string, chapter: number, verse: number) {
  "use cache";
  cacheLife("hours");
  // Replace with a database query once the workbook import is connected.
  const record = sampleExplanations.find((r) => r.book === bookSlug && r.chapter === chapter && r.verse === verse);
  return record?.status === "published" && isComplete(record) ? record : null;
}

function isComplete(r: ExplanationRecord) {
  return Boolean(r.simple && r.child && r.context && r.application);
}

export async function getVerseContent(ref: VerseRef, tier: Tier): Promise<VerseContentView> {
  const record = await getPublishedRecord(ref.book.slug, ref.chapter, ref.verse);
  if (!record) return { status: "unavailable" };

  const layers: LayerView[] = LAYERS.map((layer) => {
    if (canRead(tier, layer)) return { key: layer.key, state: "open", text: record[layer.key]! };
    if (tier === "visitor" && layer.minTier === "free") return { key: layer.key, state: "register" };
    return { key: layer.key, state: "locked" };
  });

  return { status: "published", sample: record.sample, layers };
}

export async function hasPublishedContent(ref: VerseRef) {
  return Boolean(await getPublishedRecord(ref.book.slug, ref.chapter, ref.verse));
}

/** Published verses only: used for the sitemap and build-time prerendering. */
export async function getPublishedRefs(): Promise<VerseRef[]> {
  "use cache";
  cacheLife("hours");
  return sampleExplanations
    .filter((r) => r.status === "published" && isComplete(r))
    .flatMap((r) => {
      const book = getBook(r.book);
      return book ? [{ book, chapter: r.chapter, verse: r.verse }] : [];
    });
}
