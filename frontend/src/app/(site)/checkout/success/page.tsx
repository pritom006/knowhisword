import { Check } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { describeNext } from "@/components/auth/return-notice";
import { ButtonLink } from "@/components/ui/button";
import { getSession, hasPremium } from "@/lib/auth/session";
import { LAYERS } from "@/lib/content/layers";
import { PLANS } from "@/lib/billing/plans";
import { safeNext } from "@/lib/navigation";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Premium is active", robots: { index: false } };
export const instant = false;

export default async function CheckoutSuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  const sp = await searchParams;
  const session = await getSession();
  if (!session?.subscription || !hasPremium(session)) redirect("/pricing");

  const next = safeNext(sp.next, "/");
  const plan = PLANS[session.subscription.interval];
  const isVerse = next.startsWith("/bible/");
  const returnLabel = describeNext(next)?.match(/back to (.+)$/)?.[1];

  return (
    <section className="mx-auto max-w-xl animate-rise px-5 py-20 sm:px-8 md:py-28">
      <span className="grid size-12 place-items-center rounded-full bg-success-wash text-success">
        <Check className="size-6" strokeWidth={1.5} aria-hidden />
      </span>
      <h1 className="mt-6 text-[2.5rem] leading-tight font-normal">Premium is active</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate">
        Thank you, {session.name}. Your {plan.name} plan has started and a receipt is on its way to {session.email}.
      </p>

      <dl className="mt-8 divide-y divide-rule rounded-[var(--radius-sheet)] bg-sheet px-6 ring-1 ring-rule">
        <div className="flex justify-between gap-4 py-4">
          <dt className="text-slate">Plan</dt>
          <dd className="font-medium">
            {plan.price} {plan.per}
          </dd>
        </div>
        <div className="flex justify-between gap-4 py-4">
          <dt className="text-slate">Next payment</dt>
          <dd className="font-medium">{formatDate(session.subscription.periodEnd)}</dd>
        </div>
        <div className="py-4">
          <dt className="text-slate">Now open on every published verse</dt>
          <dd className="mt-2 text-ink">{LAYERS.map((l) => l.title).join(", ")}</dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        {isVerse && returnLabel ? (
          <ButtonLink href={`${next}?welcome=premium`} size="lg">
            Return to {returnLabel}
          </ButtonLink>
        ) : (
          <ButtonLink href="/#choose" size="lg">
            Choose a verse
          </ButtonLink>
        )}
        <ButtonLink href="/account/subscription" variant="secondary" size="lg">
          Manage subscription
        </ButtonLink>
      </div>
    </section>
  );
}
