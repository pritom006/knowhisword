import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { getViewer } from "@/lib/auth/session";
import { AccountControls } from "./account-controls";
import { MobileNav } from "./mobile-nav";

export const NAV_LINKS = [
  { href: "/bible", label: "Browse the Bible" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "Questions" },
];

export function SiteHeader({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <header className={dark ? "relative z-40 bg-night text-white" : "sticky top-0 z-40 border-b border-rule bg-paper"}>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 sm:px-8 lg:gap-8">
        <Logo tone={tone} />
        <nav aria-label="Main" className="hidden flex-1 lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={
                    dark
                      ? "rounded-md px-3 py-2 text-[0.9375rem] text-white/75 transition-colors hover:text-white"
                      : "rounded-md px-3 py-2 text-[0.9375rem] text-slate transition-colors hover:text-ink"
                  }
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Suspense fallback={<div className="h-9 w-9 sm:w-40" aria-hidden />}>
            <AccountArea dark={dark} />
          </Suspense>
          <MobileNav links={NAV_LINKS} dark={dark} />
        </div>
      </div>
    </header>
  );
}

async function AccountArea({ dark }: { dark: boolean }) {
  const viewer = await getViewer();
  return <AccountControls viewer={viewer} dark={dark} />;
}
