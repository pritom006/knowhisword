import { BookmarkCheck } from "lucide-react";
import { formatRef, parseRef } from "@/lib/bible/books";
import { getPlan } from "@/lib/billing/plans";

/** Tells the reader where they'll land afterwards, so the chosen verse is never lost. */
export function describeNext(next: string): string | null {
  const verse = next.match(/^\/bible\/([\w-]+)\/(\d+)\/(\d+)/);
  if (verse) {
    const ref = parseRef(verse[1], verse[2], verse[3]);
    return ref ? `You’ll go straight back to ${formatRef(ref)}` : null;
  }
  if (next.startsWith("/checkout")) {
    const url = new URL(next, "https://x.local");
    const plan = getPlan(url.searchParams.get("plan"));
    return plan ? `Next, you’ll review your ${plan.name} plan, ${plan.price} ${plan.per}` : null;
  }
  return null;
}

export function ReturnNotice({ next }: { next: string }) {
  const message = describeNext(next);
  if (!message) return null;
  return (
    <p className="flex items-start gap-2.5 rounded-[var(--radius-control)] bg-sheet px-4 py-3 text-sm text-ink ring-1 ring-rule ring-inset">
      <BookmarkCheck className="mt-0.5 size-4 shrink-0 text-mist" strokeWidth={1.5} aria-hidden />
      {message}
    </p>
  );
}
