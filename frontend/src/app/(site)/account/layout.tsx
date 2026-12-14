import { redirect } from "next/navigation";
import { AccountNav } from "@/components/account/account-nav";
import { getViewer } from "@/lib/auth/session";

export const instant = false;

export default async function AccountLayout({ children }: LayoutProps<"/account">) {
  const viewer = await getViewer();
  if (!viewer) redirect("/sign-in?next=/account");

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 pb-24 sm:px-8 md:pt-16">
      <h1 className="text-[2.4rem] leading-tight font-normal tracking-[-0.015em]">Your account</h1>
      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[13rem_minmax(0,1fr)]">
        <AccountNav />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
