import type { Task } from "@/types/task";

export function WeeklyProgress({ tasks }: { tasks: readonly Task[] }) {
  const today = new Date();
  const activity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(
      Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate() - (6 - index),
      ),
    );
    const dateKey = date.toISOString().slice(0, 10);
    const value = tasks.filter(
      (task) => new Date(task.createdAt).toISOString().slice(0, 10) === dateKey,
    ).length;

    return {
      dateKey,
      day: new Intl.DateTimeFormat("en", {
        weekday: "short",
        timeZone: "UTC",
      })
        .format(date)
        .slice(0, 1),
      value,
    };
  });
  const maxActivity = Math.max(1, ...activity.map((day) => day.value));
  const totalCreated = activity.reduce((total, day) => total + day.value, 0);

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
          {totalCreated} {totalCreated === 1 ? "task" : "tasks"} created in the last 7 days
        </p>
      </div>
      <div
        className="flex items-end gap-3"
        role="img"
        aria-label={`Task creation activity over the last 7 days: ${totalCreated} tasks created`}
      >
        {activity.map((day) => (
          <div
            key={day.dateKey}
            className="flex flex-1 flex-col items-center gap-2"
            title={`${day.value} ${day.value === 1 ? "task" : "tasks"} created`}
          >
            <span className="text-[10px] text-slate-500">{day.value}</span>
            <div className="flex h-28 w-full items-end rounded-lg bg-slate-50">
              <div
                className="w-full rounded-lg bg-violet-500"
                style={{
                  height: `${Math.max(4, (day.value / maxActivity) * 100)}%`,
                }}
              />
            </div>
            <span className="text-[10px] text-slate-400">{day.day}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
