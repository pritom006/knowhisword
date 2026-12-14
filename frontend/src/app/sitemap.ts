import type { MetadataRoute } from "next";
import { verseHref } from "@/lib/bible/books";
import { getPublishedRefs } from "@/lib/content/verse-content";
import { absoluteUrl } from "@/lib/site";

/** Lists useful, indexable pages only: verses appear once their explanations are published. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const refs = await getPublishedRefs();
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/bible"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/pricing"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.1 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.1 },
    ...refs.map((r) => ({ url: absoluteUrl(verseHref(r)), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
