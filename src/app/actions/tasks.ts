"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { TaskPriority, TaskStatus } from "@/types/task";

const statuses: readonly TaskStatus[] = ["pending", "in_progress", "completed"];
const priorities: readonly TaskPriority[] = ["low", "medium", "high"];

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, name: string) {
  const value = text(formData, name);
  return value.length > 0 ? value : null;
}

function getTaskCategory(formData: FormData) {
  const category = text(formData, "category");

  if (!category) {
    throw new Error("A task category is required.");
  }

  if (category.length > 100) {
    throw new Error("Task categories must be 100 characters or fewer.");
  }

  return category;
}

function getDueDate(formData: FormData) {
  const dueDate = optionalText(formData, "due_date");

  if (!dueDate) {
    return null;
  }

  const parsedDate = new Date(`${dueDate}T00:00:00.000Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(dueDate) ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== dueDate
  ) {
    throw new Error("Enter a valid due date.");
  }

  const today = new Date().toISOString().slice(0, 10);
  if (dueDate < today) {
    throw new Error("Due date cannot be before today.");
  }

  return dueDate;
}

function getTaskFields(formData: FormData) {
  const title = text(formData, "title");
  const status = text(formData, "status") as TaskStatus;
  const priority = text(formData, "priority") as TaskPriority;

  if (!title) {
    throw new Error("A task title is required.");
  }

  if (title.length > 200) {
    throw new Error("Task titles must be 200 characters or fewer.");
  }

  if (!statuses.includes(status)) {
    throw new Error("Choose a valid task status.");
  }

  if (!priorities.includes(priority)) {
    throw new Error("Choose a valid task priority.");
  }

  const description = optionalText(formData, "description");
  if (description && description.length > 2000) {
    throw new Error("Descriptions must be 2000 characters or fewer.");
  }

  return {
    title,
    description,
    status,
    priority,
    due_date: getDueDate(formData),
    category: getTaskCategory(formData),
  };
}

async function getAuthenticatedUserId() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    throw new Error("You must be signed in to manage tasks.");
  }

  return { supabase, userId: data.claims.sub };
}

export async function createTaskAction(formData: FormData) {
  const { supabase, userId } = await getAuthenticatedUserId();
  const fields = getTaskFields(formData);
  const { error } = await supabase.from("tasks").insert({
    ...fields,
    user_id: userId,
  });

  if (error) {
    throw new Error("Unable to create the task.", { cause: error });
  }

  revalidatePath("/");
}

export async function updateTaskAction(formData: FormData) {
  const { supabase } = await getAuthenticatedUserId();
  const id = text(formData, "id");

  if (!id) {
    throw new Error("Task ID is required.");
  }

  const fields = getTaskFields(formData);
  const { data, error } = await supabase
    .from("tasks")
    .update(fields)
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to update the task.", { cause: error });
  }

  if (!data) {
    throw new Error(
      "The task was not updated. It may not exist or your account may not have permission to change it.",
    );
  }

  revalidatePath("/");
}

export async function deleteTaskAction(formData: FormData) {
  const { supabase } = await getAuthenticatedUserId();
  const id = text(formData, "id");

  if (!id) {
    throw new Error("Task ID is required.");
  }

  const { error } = await supabase.from("tasks").delete().eq("id", id);

  if (error) {
    throw new Error("Unable to delete the task.", { cause: error });
  }

  revalidatePath("/");
}

export async function toggleTaskAction(formData: FormData) {
  const { supabase } = await getAuthenticatedUserId();
  const id = text(formData, "id");
  const status = text(formData, "status") as TaskStatus;

  if (!id || !statuses.includes(status)) {
    throw new Error("Task ID and status are required.");
  }

  const { data, error } = await supabase
    .from("tasks")
    .update({ status })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to update the task.", { cause: error });
  }

  if (!data) {
    throw new Error(
      "The task status was not updated. It may not exist or your account may not have permission to change it.",
    );
  }

  revalidatePath("/");
}

export async function toggleTaskSubtaskAction(
  subtaskId: string,
  isCompleted: boolean,
) {
  const { supabase } = await getAuthenticatedUserId();
  const id = subtaskId.trim();

  if (!id || typeof isCompleted !== "boolean") {
    throw new Error("A subtask ID and completion state are required.");
  }

  const { data, error } = await supabase
    .from("task_subtasks")
    .update({ is_completed: isCompleted })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to update the subtask.", { cause: error });
  }

  if (!data) {
    throw new Error(
      "The subtask was not updated. It may not exist or your account may not have permission to change it.",
    );
  }

  revalidatePath("/");
  revalidatePath("/tasks");
  revalidatePath("/upcoming");
}
