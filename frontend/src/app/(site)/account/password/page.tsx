import type { Metadata } from "next";
import { PasswordForm } from "@/components/account/account-forms";
import { Panel } from "@/components/account/panel";

export const metadata: Metadata = { title: "Change password", robots: { index: false } };

export default function PasswordPage() {
  return (
    <Panel title="Change password" description="Choose a password you don't use anywhere else.">
      <PasswordForm />
    </Panel>
  );
}
