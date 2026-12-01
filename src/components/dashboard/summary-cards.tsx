import type { DashboardCounts } from "@/types/task";

interface SummaryCardsProps {
  counts: DashboardCounts;
}

const cards = [
  {
    label: "Total tasks",
    countKey: "total",
    note: "Across all your work",
    accent: "bg-violet-500",
  },
  {
    label: "Pending",
    countKey: "pending",
    note: "Ready when you are",
    accent: "bg-amber-500",
  },
  {
    label: "In progress",
    countKey: "in_progress",
    note: "Keep the momentum",
    accent: "bg-blue-500",
  },
  {
    label: "Completed",
    countKey: "completed",
    note: "Nice work so far",
    accent: "bg-emerald-500",
  },
] as const satisfies ReadonlyArray<{
  label: string;
  countKey: keyof DashboardCounts;
  note: string;
  accent: string;
}>;

export function SummaryCards({ counts }: SummaryCardsProps) {
  return (
    <section
      aria-label="Task summary"
      className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => (
        <article
          key={card.countKey}
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
        >
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">{card.label}</p>
            <span className={`size-2.5 rounded-full ${card.accent}`} />
          </div>
          <p className="text-3xl font-semibold tracking-tight text-slate-900">
            {counts[card.countKey]}
          </p>
          <p className="mt-1.5 text-xs text-slate-400">{card.note}</p>
        </article>
      ))}
    </section>
  );
}
