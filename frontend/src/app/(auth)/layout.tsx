import { DemoBar } from "@/components/layout/demo-bar";
import { Logo } from "@/components/ui/logo";

/** Split layout for sign-in and registration: a verse on the navy binding to the left, the form to the right. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="hidden bg-night lg:block">
        <div className="flex h-full flex-col justify-between p-12">
          <Logo tone="dark" />
          <figure className="max-w-md">
            <span aria-hidden className="ribbon mb-8 h-16" />
            <blockquote className="font-scripture text-[1.75rem] leading-snug text-white">
              “Your word is a lamp to my feet, and a light for my path.”
            </blockquote>
            <figcaption className="mt-4 text-sm text-white/60">Psalm 119:105, World English Bible</figcaption>
          </figure>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex h-16 items-center px-5 sm:px-8 lg:hidden">
          <Logo />
        </div>
        <main id="main" className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
          <div className="w-full max-w-[26rem]">{children}</div>
        </main>
      </div>
      <DemoBar />
    </div>
  );
}
