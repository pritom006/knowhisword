import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Terms and subscriptions", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms and subscriptions" updated="14 December 2026">
      <h2>Using KnowHisWords</h2>
      <p>
        Anyone may read the Scripture on this site. Explanations are for personal study and may not be republished
        without permission.
      </p>
      <h2>Scripture text</h2>
      <p>Scripture quotations are from the World English Bible (WEB), which is in the public domain.</p>
      <h2>Premium subscriptions</h2>
      <ul>
        <li>Premium costs £0.99 a month or £9.99 a year, including VAT where it applies.</li>
        <li>Your subscription renews automatically at the end of each period until you cancel.</li>
        <li>We’ll email you before each annual renewal.</li>
      </ul>
      <h2>Cancelling</h2>
      <p>
        Cancel at any time from your account. You keep premium until the end of the period you’ve paid for and won’t be
        charged again.
      </p>
      <h2 id="refunds">Refunds</h2>
      <p>
        You can cancel within 14 days of first subscribing for a full refund. After 14 days, payments are not refunded,
        but you keep access until the end of the paid period.
      </p>
      <h2>Changes to prices</h2>
      <p>We’ll give at least 30 days’ notice of any price change, and it won’t apply until your next renewal.</p>
    </LegalPage>
  );
}
