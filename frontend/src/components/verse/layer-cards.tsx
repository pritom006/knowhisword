import { Baby, BookOpenText, Landmark, Lock, Sprout, UserRound } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { buttonClass } from "@/components/ui/button";
import { LAYERS, type LayerKey } from "@/lib/content/layers";
import { withNext } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export const LAYER_ICONS: Record<LayerKey, typeof Baby> = {
  simple: BookOpenText,
  child: Baby,
  context: Landmark,
  application: Sprout,
};

type State = "open" | "locked" | "register";

function layerDef(key: LayerKey) {
  return LAYERS.find((l) => l.key === key)!;
}

/** Marker on the line that runs down the reading column. Filled when the layer is open. */
function Node({ keyName, state }: { keyName: LayerKey; state: State }) {
  const Icon = LAYER_ICONS[keyName];
  return (
    <span
      aria-hidden
      className={cn(
        "absolute top-7 -left-[4.125rem] hidden size-9 place-items-center rounded-full ring-4 ring-paper md:grid",
        state === "open"
          ? "bg-navy text-white"
          : "bg-sheet text-mist shadow-[inset_0_0_0_1px_var(--color-rule-strong)]",
      )}
    >
      <Icon className="size-4" strokeWidth={1.5} />
    </span>
  );
}

function Shell({
  keyName,
  state,
  index,
  celebrate,
  children,
}: {
  keyName: LayerKey;
  state: State;
  index: number;
  celebrate?: boolean;
  children: ReactNode;
}) {
  const def = layerDef(keyName);
  return (
    <section
      id={`layer-${keyName}`}
      aria-labelledby={`layer-${keyName}-title`}
      className={cn(
        "layer-enter relative scroll-mt-28",
        celebrate && state === "open" && "unlock-shine rounded-[var(--radius-sheet)]",
      )}
      style={{ "--i": index } as CSSProperties}
    >
      <Node keyName={keyName} state={state} />
      <div
        className={cn(
          "rounded-[var(--radius-sheet)] p-6 ring-1 ring-rule sm:p-8",
          state === "open" ? "bg-sheet" : "bg-sheet/50",
        )}
      >
        <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div>
            <h2 id={`layer-${keyName}-title`} className="text-2xl leading-tight font-medium">
              {def.title}
            </h2>
            <p className="mt-1 text-[0.9375rem] text-slate">{def.summary}</p>
          </div>
          {state === "locked" && (
            <span className="inline-flex items-center gap-1.5 text-sm text-gilt-deep">
              <Lock className="size-4" strokeWidth={1.5} aria-hidden />
              Premium
            </span>
          )}
          {state === "register" && (
            <span className="inline-flex items-center gap-1.5 text-sm text-slate">
              <UserRound className="size-4" strokeWidth={1.5} aria-hidden />
              Free account
            </span>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

export function OpenLayer({
  keyName,
  text,
  index,
  celebrate,
}: {
  keyName: LayerKey;
  text: string;
  index: number;
  celebrate?: boolean;
}) {
  return (
    <Shell keyName={keyName} state="open" index={index} celebrate={celebrate}>
      <p className="prose-reading mt-5 text-ink">{text}</p>
    </Shell>
  );
}

/** Placeholder bars: the text itself is never sent to readers who can't open it. */
function GhostText({ lines = 3 }: { lines?: number }) {
  const widths = ["w-full", "w-[94%]", "w-[86%]", "w-[60%]"];
  return (
    <div className="mt-6 space-y-3" aria-hidden>
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className={cn("ghost-line", widths[i % widths.length], i === lines - 1 && "w-[48%]")} />
      ))}
    </div>
  );
}

export function RegisterLayer({ keyName, index, next }: { keyName: LayerKey; index: number; next: string }) {
  return (
    <Shell keyName={keyName} state="register" index={index}>
      <GhostText lines={3} />
      <div className="mt-6 flex flex-col gap-4 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.9375rem] text-slate">
          Create a free account to read the simple explanation of every published verse
        </p>
        <div className="flex shrink-0 gap-2">
          <Link href={withNext("/register", next)} className={buttonClass({ size: "sm" })}>
            Register free
          </Link>
          <Link href={withNext("/sign-in", next)} className={buttonClass({ variant: "secondary", size: "sm" })}>
            Sign in
          </Link>
        </div>
      </div>
    </Shell>
  );
}

export function LockedLayer({ keyName, index, next }: { keyName: LayerKey; index: number; next: string }) {
  return (
    <Shell keyName={keyName} state="locked" index={index}>
      <GhostText lines={keyName === "context" ? 4 : 3} />
      <p className="mt-6 text-sm text-slate">
        <Link
          href={withNext("/pricing", next)}
          className="font-medium text-navy underline decoration-rule-strong underline-offset-4 hover:decoration-navy"
        >
          See premium plans
        </Link>{" "}
        from £0.99 a month
      </p>
    </Shell>
  );
}

/** Shown directly below the free explanation for free members. */
export function UpgradePrompt({ next, reference }: { next: string; reference: string }) {
  return (
    <aside
      aria-labelledby="upgrade-title"
      className="layer-enter rounded-[var(--radius-sheet)] bg-night p-6 text-white sm:p-8"
      style={{ "--i": 1 } as CSSProperties}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <p className="text-sm text-gilt-soft">Go deeper with {reference}</p>
          <h2 id="upgrade-title" className="mt-2 text-2xl leading-snug font-normal text-white">
            Read it for children, see its history and apply it to your day
          </h2>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
          <Link
            href={`/checkout?plan=annual&next=${encodeURIComponent(next)}`}
            className={buttonClass({ variant: "gilt", size: "lg" })}
          >
            £9.99 a year, best value
          </Link>
          <Link
            href={`/checkout?plan=monthly&next=${encodeURIComponent(next)}`}
            className={buttonClass({ variant: "onDark", size: "lg" })}
          >
            £0.99 a month
          </Link>
        </div>
      </div>
      <p className="mt-6 border-t border-white/10 pt-4 text-sm text-white/60">
        Cancel any time. You keep access until the end of the period you’ve paid for.
      </p>
    </aside>
  );
}
