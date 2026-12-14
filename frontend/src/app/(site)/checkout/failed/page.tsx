import { CreditCard } from "lucide-react";
import type { Metadata } from "next";
import { Alert } from "@/components/ui/alert";
import { ButtonLink } from "@/components/ui/button";
import { getPlan, PLANS } from "@/lib/billing/plans";
import { safeNext } from "@/lib/navigation";

export const metadata: Metadata = { title: "Payment not completed", robots: { index: false } };
export const instant = false;

export default async function CheckoutFailedPage({ searchParams }: PageProps<"/checkout/failed">) {
  const sp = await searchParams;
  const plan = getPlan(sp.plan) ?? PLANS.annual;
  const next = safeNext(sp.next, "/");
  const retry = `/checkout?plan=${plan.interval}${next !== "/" ? `&next=${encodeURIComponent(next)}` : ""}`;

  return (
    <div className="mx-auto max-w-xl px-5 py-20 sm:px-8 md:py-28">
      <span className="grid size-14 place-items-center rounded-full bg-danger-wash text-danger ring-1 ring-danger/25 ring-inset">
        <CreditCard className="size-6" aria-hidden />
      </span>
      <h1 className="mt-6 text-[2.4rem] leading-tight font-medium">Your payment didn’t go through</h1>
      <p className="mt-4 text-lg text-slate">
        Your card was declined, so you haven’t been charged and your plan hasn’t changed.
      </p>
      <Alert tone="info" title="Things to check" className="mt-8">
        <ul className="list-disc space-y-1 pl-4">
          <li>The card number, expiry date and security code are correct.</li>
          <li>The card has enough funds and allows online payments.</li>
          <li>Your bank hasn’t sent an approval request to your phone.</li>
        </ul>
      </Alert>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href={retry} size="lg">
          Try again
        </ButtonLink>
        <ButtonLink href={next !== "/" ? next : "/pricing"} variant="secondary" size="lg">
          {next.startsWith("/bible/") ? "Back to your verse" : "Back to plans"}
        </ButtonLink>
      </div>
    </div>
  );
}
