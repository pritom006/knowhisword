import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  hint?: ReactNode;
  error?: string;
};

export const inputClass =
  "block w-full h-12 rounded-[var(--radius-control)] bg-sheet px-4 text-base text-ink ring-1 ring-inset ring-rule-strong placeholder:text-slate/70 transition-shadow hover:ring-navy-500 focus:outline-none focus:ring-2 focus:ring-navy aria-invalid:ring-2 aria-invalid:ring-danger";

/** Labelled input with hint and error text wired up for screen readers. */
export function Field({ label, hint, error, className, id, ...props }: FieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={inputId} className="block text-sm font-medium text-ink">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-slate">
          {hint}
        </p>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        className={inputClass}
        {...props}
      />
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-sm font-medium text-danger">
          <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" aria-hidden>
            <circle cx="8" cy="8" r="7" fill="currentColor" />
            <path d="M8 4.5v4M8 11h.01" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
