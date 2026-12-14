import { Download } from "lucide-react";
import { AdminPageHeader, ImportSteps, StatCard } from "@/components/admin/page-header";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { VALIDATION, type ValidationIssue } from "@/lib/admin/mock-data";

export const metadata = { title: "Validation report" };

const KIND: Record<ValidationIssue["kind"], { label: string; tone: "danger" | "gilt" }> = {
  duplicate: { label: "Duplicate reference", tone: "danger" },
  invalid: { label: "Invalid chapter or verse", tone: "danger" },
  missing: { label: "Missing field", tone: "gilt" },
  mismatch: { label: "Scripture doesn't match WEB", tone: "danger" },
};

export default function ValidationPage() {
  const v = VALIDATION;
  const counts = (Object.keys(KIND) as ValidationIssue["kind"][]).map((k) => ({
    k,
    n: v.issues.filter((i) => i.kind === k).length,
  }));

  return (
    <>
      <AdminPageHeader
        title="Validation report"
        description={v.file}
        actions={
          <Button variant="secondary">
            <Download className="size-4" aria-hidden /> Download as CSV
          </Button>
        }
      />
      <ImportSteps current={3} />
      <Alert tone="error" title={`${v.issues.length} rows need fixing before this import can be published`}>
        Fix these rows in the workbook and upload it again. Rows with problems are never published, and existing
        published verses stay as they are.
      </Alert>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Rows read" value={v.rowsRead.toLocaleString("en-GB")} />
        <StatCard
          label="Ready"
          value={v.valid.toLocaleString("en-GB")}
          note={`${v.willUpdate} updated, ${v.unchanged.toLocaleString("en-GB")} unchanged`}
        />
        <StatCard label="New verses" value={v.willCreate} />
        <StatCard label="Problems" value={<span className="text-danger">{v.issues.length}</span>} />
      </div>

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Problems by type">
        {counts.map(({ k, n }) => (
          <li key={k}>
            <Badge tone={n ? KIND[k].tone : "neutral"}>
              {KIND[k].label}: {n}
            </Badge>
          </li>
        ))}
      </ul>

      <div className="mt-4 overflow-x-auto rounded-[var(--radius-sheet)] bg-sheet ring-1 ring-rule">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead className="border-b border-rule text-slate">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">
                Row
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Reference
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Problem
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                What to do
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {v.issues.map((i) => (
              <tr key={i.row}>
                <td className="px-5 py-3.5 text-slate tabular-nums">
                  {i.sheet}!{i.row}
                </td>
                <td className="px-5 py-3.5 font-medium text-ink">{i.reference}</td>
                <td className="px-5 py-3.5">
                  <Badge tone={KIND[i.kind].tone}>{KIND[i.kind].label}</Badge>
                </td>
                <td className="px-5 py-3.5 text-slate">{i.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-wrap justify-end gap-2">
        <ButtonLink href="/admin/import" variant="secondary">
          Upload a corrected workbook
        </ButtonLink>
        <Button disabled title="Fix every problem first">
          Publish {v.willUpdate} updates
        </Button>
      </div>
    </>
  );
}
