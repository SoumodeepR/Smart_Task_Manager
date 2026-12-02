import { createTaskAction } from "@/app/actions/tasks";

interface TaskFormProps {
  today: string;
}

export function TaskForm({ today }: TaskFormProps) {
  return (
    <form
      action={createTaskAction}
      className="mb-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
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
      <button
        type="submit"
        className="mt-4 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
      >
        Create task
      </button>
    </form>
  );
}
