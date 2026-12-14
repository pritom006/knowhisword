import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Panel({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("rounded-[var(--radius-sheet)] bg-sheet p-6 shadow-sheet ring-1 ring-rule sm:p-8", className)}
    >
      <h2 className="text-2xl font-medium">{title}</h2>
      {description && <p className="mt-1.5 text-slate">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}
