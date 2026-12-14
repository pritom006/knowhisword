import { ButtonLink } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { AdminPageHeader, StatCard } from "@/components/admin/page-header";
import { STATS, IMPORTS, VALIDATION } from "@/lib/admin/mock-data";
import { ImportTable } from "@/components/admin/import-table";

export const metadata = { title: "Overview" };

export default function AdminOverviewPage() {
  const m = STATS.members;
  const premium = m.premiumMonthly + m.premiumAnnual;
  const coverage = ((STATS.publishedVerses / STATS.totalVerses) * 100).toFixed(2);

  return (
    <>
      <AdminPageHeader
        title="Overview"
        description={`Last import: ${STATS.lastImport}`}
        actions={<ButtonLink href="/admin/import">Import workbook</ButtonLink>}
      />
      <Alert
        tone="warning"
        title={`The latest import has ${VALIDATION.issues.length} problems to fix`}
        className="mb-8"
      >
        Nothing from it has been published yet. <a href="/admin/validation">Open the validation report</a>
      </Alert>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Published verses"
          value={STATS.publishedVerses.toLocaleString("en-GB")}
          note={`${coverage}% of ${STATS.totalVerses.toLocaleString("en-GB")}`}
        />
        <StatCard label="Awaiting review" value={STATS.inReview} note="Not visible to readers" />
        <StatCard
          label="Premium members"
          value={premium.toLocaleString("en-GB")}
          note={`${m.premiumAnnual} annual, ${m.premiumMonthly} monthly`}
        />
        <StatCard label="Free members" value={m.free.toLocaleString("en-GB")} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <StatCard label="Cancelled, still active until period end" value={m.cancelling} />
        <StatCard label="Payments failing" value={m.pastDue} note="Retrying automatically" />
      </div>

      <section className="mt-12" aria-labelledby="imports-title">
        <h2 id="imports-title" className="mb-4 text-xl font-medium">
          Recent imports
        </h2>
        <ImportTable runs={IMPORTS} />
      </section>
    </>
  );
}
