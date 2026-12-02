import type { Task } from "@/types/task";

export function getUpcomingTasks(
  tasks: readonly Task[],
  today = new Date().toISOString().slice(0, 10),
) {
  return tasks
    .filter(
      (task) =>
        task.dueDate &&
        task.dueDate >= today &&
        task.status !== "completed",
    )
    .sort((a, b) => (a.dueDate ?? "").localeCompare(b.dueDate ?? ""));
}
