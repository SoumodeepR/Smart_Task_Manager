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

function mapTask(row: TaskRow): Task {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    description: row.description,
    status: row.status,
    priority: row.priority,
    dueDate: row.due_date,
    category: row.category,
    subtasks: [],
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

  return ((data ?? []) as TaskRow[]).map(mapTask);
}
