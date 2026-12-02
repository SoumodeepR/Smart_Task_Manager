"use client";

import { useState } from "react";
import { updateTaskAction } from "@/app/actions/tasks";
import type { Task } from "@/types/task";

interface TaskEditorProps {
  task: Task;
  today: string;
}

export function TaskEditor({ task, today }: TaskEditorProps) {
  const [isEditing, setIsEditing] = useState(false);

  async function saveTask(formData: FormData) {
    await updateTaskAction(formData);
    setIsEditing(false);
  }

  return (
    <div>
      <button
        type="button"
        aria-expanded={isEditing}
        aria-controls={`edit-task-${task.id}`}
        onClick={() => setIsEditing((editing) => !editing)}
        className="rounded-md border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-100"
      >
        {isEditing ? "Close editor" : "Edit task"}
      </button>
      {isEditing && (
        <form
          id={`edit-task-${task.id}`}
          action={saveTask}
          className="mt-3 w-full max-w-2xl space-y-3 rounded-xl border border-violet-200 bg-violet-50/50 p-4"
        >
          <h3 className="text-sm font-semibold text-slate-800">
            Update task details
          </h3>
          <input type="hidden" name="id" value={task.id} />
          <label className="block text-xs font-medium text-slate-600">
            Task title
            <input
              name="title"
              required
              maxLength={200}
              defaultValue={task.title}
              className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            Description
            <textarea
              name="description"
              maxLength={2000}
              defaultValue={task.description ?? ""}
              rows={2}
              className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-medium text-slate-600">
              Status
              <select
                name="status"
                defaultValue={task.status}
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In progress</option>
                <option value="completed">Completed</option>
              </select>
            </label>
            <label className="text-xs font-medium text-slate-600">
              Priority
              <select
                name="priority"
                defaultValue={task.priority}
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <label className="text-xs font-medium text-slate-600">
              Due date
              <input
                type="date"
                name="due_date"
                defaultValue={task.dueDate ?? ""}
                min={today}
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Category *
              <input
                name="category"
                required
                maxLength={100}
                defaultValue={task.category ?? "General"}
                placeholder="e.g. Work or Personal"
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-700"
            >
              Save task
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
