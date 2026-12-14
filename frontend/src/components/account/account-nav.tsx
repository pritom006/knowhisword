"use client";

import { CreditCard, KeyRound, LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/account", label: "Profile", icon: UserRound },
  { href: "/account/password", label: "Password", icon: KeyRound },
  { href: "/account/subscription", label: "Subscription", icon: CreditCard },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Account">
      <ul className="flex flex-wrap gap-1 md:flex-col">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-9 items-center gap-2.5 rounded-[var(--radius-control)] px-3 text-[0.9375rem] whitespace-nowrap transition-colors",
                  active
                    ? "bg-sheet font-medium text-ink ring-1 ring-rule"
                    : "text-slate hover:bg-raised hover:text-ink",
                )}
              >
                <Icon className="size-4" strokeWidth={1.5} aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
        <li className="md:mt-4 md:border-t md:border-rule md:pt-4">
          <form action={signOut}>
            <button
              type="submit"
              className="flex h-9 items-center gap-2.5 rounded-[var(--radius-control)] px-3 text-[0.9375rem] whitespace-nowrap text-slate transition-colors hover:bg-raised hover:text-ink"
            >
              <LogOut className="size-4" strokeWidth={1.5} aria-hidden />
              Sign out
            </button>
          </form>
        </li>
      </ul>
    </nav>
  );
}
