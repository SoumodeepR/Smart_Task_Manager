import { TaskEditor } from "@/components/dashboard/task-editor";
import { TaskDeleteButton } from "@/components/dashboard/task-delete-button";
import type { AvatarTone, Task, TaskPriority, TaskStatus } from "@/types/task";

interface TaskListProps {
  tasks: readonly Task[];
  today: string;
  title?: string;
  description?: string;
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

function getInitials(title: string) {
  return title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

function getDueLabel(dueDate: string | null) {
  if (!dueDate) return "No date";

  const date = new Date(`${dueDate}T00:00:00`);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(date);
}

function getAvatarTone(priority: TaskPriority): AvatarTone {
  if (priority === "high") return "violet";
  if (priority === "medium") return "amber";
  return "sky";
}

export function TaskList({
  tasks,
  today,
  title = "Your tasks",
  description = "Select Edit task beside an item to change its details.",
}: TaskListProps) {
  return (
    <section
      id="tasks"
      aria-labelledby="task-list-heading"
      className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <h2 id="task-list-heading" className="text-base font-semibold text-slate-900">
            {title}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {description}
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
            className="px-5 py-4 transition hover:bg-slate-50/70 sm:px-6"
          >
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <span
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${avatarStyles[getAvatarTone(task.priority)]}`}
                >
                  {getInitials(task.title)}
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
                    className="max-w-40 truncate rounded-md bg-violet-50 px-2 py-1 text-[11px] font-medium text-violet-700"
                    title={`Category: ${task.category || "General"}`}
                  >
                    Category: {task.category || "General"}
                  </span>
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
                    {getDueLabel(task.dueDate)}
                  </span>
                  <TaskDeleteButton taskId={task.id} title={task.title} />
                </div>
              </div>
              <TaskEditor task={task} today={today} />
            </div>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && (
        <p className="px-6 py-10 text-center text-sm text-slate-500">
          No tasks to show yet.
        </p>
      )}
    </section>
  );
}
