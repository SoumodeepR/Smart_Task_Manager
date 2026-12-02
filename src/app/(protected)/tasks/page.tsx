import { DashboardRoute } from "@/components/dashboard/dashboard-route";

interface MyTasksPageProps {
  searchParams: Promise<{
    query?: string | string[];
    focus?: string | string[];
  }>;
}

export default function MyTasksPage({ searchParams }: MyTasksPageProps) {
  return <DashboardRoute page="tasks" searchParams={searchParams} />;
}
