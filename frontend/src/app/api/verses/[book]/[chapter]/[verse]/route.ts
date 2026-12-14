import { NextResponse } from "next/server";
import { getTier } from "@/lib/auth/session";
import { formatRef, parseRef } from "@/lib/bible/books";
import { getVerseText } from "@/lib/bible/scripture";
import { getVerseContent } from "@/lib/content/verse-content";

/**
 * GET /api/verses/genesis/1/3
 * Returns Scripture plus only the layers the caller is entitled to read.
 * Locked layers come back as { state: "locked" } with no text.
 */
export async function GET(_req: Request, ctx: RouteContext<"/api/verses/[book]/[chapter]/[verse]">) {
  const { book, chapter, verse } = await ctx.params;
  const ref = parseRef(book, chapter, verse);
  if (!ref) return NextResponse.json({ error: "Verse not found" }, { status: 404 });

  const [tier, scripture] = await Promise.all([getTier(), getVerseText(ref.book.slug, ref.chapter, ref.verse)]);
  const content = await getVerseContent(ref, tier);

  return NextResponse.json(
    { reference: formatRef(ref), translation: "WEB", scripture, tier, content },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
