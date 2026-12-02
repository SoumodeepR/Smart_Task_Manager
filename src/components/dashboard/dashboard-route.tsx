import { Suspense } from "react";
import { connection } from "next/server";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import type { DashboardPage } from "@/components/layout/dashboard-sidebar";
import { getTasksForCurrentUser } from "@/lib/tasks/tasks";

interface DashboardRouteProps {
  page: DashboardPage;
  searchParams?: Promise<{
    query?: string | string[];
    focus?: string | string[];
  }>;
}

export function DashboardRoute({ page, searchParams }: DashboardRouteProps) {
  return (
    <Suspense
      fallback={
        <main
          role="status"
          className="flex min-h-screen items-center justify-center text-sm text-slate-500"
        >
          Loading your tasks...
        </main>
      }
    >
      <DashboardContent page={page} searchParams={searchParams} />
    </Suspense>
  );
}

async function DashboardContent({
  page,
  searchParams,
}: DashboardRouteProps) {
  await connection();
  const params = searchParams ? await searchParams : {};
  const tasks = await getTasksForCurrentUser();
  const query = Array.isArray(params.query) ? params.query[0] : params.query;
  const focusTaskId = Array.isArray(params.focus) ? params.focus[0] : params.focus;

  return (
    <DashboardView
      tasks={tasks}
      page={page}
      initialSearch={query ?? ""}
      focusTaskId={focusTaskId}
    />
  );
}
