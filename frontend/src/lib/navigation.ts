/**
 * Return-path handling. The selected verse is carried through registration,
 * sign-in and checkout as `?next=/bible/genesis/1/3`.
 * Only same-site relative paths are accepted, which prevents open redirects.
 */
export function safeNext(value: unknown, fallback = "/"): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback;
  if (value.length > 200) return fallback;
  return value;
}

export function withNext(path: string, next?: string | null) {
  if (!next || next === "/") return path;
  return `${path}?next=${encodeURIComponent(next)}`;
}
