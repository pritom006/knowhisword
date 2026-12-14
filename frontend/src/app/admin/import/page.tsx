import { AdminPageHeader, ImportSteps } from "@/components/admin/page-header";
import { ImportTable } from "@/components/admin/import-table";
import { WorkbookDropzone } from "@/components/admin/workbook-dropzone";
import { IMPORTS } from "@/lib/admin/mock-data";

export const metadata = { title: "Import workbook" };

export default function ImportPage() {
  return (
    <>
      <AdminPageHeader
        title="Import the master workbook"
        description="Upload the Excel workbook. Nothing is published until it has been validated and you approve it. Re-importing updates existing verses instead of duplicating them."
      />
      <ImportSteps current={1} />
      <WorkbookDropzone />
      <ul className="mt-6 grid gap-3 text-sm text-slate sm:grid-cols-3">
        <li className="rounded-[var(--radius-control)] bg-sheet p-4 ring-1 ring-rule">
          One sheet per Bible book, with a header row.
        </li>
        <li className="rounded-[var(--radius-control)] bg-sheet p-4 ring-1 ring-rule">
          Each row is one verse, keyed by book, chapter and verse.
        </li>
        <li className="rounded-[var(--radius-control)] bg-sheet p-4 ring-1 ring-rule">
          Scripture is checked word for word against the WEB.
        </li>
      </ul>
      <section className="mt-12" aria-labelledby="history-title">
        <h2 id="history-title" className="mb-4 text-xl font-medium">
          Import history
        </h2>
        <ImportTable runs={IMPORTS} />
      </section>
    </>
  );
}
