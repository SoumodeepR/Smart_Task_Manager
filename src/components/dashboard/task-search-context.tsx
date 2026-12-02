"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import type { Task, TaskStatus } from "@/types/task";

const statusLabels: Record<TaskStatus, string> = {
  pending: "Pending",
  in_progress: "In progress",
  completed: "Completed",
};

const statusStyles: Record<TaskStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  in_progress: "bg-blue-50 text-blue-700",
  completed: "bg-emerald-50 text-emerald-700",
};

function formatDueDate(dueDate: string | null) {
  if (!dueDate) {
    return "No due date";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${dueDate}T00:00:00Z`));
}

interface TaskSearchContextValue {
  search: string;
  setSearch: (value: string) => void;
  tasks: readonly Task[];
  showSuggestions: boolean;
}

const TaskSearchContext = createContext<TaskSearchContextValue | null>(null);

interface TaskSearchProviderProps {
  children: ReactNode;
  tasks: readonly Task[];
  initialSearch?: string;
  showSuggestions: boolean;
}

export function TaskSearchProvider({
  children,
  tasks,
  initialSearch = "",
  showSuggestions,
}: TaskSearchProviderProps) {
  const [search, setSearch] = useState(initialSearch);

  return (
    <TaskSearchContext.Provider
      value={{ search, setSearch, tasks, showSuggestions }}
    >
      {children}
    </TaskSearchContext.Provider>
  );
}

export function useTaskSearch() {
  const context = useContext(TaskSearchContext);

  if (!context) {
    throw new Error("Task search must be used within its provider.");
  }

  return context;
}

export function NavbarTaskSearch({ className = "" }: { className?: string }) {
  const { search, setSearch, tasks, showSuggestions } = useTaskSearch();
  const query = search.trim();
  const matchingTasks = showSuggestions && query
    ? tasks
        .filter((task) =>
          `${task.title} ${task.description ?? ""}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .slice(0, 5)
    : [];

  return (
    <div className={`relative ${className}`}>
      <label className="block">
        <span className="sr-only">Search tasks by title or description</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tasks by title or description"
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />
      </label>
      {showSuggestions && query && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          {matchingTasks.length > 0 ? (
            <ul aria-label="Matching tasks" className="space-y-1">
              {matchingTasks.map((task) => (
                <li key={task.id}>
                  <Link
                    href={`/tasks?query=${encodeURIComponent(query)}&focus=${encodeURIComponent(task.id)}#task-${task.id}`}
                    className="block rounded-lg px-3 py-2 hover:bg-violet-50 focus-visible:bg-violet-50 focus-visible:outline-none"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800">
                        {task.title}
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-medium ${statusStyles[task.status]}`}
                      >
                        {statusLabels[task.status]}
                      </span>
                      <span className="shrink-0 whitespace-nowrap text-[11px] text-slate-500">
                        Due: {formatDueDate(task.dueDate)}
                      </span>
                    </span>
                    {task.description && (
                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                        {task.description}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-2 text-sm text-slate-500">
              No matching tasks.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
