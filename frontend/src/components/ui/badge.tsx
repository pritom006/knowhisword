import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "gilt" | "success" | "danger" | "navy";

const tones: Record<Tone, string> = {
  neutral: "bg-paper text-slate ring-rule-strong",
  gilt: "bg-gilt-wash text-gilt-deep ring-gilt/50",
  success: "bg-success-wash text-success ring-success/30",
  danger: "bg-danger-wash text-danger ring-danger/30",
  navy: "bg-navy text-white ring-navy",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[6px] px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
