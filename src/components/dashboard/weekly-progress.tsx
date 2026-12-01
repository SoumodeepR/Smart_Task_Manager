import { DEMO_WEEKLY_ACTIVITY } from "@/lib/demo/dashboard-data";

export function WeeklyProgress() {
  return (
    <section
      aria-labelledby="weekly-progress-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6"
    >
      <div className="mb-5">
        <h2 id="weekly-progress-heading" className="text-base font-semibold text-slate-900">
          Weekly activity
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Illustrative sample data
        </p>
      </div>
      <div
        className="flex items-end gap-3"
        role="img"
        aria-label="Illustrative weekly task activity"
      >
        {DEMO_WEEKLY_ACTIVITY.map((activity, index) => (
          <div
            key={`${activity.day}-${index}`}
            className="flex flex-1 flex-col items-center gap-2"
          >
            <div className="flex h-28 w-full items-end rounded-lg bg-slate-50">
              <div
                className={`w-full rounded-lg ${
                  index === 3 ? "bg-violet-500" : "bg-violet-200"
                }`}
                style={{ height: `${activity.value}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-400">{activity.day}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
