import type { ReactNode } from "react";

export function AuthHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      <h1 className="text-[2.2rem] leading-tight font-medium tracking-[-0.015em]">{title}</h1>
      {children && <p className="mt-2 text-slate">{children}</p>}
    </div>
  );
}
