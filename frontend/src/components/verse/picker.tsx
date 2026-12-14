"use client";

import { ChevronDown, Check } from "lucide-react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";

export type PickerOption = { value: string; label: string; group?: string };

export type PickerHandle = { focus: () => void };

type PickerProps = {
  label: string;
  placeholder: string;
  /** Shown while the control is disabled, e.g. "Choose a book first". */
  disabledHint?: string;
  options: PickerOption[];
  value: string | null;
  onChange: (value: string) => void;
  disabled?: boolean;
  /** "grid" lays numbers out in rows; arrow keys then move in two dimensions. */
  layout?: "list" | "grid";
  /** Which edge of the field the popup lines up with. */
  align?: "start" | "end";
  className?: string;
};

/**
 * Accessible single-select (button + listbox) following the WAI-ARIA
 * "select-only combobox" interaction: arrows, Home/End, PageUp/PageDown,
 * type-ahead, Enter/Space to choose, Escape to close.
 */
export const Picker = forwardRef<PickerHandle, PickerProps>(function Picker(
  { label, placeholder, disabledHint, options, value, onChange, disabled, layout = "list", align = "start", className },
  ref,
) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: "", at: 0 });

  useImperativeHandle(ref, () => ({ focus: () => buttonRef.current?.focus() }), []);

  const selectedIndex = useMemo(() => options.findIndex((o) => o.value === value), [options, value]);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  const groups = useMemo(() => {
    const out: { name: string | undefined; items: { option: PickerOption; index: number }[] }[] = [];
    options.forEach((option, index) => {
      const last = out[out.length - 1];
      if (last && last.name === option.group) last.items.push({ option, index });
      else out.push({ name: option.group, items: [{ option, index }] });
    });
    return out;
  }, [options]);

  const openList = useCallback(() => {
    if (disabled || !options.length) return;
    setActive(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }, [disabled, options.length, selectedIndex]);

  const close = useCallback((focusButton = true) => {
    setOpen(false);
    if (focusButton) buttonRef.current?.focus();
  }, []);

  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    setOpen(false);
    onChange(option.value);
  };

  // Focus the list when it opens and keep the active option in view.
  useEffect(() => {
    if (open) listRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const el = document.getElementById(`${id}-opt-${active}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, close]);

  const columns = () => {
    if (layout !== "grid" || !listRef.current) return 1;
    const grid = listRef.current.querySelector<HTMLElement>("[data-grid]");
    if (!grid) return 1;
    return getComputedStyle(grid).gridTemplateColumns.split(" ").length || 1;
  };

  const move = (delta: number) => setActive((i) => Math.min(options.length - 1, Math.max(0, i + delta)));

  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const cols = columns();
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(cols);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-cols);
        break;
      case "ArrowRight":
        if (layout === "grid") {
          e.preventDefault();
          move(1);
        }
        break;
      case "ArrowLeft":
        if (layout === "grid") {
          e.preventDefault();
          move(-1);
        }
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "PageDown":
        e.preventDefault();
        move(cols * 6);
        break;
      case "PageUp":
        e.preventDefault();
        move(-cols * 6);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const now = Date.now();
          const t = typeahead.current;
          t.text = now - t.at > 700 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
          t.at = now;
          const match = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
          if (match >= 0) setActive(match);
        }
    }
  };

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  };

  return (
    <div ref={rootRef} className={cn("relative min-w-0", className)}>
      <span id={`${id}-label`} className="sr-only">
        {label}
      </span>
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-describedby={disabled && disabledHint ? `${id}-hint` : undefined}
        title={disabled ? disabledHint : undefined}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onButtonKey}
        data-filled={selected ? "" : undefined}
        className={cn(
          "flex h-14 w-full items-center gap-3 rounded-[var(--radius-control)] bg-sheet px-3.5 text-left ring-1 ring-rule-strong transition-[box-shadow,background-color] duration-150 ring-inset hover:ring-navy-500 focus-visible:ring-2 focus-visible:ring-navy focus-visible:outline-none",
          "disabled:cursor-not-allowed disabled:bg-paper disabled:ring-rule disabled:hover:ring-rule",
          open && "ring-2 ring-navy",
        )}
      >
        <span className="min-w-0 flex-1">
          <span className={cn("block text-xs", disabled ? "text-mist" : "text-slate")} aria-hidden>
            {label}
          </span>
          <span
            id={`${id}-value`}
            className={cn("block truncate text-[0.9375rem] leading-6", selected ? "font-medium text-ink" : "text-mist")}
          >
            {selected ? selected.label : placeholder}
          </span>
          {disabled && disabledHint && (
            <span id={`${id}-hint`} className="sr-only">
              {disabledHint}
            </span>
          )}
        </span>
        <ChevronDown
          aria-hidden
          strokeWidth={1.5}
          className={cn("size-4 shrink-0 text-mist transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <div
        ref={listRef}
        id={`${id}-list`}
        role="listbox"
        tabIndex={-1}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onKeyDown={onListKey}
        hidden={!open}
        className={cn(
          "absolute z-50 mt-2 max-h-[min(26rem,60vh)] overflow-y-auto overscroll-contain rounded-[12px] bg-sheet p-2 text-ink shadow-lift ring-1 ring-rule focus:outline-none",
          "origin-top animate-[picker-in_180ms_var(--ease-out-quint)]",
          align === "end" ? "right-0" : "left-0",
          layout === "grid" ? "w-[min(23rem,calc(100vw-2rem))]" : "w-[min(20rem,calc(100vw-2rem))]",
        )}
      >
        {groups.map((group, g) => (
          <div
            key={group.name ?? g}
            role={group.name ? "group" : undefined}
            aria-labelledby={group.name ? `${id}-g${g}` : undefined}
          >
            {group.name && (
              <div id={`${id}-g${g}`} className="sticky -top-2 z-10 -mx-2 bg-sheet px-4 pt-3 pb-2 text-xs text-mist">
                {group.name}
              </div>
            )}
            <div
              data-grid={layout === "grid" ? "" : undefined}
              className={layout === "grid" ? "grid grid-cols-6 gap-1 sm:grid-cols-7" : ""}
            >
              {group.items.map(({ option, index }) => {
                const isSelected = index === selectedIndex;
                const isActive = index === active;
                return (
                  <div
                    key={option.value}
                    id={`${id}-opt-${index}`}
                    role="option"
                    aria-selected={isSelected}
                    onPointerMove={() => setActive(index)}
                    onClick={() => choose(index)}
                    className={cn(
                      "cursor-pointer rounded-md text-[0.95rem] select-none",
                      layout === "grid"
                        ? "grid h-10 place-items-center tabular-nums"
                        : "flex items-center justify-between px-3 py-2",
                      isActive && "bg-raised",
                      isSelected && "bg-navy text-white",
                      isSelected && isActive && "bg-navy-700",
                    )}
                  >
                    {option.label}
                    {isSelected && layout === "list" && <Check className="size-4" aria-hidden />}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
