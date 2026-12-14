import { getChapterText } from "@/lib/bible/scripture";
import { cn } from "@/lib/utils";

/**
 * The hero's one rich moment: an open study Bible drawn in code. Navy cloth
 * binding, two printed pages of Genesis 1 (public WEB text), gilt page edges,
 * and the ribbon bookmark resting on verse 3.
 */
export async function OpenBible({ className }: { className?: string }) {
  const verses = (await getChapterText("genesis", 1)) ?? [];
  const left = verses.slice(0, 5);
  const right = verses.slice(5, 9);

  return (
    <figure
      className={cn("relative", className)}
      aria-label="An open Bible at Genesis 1, with a ribbon marking verse 3"
    >
      {/* Cloth binding */}
      <div className="rounded-[14px] bg-night p-2.5 shadow-[0_24px_48px_-24px_rgb(10_29_51/0.45),0_2px_4px_rgb(10_29_51/0.12)]">
        {/* Page block with gilt edges along the bottom */}
        <div className="relative grid grid-cols-1 overflow-hidden rounded-[6px] bg-leaf sm:grid-cols-2">
          <Page running="Genesis 1" verses={left} start={1} marked={3} side="left" />
          <Page running="Genesis 1" verses={right} start={6} side="right" className="hidden sm:block" />
          {/* Gutter: a tone shift where the pages curve into the spine */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(17_24_39/0.07)_50%,transparent)] sm:block"
          />
        </div>
        <div
          aria-hidden
          className="mx-1 mt-1 h-1.5 rounded-b-[3px] bg-[repeating-linear-gradient(180deg,#d9ab55_0_1px,#c49038_1px_2px)]"
        />
      </div>
      {/* Ribbon bookmark, laid down the gutter and hanging past the gilt edge */}
      <span
        aria-hidden
        className="ribbon ribbon-drop absolute top-2.5 right-8 h-[calc(100%+0.5rem)] sm:right-auto sm:left-1/2 sm:-translate-x-1/2"
      />
    </figure>
  );
}

function Page({
  running,
  verses,
  start,
  marked,
  side,
  className,
}: {
  running: string;
  verses: string[];
  start: number;
  marked?: number;
  side: "left" | "right";
  className?: string;
}) {
  return (
    <div className={cn("relative px-7 pt-6 pb-8 sm:px-8", className)}>
      <div
        className={cn("flex items-baseline justify-between text-xs text-mist", side === "right" && "flex-row-reverse")}
      >
        <span className="font-scripture">{running}</span>
        <span className="tabular-nums">{side === "left" ? 1 : 2}</span>
      </div>
      <p className="mt-4 font-scripture text-[0.9rem] leading-[1.7] text-ink">
        {verses.map((text, i) => {
          const n = start + i;
          const isMarked = n === marked;
          return (
            <span
              key={n}
              className={isMarked ? "relative rounded-sm bg-gilt-wash box-decoration-clone px-0.5" : undefined}
            >
              <sup className="mr-0.5 font-sans text-[0.6rem] font-medium text-gilt-deep">{n}</sup>
              {text}{" "}
            </span>
          );
        })}
      </p>
    </div>
  );
}
