import "server-only";
import { cacheLife } from "next/cache";
import { scriptureLoaders } from "@/data/scripture";

/**
 * Original WEB Scripture, verbatim. Public content: safe to render in HTML.
 * Cached because Scripture never changes between imports.
 */
export async function getChapterText(bookSlug: string, chapter: number): Promise<string[] | null> {
  "use cache";
  cacheLife("max");
  const load = scriptureLoaders[bookSlug];
  if (!load) return null;
  const text = await load();
  return text[chapter - 1] ?? null;
}

export async function getVerseText(bookSlug: string, chapter: number, verse: number) {
  const verses = await getChapterText(bookSlug, chapter);
  const text = verses?.[verse - 1];
  return text ? text : null;
}
