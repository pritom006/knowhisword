import type { Metadata } from "next";
import { DeleteAccount, ProfileForm } from "@/components/account/account-forms";
import { Panel } from "@/components/account/panel";
import { Alert } from "@/components/ui/alert";
import { getSession } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Your profile", robots: { index: false } };
export const instant = false;

export default async function ProfilePage({ searchParams }: PageProps<"/account">) {
  const [session, sp] = await Promise.all([getSession(), searchParams]);
  if (!session) return null;
  return (
    <div className="space-y-8">
      {sp.welcome && (
        <Alert tone="success" title={`Welcome, ${session.name}.`}>
          Your free account is ready. Simple explanations are now open on every published verse.
        </Alert>
      )}
      <Panel title="Profile" description="We only keep your name and email address.">
        <ProfileForm name={session.name} email={session.email} />
      </Panel>
      <Panel title="Delete account" description="Permanently remove your account and personal details.">
        <DeleteAccount />
      </Panel>
    </div>
  );
}
