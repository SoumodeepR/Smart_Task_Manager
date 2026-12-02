"use client";

import { useState } from "react";
import { createTaskAction } from "@/app/actions/tasks";

interface TaskFormProps {
  today: string;
}

export function TaskForm({ today }: TaskFormProps) {
  const [isOpen, setIsOpen] = useState(false);

  async function submitTask(formData: FormData) {
    await createTaskAction(formData);
    setIsOpen(false);
  }

  return (
    <div className="mb-6">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="create-task-form"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="size-4"
        >
          <path
            d={isOpen ? "m5 5 10 10M15 5 5 15" : "M10 4v12M4 10h12"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        {isOpen ? "Close form" : "Create task"}
      </button>
      {isOpen && (
        <form
          id="create-task-form"
          action={submitTask}
          className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
        >
          <h2 className="text-base font-semibold text-slate-900">Add a task</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <label className="text-xs font-medium text-slate-600 md:col-span-2">
              Title
              <input
                name="title"
                required
                maxLength={200}
                placeholder="What needs to be done?"
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
            </label>
            <label className="text-xs font-medium text-slate-600 md:col-span-2">
              Description
              <textarea
                name="description"
                maxLength={2000}
                rows={2}
                placeholder="Optional details"
                className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Status
              <select
                name="status"
                defaultValue="pending"
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-900"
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
                defaultValue="medium"
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-900"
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
                min={today}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-900"
              />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Category *
              <input
                name="category"
                required
                maxLength={100}
                placeholder="e.g. Work or Personal"
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-900"
              />
            </label>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
            >
              Create task
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
