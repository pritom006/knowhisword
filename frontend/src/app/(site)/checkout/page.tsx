import { Lock, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { describeNext } from "@/components/auth/return-notice";
import { CheckoutConfirm } from "@/components/checkout/checkout-confirm";
import { getSession, hasPremium } from "@/lib/auth/session";
import { CANCELLATION_TERMS, getPlan, PLANS } from "@/lib/billing/plans";
import { safeNext } from "@/lib/navigation";
import { cn, formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Review your plan", robots: { index: false } };
export const instant = false;

function renewalDate(interval: "monthly" | "annual") {
  const d = new Date();
  if (interval === "annual") d.setFullYear(d.getFullYear() + 1);
  else d.setMonth(d.getMonth() + 1);
  return formatDate(d.toISOString());
}

/** Pre-checkout summary: price, interval, renewal and cancellation terms, shown before payment. */
export default async function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  const sp = await searchParams;
  const plan = getPlan(sp.plan) ?? PLANS.annual;
  const next = safeNext(sp.next, "/");
  const session = await getSession();
  if (hasPremium(session)) redirect("/account/subscription");

  const returning = describeNext(next);
  const switchHref = (p: string) => `/checkout?plan=${p}${next !== "/" ? `&next=${encodeURIComponent(next)}` : ""}`;

  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 pb-24 sm:px-8 md:pt-16">
      <ol className="mb-10 flex items-center gap-3 text-sm" aria-label="Checkout progress">
        <li className="font-medium text-navy">1. Review plan</li>
        <li aria-hidden className="h-px w-8 bg-rule-strong" />
        <li className="text-slate">2. Secure payment</li>
        <li aria-hidden className="h-px w-8 bg-rule-strong" />
        <li className="text-slate">3. Back to reading</li>
      </ol>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="text-[2.4rem] leading-tight font-medium tracking-[-0.015em]">Review your plan</h1>
          <p className="mt-3 text-slate">Check the details below. You’ll pay on our payment provider’s secure page.</p>

          <fieldset className="mt-8">
            <legend className="text-sm font-medium text-ink">Billing</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {Object.values(PLANS).map((p) => {
                const current = p.interval === plan.interval;
                return (
                  <Link
                    key={p.interval}
                    href={switchHref(p.interval)}
                    replace
                    scroll={false}
                    aria-current={current ? "true" : undefined}
                    className={cn(
                      "relative rounded-[var(--radius-control)] p-5 transition-shadow ring-inset",
                      current ? "bg-sheet ring-2 ring-navy" : "bg-sheet/60 ring-1 ring-rule-strong hover:ring-navy-500",
                    )}
                  >
                    {p.bestValue && (
                      <span className="absolute top-3 right-4 text-xs font-medium text-gilt-deep">Best value</span>
                    )}
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "grid size-5 place-items-center rounded-full ring-2 ring-inset",
                          current ? "ring-navy" : "ring-rule-strong",
                        )}
                      >
                        {current && <span className="size-2.5 rounded-full bg-navy" />}
                      </span>
                      <span className="font-medium">{p.interval === "annual" ? "Yearly" : "Monthly"}</span>
                    </span>
                    <span className="mt-2 block pl-7.5 text-slate">
                      <span className="font-display text-2xl font-medium text-navy">{p.price}</span> {p.per}
                    </span>
                  </Link>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-8 space-y-4 rounded-[var(--radius-sheet)] bg-sheet p-6 ring-1 ring-rule">
            <h2 className="font-sans text-base font-medium text-ink">Renewal and cancellation</h2>
            <p className="text-[0.95rem] leading-relaxed text-slate">
              {plan.renewal} Your next payment would be on{" "}
              <strong className="text-ink">{renewalDate(plan.interval)}</strong>. We’ll email you before each annual
              renewal.
            </p>
            <p className="text-[0.95rem] leading-relaxed text-slate">{CANCELLATION_TERMS}</p>
            <p className="text-[0.95rem] leading-relaxed text-slate">
              Refunds follow our{" "}
              <Link href="/terms#refunds" className="font-medium text-navy underline underline-offset-2">
                refund policy
              </Link>
              , including your right to cancel within 14 days under UK consumer law.
            </p>
          </div>
        </div>

        <aside className="lg:pt-2">
          <div className="rounded-[var(--radius-sheet)] bg-sheet p-7 shadow-sheet ring-1 ring-rule lg:sticky lg:top-28">
            <h2 className="font-sans text-base font-medium text-ink">Order summary</h2>
            <dl className="mt-5 space-y-3 text-[0.95rem]">
              <Row label="Plan">{plan.name}</Row>
              <Row label="Billed">{plan.interval === "annual" ? "Every year" : "Every month"}</Row>
              <Row label="Renews">{renewalDate(plan.interval)}</Row>
            </dl>
            <div className="mt-5 flex items-baseline justify-between border-t border-rule pt-5">
              <span className="font-medium">Due today</span>
              <span className="font-display text-3xl font-medium text-navy">{plan.price}</span>
            </div>
            <p className="mt-1 text-right text-xs text-slate">Including VAT where it applies</p>

            <CheckoutConfirm plan={plan.interval} next={next} signedIn={Boolean(session)} />

            {returning && (
              <p className="mt-4 text-sm text-slate">
                {returning.replace("You’ll go straight back", "After paying, you’ll go straight back")}
              </p>
            )}

            <ul className="mt-6 space-y-2 border-t border-rule pt-5 text-sm text-slate">
              <li className="flex gap-2">
                <Lock className="mt-0.5 size-4 shrink-0" aria-hidden />
                Card details are entered on the payment provider’s page, never on ours.
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
                Premium starts as soon as your payment is confirmed.
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-slate">{label}</dt>
      <dd className="text-right font-medium text-ink">{children}</dd>
    </div>
  );
}
