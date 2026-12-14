import { ArrowRight } from "lucide-react";
import { AdminPageHeader, ImportSteps } from "@/components/admin/page-header";
import { ButtonLink } from "@/components/ui/button";
import { TARGET_FIELDS, WORKBOOK_HEADERS } from "@/lib/admin/mock-data";

export const metadata = { title: "Map columns" };

export default function MappingPage() {
  return (
    <>
      <AdminPageHeader
        title="Match the workbook columns"
        description="We matched the columns we recognised. Check each one. The mapping is saved and reused for the next import."
      />
      <ImportSteps current={2} />
      <div className="overflow-x-auto rounded-[var(--radius-sheet)] bg-sheet ring-1 ring-rule">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead className="border-b border-rule text-slate">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">
                Site field
              </th>
              <th scope="col" className="w-10 px-2 py-3">
                <span className="sr-only">maps from</span>
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Workbook column
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Sample from row 2
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {TARGET_FIELDS.map((f) => {
              const sample = WORKBOOK_HEADERS.find((h) => h.header === f.suggested)?.sample;
              return (
                <tr key={f.key}>
                  <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                    {f.label}
                    {f.required && <span className="ml-1.5 text-xs font-normal text-slate">required</span>}
                  </th>
                  <td className="px-2 text-slate">
                    <ArrowRight className="size-4 rotate-180" aria-hidden />
                  </td>
                  <td className="px-5 py-2.5">
                    <label className="sr-only" htmlFor={`map-${f.key}`}>
                      Workbook column for {f.label}
                    </label>
                    <select
                      id={`map-${f.key}`}
                      defaultValue={f.suggested}
                      className="h-10 w-full max-w-xs rounded-[var(--radius-control)] bg-sheet px-3 ring-1 ring-rule-strong ring-inset focus:ring-2 focus:ring-navy focus:outline-none"
                    >
                      <option value="">Not in workbook</option>
                      {WORKBOOK_HEADERS.map((h) => (
                        <option key={h.header} value={h.header}>
                          {h.header}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="max-w-xs truncate px-5 py-3.5 text-slate">{sample ?? "None"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-slate">
        The &ldquo;Notes&rdquo; column isn’t mapped and will be ignored. Only rows marked as reviewed can be published.
      </p>
      <div className="mt-8 flex justify-end gap-2">
        <ButtonLink href="/admin/import" variant="secondary">
          Back
        </ButtonLink>
        <ButtonLink href="/admin/validation">Save mapping and validate</ButtonLink>
      </div>
    </>
  );
}
