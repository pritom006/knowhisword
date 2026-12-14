import { Check, Lock, UserRoundPlus } from "lucide-react";
import { ACCESS_ROWS } from "@/lib/content/layers";
import { SectionHeading } from "./section-heading";

function Cell({ value, premium }: { value: string; premium?: boolean }) {
  if (value === "yes")
    return (
      <span className="inline-flex items-center gap-2 text-ink">
        <Check className={premium ? "size-4 text-gilt-deep" : "size-4 text-success"} strokeWidth={1.5} aria-hidden />
        Included
      </span>
    );
  if (value === "register")
    return (
      <span className="inline-flex items-center gap-2 text-slate">
        <UserRoundPlus className="size-4" strokeWidth={1.5} aria-hidden />
        Free account
      </span>
    );
  return (
    <span className="inline-flex items-center gap-2 text-mist">
      <Lock className="size-4" strokeWidth={1.5} aria-hidden />
      Premium only
    </span>
  );
}

export function AccessTable() {
  return (
    <section aria-labelledby="access-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-28">
      <SectionHeading id="access-title" title="What you can read">
        Scripture is open to everyone. Create a free account for plain explanations, or go premium to read every layer.
      </SectionHeading>
      <div className="mt-12 overflow-x-auto rounded-[var(--radius-sheet)] bg-sheet ring-1 ring-rule">
        <table className="w-full min-w-[40rem] border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">Content available to visitors, free members and premium members</caption>
          <thead>
            <tr className="border-b border-rule">
              <th scope="col" className="w-[34%] px-6 py-4 font-normal text-mist">
                Layer
              </th>
              <th scope="col" className="px-6 py-4 font-medium text-ink">
                Visitor
              </th>
              <th scope="col" className="px-6 py-4 font-medium text-ink">
                Free member
              </th>
              <th scope="col" className="bg-gilt-wash px-6 py-4 font-medium text-gilt-deep">
                Premium
              </th>
            </tr>
          </thead>
          <tbody>
            {ACCESS_ROWS.map((row) => (
              <tr key={row.title} className="border-b border-rule last:border-0">
                <th scope="row" className="h-14 px-6 font-normal text-ink">
                  {row.title}
                </th>
                <td className="px-6">
                  <Cell value={row.visitor} />
                </td>
                <td className="px-6">
                  <Cell value={row.free} />
                </td>
                <td className="bg-gilt-wash px-6">
                  <Cell value={row.premium} premium />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
