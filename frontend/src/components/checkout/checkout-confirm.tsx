"use client";

import { useState } from "react";
import { SubmitButton } from "@/components/ui/submit-button";
import { startCheckout } from "@/lib/billing/actions";

/** Payment can't start until the reader confirms they understand auto-renewal. */
export function CheckoutConfirm({ plan, next, signedIn }: { plan: string; next: string; signedIn: boolean }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <form action={startCheckout} className="mt-6 space-y-4">
      <input type="hidden" name="plan" value={plan} />
      <input type="hidden" name="next" value={next} />
      <label className="flex items-start gap-3 text-sm text-ink">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-navy"
        />
        I understand my subscription renews automatically until I cancel.
      </label>
      <SubmitButton
        variant="gilt"
        size="lg"
        className="w-full"
        disabled={!agreed}
        pendingLabel="Opening secure checkout…"
      >
        {signedIn ? "Continue to secure payment" : "Create account and continue"}
      </SubmitButton>
      {!signedIn && (
        <p className="text-xs text-slate">You’ll create a free account first so your premium access has a home.</p>
      )}
    </form>
  );
}
