/**
 * The layers of understanding for each verse and who may read them.
 * This is the single source of truth for the access matrix in the brief.
 * Client-safe: it contains rules and labels, never content.
 */
export type Tier = "visitor" | "free" | "premium";

export type LayerKey = "simple" | "child" | "context" | "application";

export type LayerDefinition = {
  key: LayerKey;
  title: string;
  /** One line telling the reader what this layer gives them. */
  summary: string;
  /** Lowest tier that can read this layer. */
  minTier: Exclude<Tier, "visitor">;
};

export const LAYERS: readonly LayerDefinition[] = [
  {
    key: "simple",
    title: "Simple explanation",
    summary: "What the verse means, in plain words.",
    minTier: "free",
  },
  {
    key: "child",
    title: "For children",
    summary: "The same meaning, told so a child can follow it.",
    minTier: "premium",
  },
  {
    key: "context",
    title: "Historical and biblical context",
    summary: "Who wrote it, who first heard it, and where it sits in the Bible.",
    minTier: "premium",
  },
  {
    key: "application",
    title: "For everyday life",
    summary: "How the verse can shape a normal day.",
    minTier: "premium",
  },
] as const;

const rank: Record<Tier, number> = { visitor: 0, free: 1, premium: 2 };

export function canRead(tier: Tier, layer: LayerDefinition) {
  return rank[tier] >= rank[layer.minTier];
}

/** Rows for the "who can read what" table: Scripture is always public. */
export const ACCESS_ROWS: { title: string; visitor: string; free: string; premium: string }[] = [
  { title: "Original WEB Scripture", visitor: "yes", free: "yes", premium: "yes" },
  ...LAYERS.map((l) => ({
    title: l.title,
    visitor: l.minTier === "free" ? "register" : "no",
    free: canRead("free", l) ? "yes" : "no",
    premium: "yes",
  })),
];
