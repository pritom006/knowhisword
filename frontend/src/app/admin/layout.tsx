import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { DemoBar } from "@/components/layout/demo-bar";
import { getSession } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | KnowHisWords admin" },
  robots: { index: false, follow: false },
};
export const instant = false;

/** Restricted area: the role is checked on the server for every admin request. */
export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const session = await getSession();
  if (!session) redirect("/sign-in?next=/admin");
  if (session.role !== "admin") redirect("/account?denied=admin");

  return (
    <div className="min-h-dvh bg-paper lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <AdminSidebar name={session.name} />
      <main id="main" className="min-w-0 px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <DemoBar />
    </div>
  );
}
