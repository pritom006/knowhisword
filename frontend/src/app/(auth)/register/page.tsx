import type { Metadata } from "next";
import { AuthHeading } from "@/components/auth/auth-heading";
import { RegisterForm } from "@/components/auth/auth-forms";
import { ReturnNotice } from "@/components/auth/return-notice";
import { safeNext } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Create a free account",
  description: "Create a free KnowHisWords account to read a simple explanation of every published Bible verse.",
  alternates: { canonical: "/register" },
};
export const instant = false;

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const next = safeNext((await searchParams).next, "/");
  return (
    <>
      <AuthHeading title="Create your free account">
        Read the simple explanation of every published verse. No card needed.
      </AuthHeading>
      <div className="space-y-6">
        <ReturnNotice next={next} />
        <RegisterForm next={next} />
      </div>
    </>
  );
}
