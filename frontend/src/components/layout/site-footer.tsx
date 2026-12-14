import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

const COLUMNS = [
  {
    title: "Read",
    links: [
      { href: "/#choose", label: "Choose a verse" },
      { href: "/bible", label: "Browse all 66 books" },
      { href: "/bible/genesis/1/1", label: "Start at Genesis 1:1" },
    ],
  },
  {
    title: "Membership",
    links: [
      { href: "/pricing", label: "Plans and pricing" },
      { href: "/register", label: "Create a free account" },
      { href: "/account", label: "Your account" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms and subscriptions" },
    ],
  },
];

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="bg-night text-white/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 sm:px-8 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm space-y-4">
          <Logo tone="dark" />
          <p className="text-[0.95rem] leading-relaxed">
            {site.tagline} Scripture is from the World English Bible, which is in the public domain.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-sm font-medium text-white">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-gilt-soft">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-white/55 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © <CopyrightYear /> {site.domain}
          </p>
          <p>Payments are handled by our payment provider. We never see or store your card details.</p>
        </div>
      </div>
    </footer>
  );
}
