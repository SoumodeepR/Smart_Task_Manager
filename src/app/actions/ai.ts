"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { SaveTaskStepsResult } from "@/types/ai";
import { MAX_TASK_SUBTASKS } from "@/types/task";

interface ExistingSubtask {
  title: string;
  position: number;
}

export async function saveAcceptedTaskStepsAction(
  taskId: string,
  acceptedSteps: string[],
): Promise<SaveTaskStepsResult> {
  const normalizedTaskId = taskId.trim();
  if (!normalizedTaskId) {
    return { ok: false, error: "Select a task before saving steps." };
  }

  if (
    !Array.isArray(acceptedSteps) ||
    acceptedSteps.length === 0 ||
    acceptedSteps.length > MAX_TASK_SUBTASKS
  ) {
    return {
      ok: false,
      error: `Select between 1 and ${MAX_TASK_SUBTASKS} steps to save.`,
    };
  }

  const steps: string[] = [];
  for (const item of acceptedSteps) {
    if (typeof item !== "string") {
      return { ok: false, error: "The selected steps are invalid." };
    }

    const step = item.trim();
    if (!step || step.length > 200) {
      return {
        ok: false,
        error: "Each step must be between 1 and 200 characters.",
      };
    }

    if (!steps.some((existing) => existing.toLowerCase() === step.toLowerCase())) {
      steps.push(step);
    }
  }

  if (steps.length === 0) {
    return { ok: false, error: "Select at least one step to save." };
  }

  const supabase = await createSupabaseServerClient();
  const { data: claims, error: authError } = await supabase.auth.getClaims();
  if (authError || !claims?.claims?.sub) {
    return { ok: false, error: "Sign in to save task steps." };
  }

  const { data: task, error: taskError } = await supabase
    .from("tasks")
    .select("id")
    .eq("id", normalizedTaskId)
    .maybeSingle();
  if (taskError || !task) {
    return {
      ok: false,
      error: "Could not find this task or you do not have permission to change it.",
    };
  }

  const { data: existingSubtasks, error: subtasksError } = await supabase
    .from("task_subtasks")
    .select("title, position")
    .eq("task_id", normalizedTaskId)
    .order("position", { ascending: false });
  if (subtasksError) {
    console.error("Unable to check existing task steps", {
      code: subtasksError.code,
    });
    return { ok: false, error: "Could not check the task's saved steps." };
  }

  const existing = (existingSubtasks ?? []) as ExistingSubtask[];
  const existingTitles = new Set(
    existing.map((subtask) => subtask.title.trim().toLowerCase()),
  );
  const newSteps = steps.filter(
    (step) => !existingTitles.has(step.toLowerCase()),
  );

  if (newSteps.length === 0) {
    return {
      ok: false,
      error: "Those steps are already saved for this task.",
    };
  }

  const availableSlots = MAX_TASK_SUBTASKS - existing.length;
  if (newSteps.length > availableSlots) {
    return {
      ok: false,
      error: `A task can have no more than ${MAX_TASK_SUBTASKS} saved steps. Remove some selections and try again.`,
    };
  }

  const firstPosition = (existing[0]?.position ?? -1) + 1;
  const { error: insertError } = await supabase.from("task_subtasks").insert(
    newSteps.map((title, index) => ({
      task_id: normalizedTaskId,
      title,
      position: firstPosition + index,
    })),
  );

  if (insertError) {
    console.error("Unable to save selected task steps", {
      code: insertError.code,
    });
    return { ok: false, error: "Could not save the selected steps. Try again." };
  }

  revalidatePath("/");
  revalidatePath("/tasks");
  revalidatePath("/upcoming");

  return { ok: true };
}
