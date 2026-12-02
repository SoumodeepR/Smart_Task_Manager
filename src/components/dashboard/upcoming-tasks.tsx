import type { Task } from "@/types/task";
import { getUpcomingTasks } from "@/lib/tasks/filters";

interface UpcomingTasksProps {
  tasks: readonly Task[];
}

export function UpcomingTasks({ tasks }: UpcomingTasksProps) {
  const upcoming = getUpcomingTasks(tasks).slice(0, 4);

  return (
    <section
      id="upcoming"
      aria-labelledby="upcoming-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6"
    >
      <h2 id="upcoming-heading" className="text-base font-semibold text-slate-900">
        Coming up
      </h2>
      <p className="mt-1 text-xs text-slate-400">Your next deadlines</p>
      <ul className="mt-5 space-y-4">
        {upcoming.map((task) => (
          <li key={task.id} className="flex items-center gap-3">
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xs font-semibold text-violet-700"
            >
              {new Intl.DateTimeFormat("en", { month: "short", day: "2-digit" }).format(
                new Date(`${task.dueDate}T00:00:00`),
              )}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-700">
                {task.title}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {task.priority[0].toUpperCase() + task.priority.slice(1)} priority
              </p>
            </div>
          </li>
        ))}
      </ul>
      {upcoming.length === 0 && (
        <p className="mt-5 text-sm text-slate-500">No upcoming deadlines.</p>
      )}
    </section>
  );
}
