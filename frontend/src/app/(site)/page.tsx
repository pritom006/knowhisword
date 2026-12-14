import { AccessTable } from "@/components/marketing/access-table";
import { ClosingCta } from "@/components/marketing/closing-cta";
import { Faq, FAQS } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { LayerShowcase } from "@/components/marketing/layer-showcase";
import { PlanCards } from "@/components/marketing/plan-cards";
import { SectionHeading } from "@/components/marketing/section-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: absoluteUrl("/"),
            description: site.description,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <Hero />
      <LayerShowcase />
      <HowItWorks />
      <AccessTable />
      <section id="pricing" aria-labelledby="pricing-title" className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <SectionHeading id="pricing-title" title="Pricing" align="center" className="mb-12">
          Start free. Premium is £0.99 a month, or £9.99 for the whole year.
        </SectionHeading>
        <PlanCards />
      </section>
      <Faq />
      <ClosingCta />
    </>
  );
}
