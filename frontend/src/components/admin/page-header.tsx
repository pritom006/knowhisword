import type { ReactNode } from "react";

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[2.1rem] leading-tight font-medium tracking-[-0.015em]">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-slate">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
  return (
    <div className="rounded-[var(--radius-sheet)] bg-sheet p-5 ring-1 ring-rule">
      <p className="text-sm text-slate">{label}</p>
      <p className="mt-2 font-display text-3xl font-medium text-navy tabular-nums">{value}</p>
      {note && <p className="mt-1 text-sm text-slate">{note}</p>}
    </div>
  );
}

export function ImportSteps({ current }: { current: 1 | 2 | 3 | 4 }) {
  const steps = ["Upload", "Map columns", "Validate", "Publish"];
  return (
    <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Import progress">
      {steps.map((s, i) => {
        const n = i + 1;
        const state = n < current ? "done" : n === current ? "current" : "todo";
        return (
          <li key={s} aria-current={state === "current" ? "step" : undefined}>
            <div className={state === "todo" ? "h-1 rounded-full bg-rule" : "h-1 rounded-full bg-gilt"} />
            <p className={state === "todo" ? "mt-2 text-sm text-slate" : "mt-2 text-sm font-medium text-ink"}>
              {n}. {s}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
