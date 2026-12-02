import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { BrandMark } from "@/components/ui/brand-mark";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { TaskList } from "@/components/dashboard/task-list";
import { UpcomingTasks } from "@/components/dashboard/upcoming-tasks";
import { WeeklyProgress } from "@/components/dashboard/weekly-progress";
import { signOutAction } from "@/app/actions/auth";
import {
  DEMO_TASK_COUNTS,
  DEMO_TASKS,
} from "@/lib/demo/dashboard-data";

export function DashboardView() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <DashboardSidebar />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur">
          <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
            <a href="#overview" className="flex items-center gap-2.5 lg:hidden">
              <BrandMark />
              <span className="text-sm font-semibold tracking-tight">taskwise</span>
            </a>
            <div className="hidden items-center gap-2 text-sm text-slate-400 lg:flex">
              <span>Workspace</span>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-slate-700">Overview</span>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
                Preview · sample data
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
        </header>

        <main
          id="overview"
          className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10"
        >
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

          <SummaryCards counts={DEMO_TASK_COUNTS} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
            <TaskList tasks={DEMO_TASKS} />
            <div className="space-y-6">
              <WeeklyProgress />
              <UpcomingTasks />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
