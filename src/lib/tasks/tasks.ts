import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Task, TaskPriority, TaskStatus } from "@/types/task";

interface TaskRow {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  category: string | null;
  created_at: string;
  updated_at: string;
}

interface TaskSubtaskRow {
  id: string;
  task_id: string;
  title: string;
  is_completed: boolean;
  position: number;
}

function mapTask(row: TaskRow, subtasks: readonly TaskSubtaskRow[]): Task {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    description: row.description,
    status: row.status,
    priority: row.priority,
    dueDate: row.due_date,
    category: row.category,
    subtasks: subtasks.map((subtask) => ({
      id: subtask.id,
      title: subtask.title,
      isCompleted: subtask.is_completed,
    })),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getTasksForCurrentUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    if (error.code === "PGRST205") {
      throw new Error(
        "Supabase cannot find public.tasks. Apply supabase/migrations/20261202000000_create_tasks.sql in the SQL editor for the project configured in .env, then reload.",
        { cause: error },
      );
    }

    throw new Error("Unable to load tasks.", { cause: error });
  }

  const taskRows = (data ?? []) as TaskRow[];

  if (taskRows.length === 0) {
    return [];
  }

  const { data: subtaskData, error: subtaskError } = await supabase
    .from("task_subtasks")
    .select("id, task_id, title, is_completed, position")
    .in("task_id", taskRows.map((task) => task.id))
    .order("position", { ascending: true });

  if (subtaskError) {
    if (subtaskError.code === "PGRST205") {
      throw new Error(
        "Supabase cannot find public.task_subtasks. Re-run supabase/migrations/20261202000000_create_tasks.sql in the SQL editor, then reload.",
        { cause: subtaskError },
      );
    }

    throw new Error("Unable to load task breakdowns.", { cause: subtaskError });
  }

  const subtasksByTask = new Map<string, TaskSubtaskRow[]>();
  for (const subtask of (subtaskData ?? []) as TaskSubtaskRow[]) {
    const taskSubtasks = subtasksByTask.get(subtask.task_id) ?? [];
    taskSubtasks.push(subtask);
    subtasksByTask.set(subtask.task_id, taskSubtasks);
  }

  return taskRows.map((task) =>
    mapTask(task, subtasksByTask.get(task.id) ?? []),
  );
}
