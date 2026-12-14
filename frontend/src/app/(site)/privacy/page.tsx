import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="14 December 2026">
      <h2>What we collect</h2>
      <p>We keep as little about you as possible:</p>
      <ul>
        <li>Your name and email address, so you can sign in and we can send account emails.</li>
        <li>Your subscription status, so we know which layers to show you.</li>
        <li>Basic technical logs, such as IP address and browser type, kept for security for up to 30 days.</li>
      </ul>
      <h2>Payments</h2>
      <p>
        Payments are processed by our payment provider. Your card details go directly to them. We never see or store
        them.
      </p>
      <h2>Cookies</h2>
      <p>We use one essential cookie to keep you signed in. We don’t use advertising or tracking cookies.</p>
      <h2>Your rights</h2>
      <p>
        You can see, correct or delete your personal data at any time from your account, or by emailing{" "}
        {site.contactEmail}. You can also complain to the Information Commissioner’s Office (ICO).
      </p>
      <h2>Contact</h2>
      <p>Questions about privacy: {site.contactEmail}</p>
    </LegalPage>
  );
}
