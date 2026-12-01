import type {
  AvatarTone,
  DashboardTaskPreview,
  TaskPriority,
  TaskStatus,
} from "@/types/task";

interface TaskListProps {
  tasks: readonly DashboardTaskPreview[];
}

const statusLabels: Record<TaskStatus, string> = {
  pending: "Pending",
  in_progress: "In progress",
  completed: "Completed",
};

const statusStyles: Record<TaskStatus, string> = {
  pending: "bg-amber-50 text-amber-700 ring-amber-600/15",
  in_progress: "bg-blue-50 text-blue-700 ring-blue-600/15",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
};

const priorityLabels: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const priorityStyles: Record<TaskPriority, string> = {
  high: "bg-rose-50 text-rose-700",
  medium: "bg-orange-50 text-orange-700",
  low: "bg-slate-100 text-slate-600",
};

const avatarStyles: Record<AvatarTone, string> = {
  violet: "bg-violet-100 text-violet-700",
  amber: "bg-amber-100 text-amber-700",
  sky: "bg-sky-100 text-sky-700",
  emerald: "bg-emerald-100 text-emerald-700",
};

export function TaskList({ tasks }: TaskListProps) {
  return (
    <section
      id="tasks"
      aria-labelledby="task-list-heading"
      className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <h2 id="task-list-heading" className="text-base font-semibold text-slate-900">
            Your tasks
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            A snapshot of what&apos;s on your plate
          </p>
        </div>
        <span className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">
          Recent
        </span>
      </div>
      <ul className="divide-y divide-slate-100">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:px-6"
          >
            <span
              aria-hidden="true"
              className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${avatarStyles[task.avatarTone]}`}
            >
              {task.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">
                {task.title}
              </p>
              <p className="mt-1 truncate text-xs text-slate-400">
                {task.description || "No description"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pl-[52px] sm:pl-0">
              <span
                className={`rounded-md px-2 py-1 text-[11px] font-medium ${priorityStyles[task.priority]}`}
              >
                {priorityLabels[task.priority]}
              </span>
              <span
                className={`rounded-md px-2 py-1 text-[11px] font-medium ring-1 ring-inset ${statusStyles[task.status]}`}
              >
                {statusLabels[task.status]}
              </span>
              <span className="w-16 text-right text-xs text-slate-400">
                {task.dueLabel}
              </span>
            </div>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && (
        <p className="px-6 py-10 text-center text-sm text-slate-500">
          No tasks to show yet.
        </p>
      )}
      <div className="border-t border-slate-100 px-5 py-3.5 text-center sm:px-6">
        <p className="text-xs text-slate-400">
          Task actions will be available in a later milestone.
        </p>
      </div>
    </section>
  );
}
