import { BookMarked, Lock, UserRound } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { LAYER_ICONS } from "@/components/verse/layer-cards";
import { getVerseText } from "@/lib/bible/scripture";
import { LAYERS } from "@/lib/content/layers";
import { SectionHeading } from "./section-heading";

const ACCESS = {
  free: { label: "Free account", icon: UserRound, className: "text-slate" },
  premium: { label: "Premium", icon: Lock, className: "text-gilt-deep" },
} as const;

/**
 * Shows what a verse opens into. Only public Scripture is shown in full:
 * the explanation layers are listed by name so no member content is exposed.
 */
export async function LayerShowcase() {
  const text = await getVerseText("genesis", 1, 3);

  return (
    <section aria-labelledby="layers-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <SectionHeading id="layers-title" title="Every verse opens in five layers">
            Start with the words of Scripture exactly as written. Then go as deep as you like, from a plain explanation
            to the history behind the verse and what it means for your week.
          </SectionHeading>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/bible/genesis/1/3" size="lg">
              Open Genesis 1:3
            </ButtonLink>
            <ButtonLink href="/pricing" variant="secondary" size="lg">
              Compare memberships
            </ButtonLink>
          </div>
        </div>

        <figure>
          <ol
            className="divide-y divide-rule rounded-[var(--radius-sheet)] bg-sheet ring-1 ring-rule"
            aria-label="The five layers of Genesis 1:3"
          >
            <li className="rounded-t-[var(--radius-sheet)] bg-leaf p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  <BookMarked className="size-4 text-mist" strokeWidth={1.5} aria-hidden />
                  Scripture
                </span>
                <span className="text-sm text-success">Open to everyone</span>
              </div>
              <blockquote className="mt-4 font-scripture text-[1.5rem] leading-snug text-ink sm:text-[1.75rem]">
                <sup className="mr-1 font-sans text-[0.5em] font-medium text-gilt-deep">3</sup>
                {text}
              </blockquote>
              <p className="mt-3 text-sm text-mist">Genesis 1:3, World English Bible</p>
            </li>
            {LAYERS.map((layer) => {
              const access = ACCESS[layer.minTier];
              const AccessIcon = access.icon;
              const Icon = LAYER_ICONS[layer.key];
              return (
                <li key={layer.key} className="flex items-center justify-between gap-4 px-6 py-4 sm:px-8">
                  <div className="flex min-w-0 items-start gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-mist" strokeWidth={1.5} aria-hidden />
                    <div className="min-w-0">
                      <p className="text-[0.9375rem] font-medium text-ink">{layer.title}</p>
                      <p className="text-sm text-slate">{layer.summary}</p>
                    </div>
                  </div>
                  <span className={`inline-flex shrink-0 items-center gap-1.5 text-sm ${access.className}`}>
                    <AccessIcon className="size-4" strokeWidth={1.5} aria-hidden />
                    {access.label}
                  </span>
                </li>
              );
            })}
          </ol>
          <figcaption className="mt-4 text-sm text-slate">
            Explanations are added book by book as they’re reviewed.{" "}
            <Link
              href="/#faq"
              className="font-medium text-navy underline decoration-rule-strong underline-offset-4 hover:decoration-navy"
            >
              What’s covered so far
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
