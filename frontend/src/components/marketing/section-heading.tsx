import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  children,
  align = "left",
  className,
}: {
  id: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <h2 id={id} className="text-[2rem] leading-tight font-normal tracking-[-0.015em] sm:text-[2.5rem]">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-slate">{children}</p>}
    </div>
  );
}
