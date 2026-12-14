import { Check } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import Link from "next/link";
import { FREE_FEATURES, PLANS, PREMIUM_FEATURES, CANCELLATION_TERMS } from "@/lib/billing/plans";
import { withNext } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Free, monthly and annual plans. `next` keeps the reader's verse through checkout. */
export function PlanCards({ next, headingLevel = "h3" }: { next?: string; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const checkout = (plan: string) => `/checkout?plan=${plan}${next ? `&next=${encodeURIComponent(next)}` : ""}`;

  return (
    <div>
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {/* Free */}
        <article className="flex flex-col rounded-[var(--radius-sheet)] bg-sheet p-8 ring-1 ring-rule">
          <H className="text-xl font-medium text-ink">Free</H>
          <p className="mt-1 text-slate">For reading and simple explanations</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="font-display text-5xl font-normal text-navy tabular-nums">£0</span>
          </p>
          <p className="text-sm text-slate">No card needed</p>
          <ul className="mt-8 flex-1 space-y-3">
            {FREE_FEATURES.map((f) => (
              <Feature key={f}>{f}</Feature>
            ))}
          </ul>
          <Link
            href={withNext("/register", next)}
            className={buttonClass({ variant: "secondary", size: "lg", className: "mt-8 w-full" })}
          >
            Create a free account
          </Link>
        </article>

        {/* Monthly */}
        <article className="flex flex-col rounded-[var(--radius-sheet)] bg-sheet p-8 ring-1 ring-rule">
          <H className="text-xl font-medium text-ink">Premium monthly</H>
          <p className="mt-1 text-slate">Every layer, month to month</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="font-display text-5xl font-normal text-navy tabular-nums">{PLANS.monthly.price}</span>
            <span className="text-slate">{PLANS.monthly.per}</span>
          </p>
          <p className="text-sm text-slate">{PLANS.monthly.billed}</p>
          <ul className="mt-8 flex-1 space-y-3">
            <Feature>Everything in Free</Feature>
            {PREMIUM_FEATURES.map((f) => (
              <Feature key={f} premium>
                {f}
              </Feature>
            ))}
          </ul>
          <Link
            href={checkout("monthly")}
            className={buttonClass({ variant: "primary", size: "lg", className: "mt-8 w-full" })}
          >
            Choose monthly
          </Link>
        </article>

        {/* Annual: best value */}
        <article className="relative flex flex-col rounded-[var(--radius-sheet)] bg-night p-8 text-white ring-1 ring-night">
          <div className="flex items-baseline justify-between gap-4">
            <H className="text-xl font-medium text-white">Premium annual</H>
            <span className="text-sm font-medium text-gilt-soft">Best value</span>
          </div>
          <p className="mt-1 text-white/65">Every layer, for a whole year</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="font-display text-5xl font-normal text-white tabular-nums">{PLANS.annual.price}</span>
            <span className="text-white/70">{PLANS.annual.per}</span>
          </p>
          <p className="text-sm text-white/70">{PLANS.annual.billed}. Save £1.89 on monthly.</p>
          <ul className="mt-8 flex-1 space-y-3">
            <Feature dark>Everything in Free</Feature>
            {PREMIUM_FEATURES.map((f) => (
              <Feature key={f} dark premium>
                {f}
              </Feature>
            ))}
          </ul>
          <Link
            href={checkout("annual")}
            className={buttonClass({ variant: "gilt", size: "lg", className: "mt-8 w-full" })}
          >
            Choose annual
          </Link>
        </article>
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-slate">
        Premium renews automatically. {CANCELLATION_TERMS} Prices include VAT where it applies.
      </p>
    </div>
  );
}

function Feature({ children, premium, dark }: { children: React.ReactNode; premium?: boolean; dark?: boolean }) {
  return (
    <li className="flex gap-3">
      <Check
        className={cn(
          "mt-1 size-4 shrink-0",
          premium ? (dark ? "text-gilt-soft" : "text-gilt-deep") : dark ? "text-white/60" : "text-mist",
        )}
        strokeWidth={1.5}
        aria-hidden
      />
      <span className={cn("text-[0.9375rem]", dark ? "text-white/90" : "text-ink")}>{children}</span>
    </li>
  );
}
