import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "info" | "success" | "warning" | "error";

const tones: Record<Tone, { box: string; icon: ReactNode }> = {
  info: { box: "bg-info-wash text-navy ring-navy-500/25", icon: <Info className="size-5" aria-hidden /> },
  success: {
    box: "bg-success-wash text-success ring-success/25",
    icon: <CircleCheck className="size-5" aria-hidden />,
  },
  warning: { box: "bg-gilt-wash text-gilt-deep ring-gilt/40", icon: <TriangleAlert className="size-5" aria-hidden /> },
  error: { box: "bg-danger-wash text-danger ring-danger/25", icon: <CircleAlert className="size-5" aria-hidden /> },
};

export function Alert({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: Tone;
  title?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex gap-3 rounded-[var(--radius-control)] p-4 text-sm ring-1 ring-inset",
        tones[tone].box,
        className,
      )}
    >
      <span className="shrink-0">{tones[tone].icon}</span>
      <div className="space-y-1">
        {title && <p className="font-medium">{title}</p>}
        {children && <div className="text-ink/85 [&_a]:font-medium [&_a]:underline">{children}</div>}
      </div>
    </div>
  );
}
