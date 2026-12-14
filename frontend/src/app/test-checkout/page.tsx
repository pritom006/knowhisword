import { CreditCard, FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SubmitButton } from "@/components/ui/submit-button";
import { getSession } from "@/lib/auth/session";
import { completeTestPayment } from "@/lib/billing/actions";
import { getPlan } from "@/lib/billing/plans";
import { safeNext } from "@/lib/navigation";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Test checkout", robots: { index: false, follow: false } };
export const instant = false;

/**
 * Stand-in for the payment provider's hosted checkout (e.g. Stripe Checkout).
 * It takes no card details: it only simulates the provider's result so the
 * success, failure and return-to-verse flows can be reviewed.
 */
export default async function TestCheckoutPage({ searchParams }: PageProps<"/test-checkout">) {
  if (!site.demoMode) redirect("/pricing");
  const sp = await searchParams;
  const plan = getPlan(sp.plan);
  const next = safeNext(sp.next, "/");
  const session = await getSession();
  if (!plan) redirect("/pricing");
  if (!session) redirect(`/register?next=${encodeURIComponent(`/checkout?plan=${plan.interval}`)}`);

  return (
    <div className="min-h-dvh bg-[#f6f8fa]">
      <div className="bg-[#fff4d6] px-5 py-3 text-center text-sm font-medium text-[#6b4a00]">
        <FlaskConical className="mr-1.5 inline size-4 align-[-3px]" aria-hidden />
        Test checkout for design review. On the live site this page is hosted by the payment provider. No card is taken.
      </div>
      <main id="main" className="mx-auto grid max-w-4xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2">
        <div>
          <Link
            href={`/checkout?plan=${plan.interval}&next=${encodeURIComponent(next)}`}
            className="text-sm text-slate hover:text-ink"
          >
            Back to {site.name}
          </Link>
          <p className="mt-8 text-slate">Subscribe to {plan.name}</p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-medium text-ink">{plan.price}</span>
            <span className="text-slate">{plan.per}</span>
          </p>
          <p className="mt-6 text-sm text-slate">{plan.renewal}</p>
        </div>
        <div className="rounded-xl bg-white p-7 shadow-sheet ring-1 ring-rule">
          <p className="flex items-center gap-2 font-medium text-ink">
            <CreditCard className="size-5 text-slate" aria-hidden />
            Simulate the payment result
          </p>
          <p className="mt-2 text-sm text-slate">Paying as {session.email}</p>
          <form action={completeTestPayment} className="mt-6 space-y-3">
            <input type="hidden" name="plan" value={plan.interval} />
            <input type="hidden" name="next" value={next} />
            <SubmitButton
              name="outcome"
              value="success"
              size="lg"
              className="w-full bg-[#0f5bd8] hover:bg-[#0b4bb5]"
              pendingLabel="Processing…"
            >
              Pay {plan.price} (test success)
            </SubmitButton>
            <SubmitButton
              name="outcome"
              value="declined"
              variant="secondary"
              size="lg"
              className="w-full"
              pendingLabel="Processing…"
            >
              Simulate a declined card
            </SubmitButton>
          </form>
        </div>
      </main>
    </div>
  );
}
