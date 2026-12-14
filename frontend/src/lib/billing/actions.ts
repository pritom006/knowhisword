"use server";

import { redirect } from "next/navigation";
import { getSession, setSession } from "../auth/session";
import { safeNext, withNext } from "../navigation";
import { getPlan } from "./plans";

/*
 * Billing actions.
 * In production, startCheckout creates a hosted Checkout Session with the
 * payment provider and redirects to it. Premium is granted only by the
 * verified webhook (checkout.session.completed / invoice.paid), never by the
 * redirect back. The demo simulates the hosted page at /test-checkout.
 */

function addPeriod(interval: "monthly" | "annual") {
  const d = new Date();
  if (interval === "annual") d.setFullYear(d.getFullYear() + 1);
  else d.setMonth(d.getMonth() + 1);
  return d.toISOString();
}

export async function startCheckout(formData: FormData) {
  const plan = getPlan(formData.get("plan"));
  const next = safeNext(formData.get("next"), "/");
  if (!plan) redirect("/pricing");

  const session = await getSession();
  if (!session) {
    redirect(withNext("/register", `/checkout?plan=${plan.interval}&next=${encodeURIComponent(next)}`));
  }
  redirect(`/test-checkout?plan=${plan.interval}&next=${encodeURIComponent(next)}`);
}

/** Demo stand-in for the provider's webhook + success redirect. */
export async function completeTestPayment(formData: FormData) {
  const plan = getPlan(formData.get("plan"));
  const next = safeNext(formData.get("next"), "/");
  const outcome = formData.get("outcome");
  const session = await getSession();
  if (!plan || !session) redirect("/pricing");

  if (outcome !== "success") {
    redirect(`/checkout/failed?plan=${plan.interval}&next=${encodeURIComponent(next)}`);
  }

  await setSession({
    ...session,
    subscription: { interval: plan.interval, status: "active", periodEnd: addPeriod(plan.interval) },
  });
  redirect(`/checkout/success?plan=${plan.interval}&next=${encodeURIComponent(next)}`);
}

export async function cancelSubscription() {
  const session = await getSession();
  if (!session?.subscription) redirect("/account/subscription");
  await setSession({ ...session, subscription: { ...session.subscription, status: "cancelled" } });
  redirect("/account/subscription?cancelled=1");
}

export async function resumeSubscription() {
  const session = await getSession();
  if (!session?.subscription) redirect("/account/subscription");
  await setSession({ ...session, subscription: { ...session.subscription, status: "active" } });
  redirect("/account/subscription?resumed=1");
}

/** Demo: the provider's billing portal would update the card and retry the charge. */
export async function retryPayment() {
  const session = await getSession();
  if (!session?.subscription) redirect("/account/subscription");
  await setSession({
    ...session,
    subscription: { ...session.subscription, status: "active", periodEnd: addPeriod(session.subscription.interval) },
  });
  redirect("/account/subscription?updated=1");
}
