import { MailCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "@/components/auth/auth-heading";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Check your email", robots: { index: false } };
export const instant = false;

export default async function CheckEmailPage({ searchParams }: PageProps<"/check-email">) {
  const raw = (await searchParams).email;
  const email = typeof raw === "string" ? raw.slice(0, 120) : null;
  return (
    <>
      <span className="mb-6 grid size-14 place-items-center rounded-full bg-gilt-wash text-gilt-deep ring-1 ring-gilt/40 ring-inset">
        <MailCheck className="size-6" aria-hidden />
      </span>
      <AuthHeading title="Check your email">
        If {email ? <strong className="text-ink">{email}</strong> : "that address"} has an account, we’ve sent a link to
        reset your password. It expires in one hour.
      </AuthHeading>
      <div className="space-y-4 text-sm text-slate">
        <p>Can’t find it? Check your spam folder, or try again in a few minutes.</p>
        {site.demoMode && (
          <p>
            Demo: no email is sent.{" "}
            <Link href="/reset-password" className="font-medium text-navy underline underline-offset-2">
              Open the reset page
            </Link>
          </p>
        )}
      </div>
      <Link href="/sign-in" className={buttonClass({ variant: "secondary", size: "lg", className: "mt-8 w-full" })}>
        Back to sign in
      </Link>
    </>
  );
}
