import { Hourglass, Info } from "lucide-react";
import Link from "next/link";
import { getTier } from "@/lib/auth/session";
import { formatRef, verseHref, type VerseRef } from "@/lib/bible/books";
import { getPublishedRefs, getVerseContent } from "@/lib/content/verse-content";
import { LockedLayer, OpenLayer, RegisterLayer, UpgradePrompt } from "./layer-cards";

/**
 * The explanation layers for one verse, rendered for the current reader.
 * Reads the session, so it streams in behind a Suspense boundary.
 */
export async function VerseLayers({
  verseRef,
  searchParams,
}: {
  verseRef: VerseRef;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [tier, sp] = await Promise.all([getTier(), searchParams]);
  const content = await getVerseContent(verseRef, tier);
  const path = verseHref(verseRef);
  const reference = formatRef(verseRef);
  const celebrate = sp.welcome === "premium" && tier === "premium";

  if (content.status === "unavailable") {
    return (
      <div className="md:pl-16">
        <Unavailable reference={reference} />
      </div>
    );
  }

  return (
    <div className="relative md:pl-16">
      <div aria-hidden className="absolute top-7 bottom-16 left-[1.0625rem] hidden w-px bg-rule-strong md:block" />
      {celebrate && (
        <p
          role="status"
          className="layer-enter mb-6 rounded-[var(--radius-control)] bg-success-wash px-5 py-4 text-success"
        >
          Premium is active. Every layer of {reference} is now open
        </p>
      )}
      <div className="space-y-6">
        {content.layers.map((layer, i) => {
          const card =
            layer.state === "open" ? (
              <OpenLayer key={layer.key} keyName={layer.key} text={layer.text} index={i} celebrate={celebrate} />
            ) : layer.state === "register" ? (
              <RegisterLayer key={layer.key} keyName={layer.key} index={i} next={path} />
            ) : (
              <LockedLayer key={layer.key} keyName={layer.key} index={i} next={path} />
            );
          // The upgrade prompt sits immediately below the free explanation.
          if (layer.key === "simple" && tier === "free") {
            return [card, <UpgradePrompt key="upgrade" next={path} reference={reference} />];
          }
          return card;
        })}
      </div>
      {content.sample && (
        <p className="mt-8 flex items-start gap-2 text-sm text-slate">
          <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden />
          Sample explanation shown for design review. It will be replaced by the reviewed content from the master
          workbook.
        </p>
      )}
    </div>
  );
}

async function Unavailable({ reference }: { reference: string }) {
  const suggestions = (await getPublishedRefs()).slice(0, 6);
  return (
    <section
      aria-labelledby="unavailable-title"
      className="layer-enter rounded-[var(--radius-sheet)] bg-sheet p-6 ring-1 ring-rule sm:p-8"
    >
      <Hourglass className="size-5 text-mist" strokeWidth={1.5} aria-hidden />
      <h2 id="unavailable-title" className="mt-4 text-2xl font-medium">
        Explanations for {reference} are on their way
      </h2>
      <p className="mt-3 max-w-[60ch] leading-relaxed text-slate">
        The Scripture above is complete. The explanations for this verse are still being written and reviewed, and
        they’ll appear here once they’re ready. In the meantime, these verses have every layer:
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {suggestions.map((r) => (
          <li key={verseHref(r)}>
            <Link
              href={verseHref(r)}
              className="inline-flex h-9 items-center rounded-[var(--radius-control)] px-3 text-sm font-medium text-navy ring-1 ring-rule-strong transition-colors ring-inset hover:bg-raised"
            >
              {formatRef(r)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LayersSkeleton() {
  return (
    <div className="space-y-6 md:pl-16" aria-busy="true" aria-label="Loading explanations">
      {[0, 1, 2].map((i) => (
        <div key={i} className="rounded-[var(--radius-sheet)] bg-sheet p-8 ring-1 ring-rule">
          <div className="ghost-line w-1/3" />
          <div className="mt-6 space-y-3">
            <div className="ghost-line w-full" />
            <div className="ghost-line w-[88%]" />
          </div>
        </div>
      ))}
    </div>
  );
}
