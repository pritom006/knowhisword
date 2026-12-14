import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CONTENT_ROWS, type ContentRow } from "@/lib/admin/mock-data";

export const metadata = { title: "Review and publish" };

const STATUS: Record<ContentRow["status"], { label: string; tone: "success" | "gilt" | "neutral" | "danger" }> = {
  published: { label: "Published", tone: "success" },
  in_review: { label: "In review", tone: "gilt" },
  draft: { label: "Draft", tone: "neutral" },
  incomplete: { label: "Incomplete", tone: "danger" },
};

export default function ContentPage() {
  const count = (s: ContentRow["status"]) => CONTENT_ROWS.filter((r) => r.status === s).length;
  return (
    <>
      <AdminPageHeader
        title="Review and publish"
        description="Readers only ever see published verses. Incomplete verses can't be published: their page shows that explanations are on the way."
      />
      <ul className="mb-6 flex flex-wrap gap-2" aria-label="Totals">
        {(Object.keys(STATUS) as ContentRow["status"][]).map((s) => (
          <li key={s}>
            <Badge tone={STATUS[s].tone}>
              {STATUS[s].label}: {count(s)}
            </Badge>
          </li>
        ))}
      </ul>
      <div className="overflow-x-auto rounded-[var(--radius-sheet)] bg-sheet ring-1 ring-rule">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead className="border-b border-rule text-slate">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">
                Verse
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Last updated
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Reviewed by
              </th>
              <th scope="col" className="px-5 py-3 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {CONTENT_ROWS.map((r) => (
              <tr key={r.reference}>
                <td className="px-5 py-3.5">
                  <Link href={r.href} className="font-medium text-navy hover:underline">
                    {r.reference}
                  </Link>
                </td>
                <td className="px-5 py-3.5">
                  <Badge tone={STATUS[r.status].tone}>{STATUS[r.status].label}</Badge>
                  {r.missing && <span className="ml-2 text-slate">Missing: {r.missing}</span>}
                </td>
                <td className="px-5 py-3.5 text-slate">{r.updated}</td>
                <td className="px-5 py-3.5 text-slate">{r.reviewer ?? "Not yet"}</td>
                <td className="px-5 py-2.5 text-right">
                  {r.status === "in_review" && <Button size="sm">Approve and publish</Button>}
                  {r.status === "published" && (
                    <Button size="sm" variant="ghost">
                      Unpublish
                    </Button>
                  )}
                  {r.status === "draft" && (
                    <Button size="sm" variant="secondary">
                      Send for review
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
