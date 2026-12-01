import { DEMO_UPCOMING_TASKS } from "@/lib/demo/dashboard-data";

const dateStyles = {
  violet: "bg-violet-50 text-violet-700",
  amber: "bg-amber-50 text-amber-700",
} as const;

export function UpcomingTasks() {
  return (
    <section
      id="upcoming"
      aria-labelledby="upcoming-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6"
    >
      <h2 id="upcoming-heading" className="text-base font-semibold text-slate-900">
        Coming up
      </h2>
      <p className="mt-1 text-xs text-slate-400">Sample due dates</p>
      <ul className="mt-5 space-y-4">
        {DEMO_UPCOMING_TASKS.map((task) => (
          <li key={task.id} className="flex items-center gap-3">
            <span
              className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${dateStyles[task.tone]}`}
            >
              {task.date}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-700">
                {task.title}
              </p>
              <p className="mt-1 text-xs text-slate-400">{task.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
