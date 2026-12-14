import type { Metadata } from "next";
import { Suspense } from "react";
import { AccessTable } from "@/components/marketing/access-table";
import { Faq } from "@/components/marketing/faq";
import { PlanCards } from "@/components/marketing/plan-cards";
import { safeNext } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Plans and pricing",
  description:
    "Read Scripture free. Premium unlocks explanations for children, historical context and everyday application for £0.99 a month or £9.99 a year.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage({ searchParams }: PageProps<"/pricing">) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8 md:pt-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h1 className="text-[2.6rem] leading-tight font-medium tracking-[-0.02em] sm:text-6xl">
            Choose how deep you go
          </h1>
          <p className="mt-5 text-lg text-slate">
            Scripture is free for everyone. Premium opens every layer of every published verse.
          </p>
        </div>
        <Suspense fallback={<PlanCards />}>
          <PlanCardsWithNext searchParams={searchParams} />
        </Suspense>
      </section>
      <div className="border-t border-rule">
        <AccessTable />
      </div>
      <Faq />
    </>
  );
}

async function PlanCardsWithNext({ searchParams }: Pick<PageProps<"/pricing">, "searchParams">) {
  const raw = (await searchParams).next;
  const next = raw ? safeNext(raw) : undefined;
  return <PlanCards next={next} headingLevel="h2" />;
}
