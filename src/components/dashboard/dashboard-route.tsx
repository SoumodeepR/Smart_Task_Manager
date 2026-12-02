import { Suspense } from "react";
import { connection } from "next/server";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import type { DashboardPage } from "@/components/layout/dashboard-sidebar";
import { getTasksForCurrentUser } from "@/lib/tasks/tasks";

export function DashboardRoute({ page }: { page: DashboardPage }) {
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
      <DashboardContent page={page} />
    </Suspense>
  );
}

async function DashboardContent({ page }: { page: DashboardPage }) {
  await connection();
  const tasks = await getTasksForCurrentUser();
  return <DashboardView tasks={tasks} page={page} />;
}
