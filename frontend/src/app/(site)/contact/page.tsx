import type { Metadata } from "next";
import { ContactForm } from "@/components/legal/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Questions about KnowHisWords, your account or a verse explanation? Send us a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-5 pt-14 pb-24 sm:px-8 md:grid-cols-[1fr_1.2fr] md:pt-20">
      <div>
        <h1 className="text-[2.6rem] leading-tight font-medium tracking-[-0.02em] sm:text-5xl">Contact us</h1>
        <p className="mt-4 text-lg text-slate">
          Questions about your account, a payment or an explanation? We reply within two working days.
        </p>
        <p className="mt-8 text-slate">
          Or email{" "}
          <a href={`mailto:${site.contactEmail}`} className="font-medium text-navy underline underline-offset-4">
            {site.contactEmail}
          </a>
        </p>
      </div>
      <div className="rounded-[var(--radius-sheet)] bg-sheet p-7 shadow-sheet ring-1 ring-rule sm:p-9">
        <ContactForm />
      </div>
    </div>
  );
}
