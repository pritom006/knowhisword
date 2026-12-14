"use client";

import { ChevronDown, LayoutDashboard, LogOut, Settings, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/button";
import { signOut } from "@/lib/auth/actions";
import type { Viewer } from "@/lib/auth/session";
import { withNext } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Header account area: sign-in for visitors, upgrade and account menu for members. */
export function AccountControls({ viewer, dark }: { viewer: Viewer; dark: boolean }) {
  const pathname = usePathname();
  const next = pathname.startsWith("/bible/") ? pathname : undefined;

  if (!viewer) {
    return (
      <div className="flex items-center gap-1.5">
        <Link
          href={withNext("/sign-in", next)}
          className={cn(
            "rounded-md px-3 py-2 text-[0.9375rem] whitespace-nowrap transition-colors",
            dark ? "text-white/75 hover:text-white" : "text-slate hover:text-ink",
          )}
        >
          Sign in
        </Link>
        <Link
          href={withNext("/register", next)}
          className={buttonClass({
            variant: dark ? "gilt" : "primary",
            size: "sm",
            className: "hidden sm:inline-flex",
          })}
        >
          Join free
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {viewer.tier === "free" && (
        <Link
          href={withNext("/pricing", next)}
          className={buttonClass({ variant: "gilt", size: "sm", className: "hidden sm:inline-flex" })}
        >
          Go premium
        </Link>
      )}
      <AccountMenu viewer={viewer} dark={dark} />
    </div>
  );
}

function AccountMenu({ viewer, dark }: { viewer: NonNullable<Viewer>; dark: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  // Close the menu after navigation or on outside click / Escape.
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        ref.current.open = false;
        ref.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const initials = viewer.name.slice(0, 1).toUpperCase();
  const premium = viewer.tier === "premium";

  return (
    <details ref={ref} className="group relative">
      <summary
        className={cn(
          "flex h-10 cursor-pointer list-none items-center gap-2 rounded-full py-1 pr-2.5 pl-1 transition-colors [&::-webkit-details-marker]:hidden",
          dark ? "hover:bg-white/10" : "hover:bg-raised",
        )}
        aria-label={`Account menu for ${viewer.name}`}
      >
        <span
          className={cn(
            "grid size-8 place-items-center rounded-full text-sm font-medium",
            premium ? "bg-gilt text-night" : "bg-navy text-white",
          )}
        >
          {initials}
        </span>
        <span className={cn("hidden text-sm font-medium sm:inline", dark ? "text-white" : "text-ink")}>
          {viewer.name}
        </span>
        <ChevronDown
          className={cn("size-4 transition-transform group-open:rotate-180", dark ? "text-white/70" : "text-mist")}
          strokeWidth={1.5}
          aria-hidden
        />
      </summary>
      <div className="absolute right-0 z-50 mt-2 w-64 origin-top-right animate-[picker-in_160ms_var(--ease-out-quint)] rounded-[12px] bg-sheet p-2 text-ink shadow-lift ring-1 ring-rule">
        <div className="px-3 pt-2 pb-3">
          <p className="font-medium">{viewer.name}</p>
          <p className="truncate text-sm text-slate">{viewer.email}</p>
          <p className="mt-1">
            {premium ? (
              <span className="text-sm text-gilt-deep">Premium member</span>
            ) : (
              <span className="text-sm text-mist">Free member</span>
            )}
          </p>
        </div>
        <ul className="border-t border-rule pt-1.5">
          <MenuLink href="/account" icon={<UserRound className="size-4" />}>
            Profile
          </MenuLink>
          <MenuLink href="/account/subscription" icon={<Settings className="size-4" />}>
            Subscription
          </MenuLink>
          {viewer.isAdmin && (
            <MenuLink href="/admin" icon={<LayoutDashboard className="size-4" />}>
              Admin
            </MenuLink>
          )}
          <li>
            <form action={signOut}>
              <button
                type="submit"
                className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm hover:bg-paper"
              >
                <LogOut className="size-4 text-slate" aria-hidden />
                Sign out
              </button>
            </form>
          </li>
        </ul>
      </div>
    </details>
  );
}

function MenuLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm hover:bg-paper">
        <span className="text-slate" aria-hidden>
          {icon}
        </span>
        {children}
      </Link>
    </li>
  );
}
