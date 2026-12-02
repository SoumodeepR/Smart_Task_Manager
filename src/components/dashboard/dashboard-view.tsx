import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import type { DashboardPage } from "@/components/layout/dashboard-sidebar";
import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { TaskList } from "@/components/dashboard/task-list";
import { UpcomingTasks } from "@/components/dashboard/upcoming-tasks";
import { WeeklyProgress } from "@/components/dashboard/weekly-progress";
import { TaskForm } from "@/components/dashboard/task-form";
import { signOutAction } from "@/app/actions/auth";
import type { DashboardCounts, Task } from "@/types/task";
import { getUpcomingTasks } from "@/lib/tasks/filters";
import {
  NavbarTaskSearch,
  TaskSearchProvider,
} from "@/components/dashboard/task-search-context";

interface DashboardViewProps {
  tasks: readonly Task[];
  page?: DashboardPage;
  initialSearch?: string;
  focusTaskId?: string;
}

const pageTitles: Record<DashboardPage, string> = {
  overview: "Overview",
  tasks: "My tasks",
  upcoming: "Upcoming",
};

export function DashboardView({
  tasks,
  page = "overview",
  initialSearch = "",
  focusTaskId,
}: DashboardViewProps) {
  const today = new Date().toISOString().slice(0, 10);
  const upcomingTasks = getUpcomingTasks(tasks);
  const counts = tasks.reduce<DashboardCounts>(
    (result, task) => ({
      ...result,
      total: result.total + 1,
      [task.status]: result[task.status] + 1,
    }),
    { total: 0, pending: 0, in_progress: 0, completed: 0 },
  );
  const title = pageTitles[page];

  return (
    <TaskSearchProvider
      tasks={tasks}
      initialSearch={initialSearch}
      showSuggestions={page === "overview"}
    >
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <DashboardSidebar activePage={page} />

        <div className="lg:pl-64">
          <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
              <Link href="/" className="flex items-center gap-2.5 lg:hidden">
                <BrandMark />
                <span className="text-sm font-semibold tracking-tight">taskwise</span>
              </Link>
              <div className="hidden items-center gap-2 text-sm text-slate-400 lg:flex">
                <span>Workspace</span>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-slate-700">{title}</span>
              </div>
              <NavbarTaskSearch className="mx-5 hidden min-w-0 max-w-lg flex-1 sm:block" />
              <div className="ml-auto flex items-center gap-3">
                <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
                  Supabase · live data
                </span>
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                  >
                    Sign out
                  </button>
                </form>
                <span className="flex size-9 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700 lg:hidden">
                  SR
                </span>
              </div>
            </div>
            <div className="px-5 pb-3 sm:hidden">
              <NavbarTaskSearch />
            </div>
          </header>

          <main
            id="overview"
            className="mx-auto max-w-[1440px] px-5 py-8 pb-24 sm:px-8 sm:py-10 sm:pb-24 lg:pb-10"
          >
            {page === "overview" && (
              <>
                <div className="mb-8">
                  <p className="mb-2 text-sm font-medium text-violet-700">
                    Personal workspace
                  </p>
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[30px]">
                    Your day, in focus.
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-[15px]">
                    A little progress each day adds up. Here&apos;s a look at what
                    you&apos;re working on.
                  </p>
                </div>

                <SummaryCards counts={counts} />

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
                  <div>
                    <TaskForm today={today} />
                    <TaskList tasks={tasks} today={today} />
                  </div>
                  <div className="space-y-6">
                    <WeeklyProgress tasks={tasks} />
                    <UpcomingTasks tasks={tasks} />
                  </div>
                </div>
              </>
            )}
            {page === "tasks" && (
              <>
                <div className="mb-8">
                  <p className="mb-2 text-sm font-medium text-violet-700">
                    Personal workspace
                  </p>
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[30px]">
                    My tasks
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    All tasks you have created.
                  </p>
                </div>
                <TaskList
                  tasks={tasks}
                  today={today}
                  focusTaskId={focusTaskId}
                  title="All tasks"
                  description="Select Edit task beside an item to change its details."
                />
              </>
            )}
            {page === "upcoming" && (
              <>
                <div className="mb-8">
                  <p className="mb-2 text-sm font-medium text-violet-700">
                    Personal workspace
                  </p>
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[30px]">
                    Upcoming tasks
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Tasks due today or later, excluding completed tasks.
                  </p>
                </div>
                <TaskList
                  tasks={upcomingTasks}
                  today={today}
                  title="Upcoming tasks"
                  description="Select Edit task beside an item to change its details."
                />
              </>
            )}
          </main>
        </div>
      </div>
    </TaskSearchProvider>
  );
}
