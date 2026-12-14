import type { Metadata } from "next";
import { AuthHeading } from "@/components/auth/auth-heading";
import { SignInForm } from "@/components/auth/auth-forms";
import { ReturnNotice } from "@/components/auth/return-notice";
import { safeNext } from "@/lib/navigation";

export const metadata: Metadata = { title: "Sign in", robots: { index: false }, alternates: { canonical: "/sign-in" } };
export const instant = false;

export default async function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  const sp = await searchParams;
  const next = safeNext(sp.next, "/account");
  return (
    <>
      <AuthHeading title="Welcome back">Sign in to read the explanations for every published verse.</AuthHeading>
      <div className="space-y-6">
        <ReturnNotice next={next} />
        <SignInForm
          next={next}
          notice={sp.reset ? "Your password has been changed. Sign in with your new password." : undefined}
        />
      </div>
    </>
  );
}
