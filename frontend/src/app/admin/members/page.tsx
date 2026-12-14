import { AdminPageHeader, StatCard } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { MEMBERS, STATS, type MemberRow } from "@/lib/admin/mock-data";

export const metadata = { title: "Members" };

const STATUS: Record<MemberRow["status"], { label: string; tone: "success" | "gilt" | "neutral" | "danger" }> = {
  active: { label: "Active", tone: "success" },
  cancelled: { label: "Cancelled", tone: "gilt" },
  past_due: { label: "Payment failed", tone: "danger" },
  free: { label: "Free", tone: "neutral" },
};

export default function MembersPage() {
  const m = STATS.members;
  return (
    <>
      <AdminPageHeader
        title="Members"
        description="Subscription status comes from the payment provider's webhooks. Card details are never stored here."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Free" value={m.free.toLocaleString("en-GB")} />
        <StatCard label="Premium annual" value={m.premiumAnnual} />
        <StatCard label="Premium monthly" value={m.premiumMonthly} />
        <StatCard
          label="Need attention"
          value={m.cancelling + m.pastDue}
          note={`${m.pastDue} failed, ${m.cancelling} cancelling`}
        />
      </div>
      <div className="mt-8 overflow-x-auto rounded-[var(--radius-sheet)] bg-sheet ring-1 ring-rule">
        <table className="w-full min-w-[50rem] text-left text-sm">
          <thead className="border-b border-rule text-slate">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">
                Member
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Plan
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Renews or ends
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Joined
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {MEMBERS.map((r) => (
              <tr key={r.email}>
                <td className="px-5 py-3.5">
                  <p className="font-medium text-ink">{r.name}</p>
                  <p className="text-slate">{r.email}</p>
                </td>
                <td className="px-5 py-3.5">{r.plan}</td>
                <td className="px-5 py-3.5">
                  <Badge tone={STATUS[r.status].tone}>{STATUS[r.status].label}</Badge>
                </td>
                <td className="px-5 py-3.5 text-slate">{r.periodEnd ?? "None"}</td>
                <td className="px-5 py-3.5 text-slate">{r.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
