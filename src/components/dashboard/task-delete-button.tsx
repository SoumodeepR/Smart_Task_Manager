"use client";

import { useState } from "react";
import { deleteTaskAction } from "@/app/actions/tasks";

interface TaskDeleteButtonProps {
  taskId: string;
  title: string;
}

export function TaskDeleteButton({ taskId, title }: TaskDeleteButtonProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!confirming ? (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="rounded-md border border-rose-200 px-2 py-1 text-[11px] font-medium text-rose-600 hover:bg-rose-50"
        >
          Delete
        </button>
      ) : (
        <div
          role="alertdialog"
          aria-labelledby={`delete-confirmation-${taskId}`}
          className="flex flex-wrap items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2"
        >
          <span
            id={`delete-confirmation-${taskId}`}
            className="text-xs font-medium text-amber-900"
          >
            Delete &quot;{title}&quot;?
          </span>
          <form action={deleteTaskAction}>
            <input type="hidden" name="id" value={taskId} />
            <button
              type="submit"
              className="rounded-md bg-rose-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-rose-700"
            >
              OK, delete
            </button>
          </form>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
