import type { ReactNode } from "react";
import { Alert } from "@/components/ui/alert";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 pb-24 sm:px-8 md:pt-20">
      <h1 className="text-[2.6rem] leading-tight font-medium tracking-[-0.02em] sm:text-5xl">{title}</h1>
      <p className="mt-3 text-slate">Last updated {updated}</p>
      <Alert tone="warning" title="Draft for review" className="mt-8">
        This page outlines what the final text will cover. The final wording must be approved before launch.
      </Alert>
      <div className="prose-legal mt-10">{children}</div>
    </div>
  );
}
