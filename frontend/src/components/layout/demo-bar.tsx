import { Suspense } from "react";
import { getSession, tierOf } from "@/lib/auth/session";
import { site } from "@/lib/site";
import { DemoBarClient } from "./demo-bar-client";

/**
 * Design-review helper, visible only in demo mode. Lets the client switch
 * between visitor, free, premium and admin views without real accounts.
 */
export function DemoBar() {
  if (!site.demoMode) return null;
  return (
    <Suspense fallback={null}>
      <DemoBarLoader />
    </Suspense>
  );
}

async function DemoBarLoader() {
  const session = await getSession();
  let current = "visitor";
  if (session?.role === "admin") current = "admin";
  else if (session?.subscription?.status === "cancelled" && tierOf(session) === "premium")
    current = "premium-cancelled";
  else if (session?.subscription?.status === "past_due") current = "premium-past-due";
  else if (session) current = tierOf(session);
  return <DemoBarClient current={current} />;
}
