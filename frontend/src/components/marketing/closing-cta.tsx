import { ButtonLink } from "@/components/ui/button";

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-title" className="bg-night">
      <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <span aria-hidden className="ribbon mb-8 h-12" />
          <h2 id="closing-title" className="text-[2rem] leading-tight font-normal text-white sm:text-[2.75rem]">
            Start where the Bible starts
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/70">
            Open the first verse now, or create a free account to read the simple explanation with it.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/bible/genesis/1/1" variant="gilt" size="lg">
            Read Genesis 1:1
          </ButtonLink>
          <ButtonLink href="/register?next=%2Fbible%2Fgenesis%2F1%2F1" variant="onDark" size="lg">
            Create a free account
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
