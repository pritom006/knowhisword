"use client";

import { FileSpreadsheet, LayoutDashboard, ListChecks, ShieldAlert, Users, ExternalLink } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/import", label: "Import workbook", icon: FileSpreadsheet },
  { href: "/admin/validation", label: "Validation report", icon: ShieldAlert },
  { href: "/admin/content", label: "Review and publish", icon: ListChecks },
  { href: "/admin/members", label: "Members", icon: Users },
];

export function AdminSidebar({ name }: { name: string }) {
  const pathname = usePathname();
  return (
    <aside className="bg-night text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
      <div className="flex items-center justify-between px-5 py-5 lg:block lg:px-6 lg:py-7">
        <Logo tone="dark" />
        <p className="text-xs text-white/50 lg:mt-2">Admin</p>
      </div>
      <nav aria-label="Admin" className="overflow-x-auto px-3 pb-3 lg:flex-1 lg:pb-0">
        <ul className="flex gap-1 lg:flex-col">
          {LINKS.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-[0.95rem] whitespace-nowrap transition-colors",
                    active ? "bg-white/10 font-medium text-white" : "text-white/65 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.5} aria-hidden />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="hidden border-t border-white/10 px-6 py-5 text-sm lg:block">
        <p className="text-white/80">Signed in as {name}</p>
        <Link href="/" className="mt-2 inline-flex items-center gap-1.5 text-white/55 hover:text-white">
          View the site <ExternalLink className="size-3.5" aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
