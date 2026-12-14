import { Badge } from "@/components/ui/badge";
import type { ImportRun } from "@/lib/admin/mock-data";

const STATUS = {
  published: <Badge tone="success">Published</Badge>,
  validated: <Badge tone="neutral">Validated</Badge>,
  needs_fixes: <Badge tone="danger">Needs fixes</Badge>,
};

export function ImportTable({ runs }: { runs: ImportRun[] }) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-sheet)] bg-sheet ring-1 ring-rule">
      <table className="w-full min-w-[44rem] text-left text-sm">
        <thead className="border-b border-rule text-slate">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">
              File
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Uploaded
            </th>
            <th scope="col" className="px-5 py-3 text-right font-medium">
              Rows
            </th>
            <th scope="col" className="px-5 py-3 text-right font-medium">
              New
            </th>
            <th scope="col" className="px-5 py-3 text-right font-medium">
              Updated
            </th>
            <th scope="col" className="px-5 py-3 text-right font-medium">
              Errors
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {runs.map((r) => (
            <tr key={r.id}>
              <td className="px-5 py-3.5 font-medium text-ink">{r.file}</td>
              <td className="px-5 py-3.5 text-slate">
                {r.at}, {r.uploadedBy}
              </td>
              <td className="px-5 py-3.5 text-right tabular-nums">{r.rows.toLocaleString("en-GB")}</td>
              <td className="px-5 py-3.5 text-right tabular-nums">{r.created.toLocaleString("en-GB")}</td>
              <td className="px-5 py-3.5 text-right tabular-nums">{r.updated.toLocaleString("en-GB")}</td>
              <td
                className={
                  r.errors
                    ? "px-5 py-3.5 text-right font-medium text-danger tabular-nums"
                    : "px-5 py-3.5 text-right tabular-nums"
                }
              >
                {r.errors}
              </td>
              <td className="px-5 py-3.5">{STATUS[r.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
