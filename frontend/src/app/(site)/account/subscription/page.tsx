import { Crown } from "lucide-react";
import type { Metadata } from "next";
import { ConfirmDialog } from "@/components/account/account-forms";
import { Panel } from "@/components/account/panel";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { getSession, hasPremium } from "@/lib/auth/session";
import { cancelSubscription, resumeSubscription, retryPayment } from "@/lib/billing/actions";
import { FREE_FEATURES, PLANS, PREMIUM_FEATURES } from "@/lib/billing/plans";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Subscription", robots: { index: false } };
export const instant = false;

export default async function SubscriptionPage({ searchParams }: PageProps<"/account/subscription">) {
  const [session, sp] = await Promise.all([getSession(), searchParams]);
  if (!session) return null;
  const sub = session.subscription;

  // Free member, or premium that has fully expired
  if (!sub || !hasPremium(session)) {
    return (
      <div className="space-y-8">
        {sub && (
          <Alert tone="info" title="Your premium plan has ended">
            It ended on {formatDate(sub.periodEnd)}. Subscribe again any time to reopen every layer.
          </Alert>
        )}
        <Panel
          title="Free plan"
          description="You can read Scripture and the simple explanation of every published verse."
        >
          <ul className="space-y-2 text-[0.95rem]">
            {FREE_FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="mt-8 rounded-[var(--radius-control)] bg-gilt-wash p-6 ring-1 ring-gilt/40 ring-inset">
            <p className="flex items-center gap-2 font-medium text-gilt-deep">
              <Crown className="size-4" aria-hidden /> Premium adds
            </p>
            <ul className="mt-3 grid gap-1.5 text-[0.95rem] text-ink sm:grid-cols-2">
              {PREMIUM_FEATURES.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href="/checkout?plan=annual" variant="gilt">
                £9.99 a year (best value)
              </ButtonLink>
              <ButtonLink href="/checkout?plan=monthly" variant="secondary">
                £0.99 a month
              </ButtonLink>
            </div>
          </div>
        </Panel>
      </div>
    );
  }

  const plan = PLANS[sub.interval];
  const status = {
    active: <Badge tone="success">Active</Badge>,
    cancelled: <Badge tone="gilt">Cancelled</Badge>,
    past_due: <Badge tone="danger">Payment failed</Badge>,
  }[sub.status];

  return (
    <div className="space-y-8">
      {sp.cancelled && (
        <Alert tone="success" title="Your subscription is cancelled">
          You won’t be charged again. Premium stays open until {formatDate(sub.periodEnd)}.
        </Alert>
      )}
      {sp.resumed && <Alert tone="success">Your subscription will renew as normal.</Alert>}
      {sp.updated && <Alert tone="success">Payment received. Thank you, your plan is active again.</Alert>}

      {sub.status === "past_due" && (
        <Alert tone="error" title="We couldn't take your last payment">
          We’ll try again in a few days. To keep premium after {formatDate(sub.periodEnd)}, update your payment method.
        </Alert>
      )}

      <Panel title={plan.name}>
        <div className="-mt-4 mb-6">{status}</div>
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          <Item label="Price">
            {plan.price} {plan.per}
          </Item>
          <Item
            label={
              sub.status === "cancelled" ? "Premium ends" : sub.status === "past_due" ? "Access until" : "Next payment"
            }
          >
            {formatDate(sub.periodEnd)}
          </Item>
          <Item label="Billing email">{session.email}</Item>
          <Item label="Payment method">Visa ending 4242</Item>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-rule pt-6">
          {sub.status === "active" && (
            <ConfirmDialog
              trigger="Cancel subscription"
              title="Cancel premium?"
              body={
                <>
                  You won’t be charged again. You’ll keep every layer until{" "}
                  <strong className="text-ink">{formatDate(sub.periodEnd)}</strong>, then your account will move to the
                  free plan.
                </>
              }
              confirmLabel="Cancel subscription"
              action={cancelSubscription}
            />
          )}
          {sub.status === "cancelled" && (
            <form action={resumeSubscription}>
              <SubmitButton>Resume subscription</SubmitButton>
            </form>
          )}
          {sub.status === "past_due" && (
            <form action={retryPayment}>
              <SubmitButton variant="gilt">Update payment method</SubmitButton>
            </form>
          )}
        </div>
        <p className="mt-4 text-sm text-slate">
          Card details are managed securely by our payment provider. A receipt is emailed after every payment.
        </p>
      </Panel>
    </div>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-slate">{label}</dt>
      <dd className="mt-0.5 font-medium text-ink">{children}</dd>
    </div>
  );
}
