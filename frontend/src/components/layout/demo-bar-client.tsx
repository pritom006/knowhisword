"use client";

import { Eye, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { setPreviewPersona } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";

const PERSONAS = [
  { value: "visitor", label: "Visitor" },
  { value: "free", label: "Free member" },
  { value: "premium", label: "Premium" },
  { value: "premium-cancelled", label: "Premium, cancelled" },
  { value: "premium-past-due", label: "Payment failed" },
  { value: "admin", label: "Admin" },
];

export function DemoBarClient({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const label = PERSONAS.find((p) => p.value === current)?.label ?? "Visitor";

  return (
    <div className="fixed right-4 bottom-4 z-[60] print:hidden">
      {open ? (
        <div className="w-72 animate-[picker-in_180ms_var(--ease-out-quint)] rounded-[var(--radius-sheet)] bg-night p-3 text-white shadow-lift ring-1 ring-white/15">
          <div className="flex items-start justify-between gap-2 px-1">
            <div>
              <p className="text-sm font-medium">Preview as</p>
              <p className="text-xs text-white/60">Design review only. Hidden when demo mode is off.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-7 place-items-center rounded hover:bg-white/10"
            >
              <X className="size-4" aria-hidden />
              <span className="sr-only">Close preview options</span>
            </button>
          </div>
          <form action={setPreviewPersona} className="mt-3 grid grid-cols-2 gap-1.5">
            <input type="hidden" name="back" value={pathname} />
            {PERSONAS.map((p) => (
              <button
                key={p.value}
                type="submit"
                name="persona"
                value={p.value}
                aria-pressed={p.value === current}
                className={cn(
                  "rounded-md px-2.5 py-2 text-left text-xs font-medium ring-1 transition-colors ring-inset",
                  p.value === current ? "bg-gilt text-night ring-gilt" : "ring-white/15 hover:bg-white/10",
                )}
              >
                {p.label}
              </button>
            ))}
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-night py-2 pr-4 pl-3 text-sm font-medium text-white shadow-lift ring-1 ring-white/15 hover:bg-navy"
        >
          <Eye className="size-4 text-white/70" strokeWidth={1.5} aria-hidden />
          Viewing as {label}
        </button>
      )}
    </div>
  );
}
