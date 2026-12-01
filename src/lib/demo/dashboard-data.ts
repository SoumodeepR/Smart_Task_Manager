import type {
  DashboardCounts,
  DashboardTaskPreview,
  UpcomingTaskPreview,
} from "@/types/task";

export const DEMO_TASKS = [
  {
    id: "product-launch",
    title: "Plan the product launch",
    description: "Coordinate the launch checklist and align the team.",
    status: "in_progress",
    priority: "high",
    dueLabel: "Today",
    initials: "PL",
    avatarTone: "violet",
  },
  {
    id: "interview-notes",
    title: "Review customer interview notes",
    description: "Pull out recurring themes and share the key insights.",
    status: "pending",
    priority: "medium",
    dueLabel: "Tomorrow",
    initials: "RC",
    avatarTone: "amber",
  },
  {
    id: "onboarding-guide",
    title: "Update the onboarding guide",
    description: "Refresh screenshots and clarify the first-run steps.",
    status: "in_progress",
    priority: "low",
    dueLabel: "Dec 4",
    initials: "OG",
    avatarTone: "sky",
  },
  {
    id: "weekly-update",
    title: "Send the weekly team update",
    description: "Share progress, decisions, and next week's focus.",
    status: "completed",
    priority: "low",
    dueLabel: "Done",
    initials: "WU",
    avatarTone: "emerald",
  },
] satisfies DashboardTaskPreview[];

export const DEMO_TASK_COUNTS = DEMO_TASKS.reduce<DashboardCounts>(
  (counts, task) => ({
    ...counts,
    total: counts.total + 1,
    [task.status]: counts[task.status] + 1,
  }),
  {
    total: 0,
    pending: 0,
    in_progress: 0,
    completed: 0,
  },
);

export const DEMO_WEEKLY_ACTIVITY = [
  { day: "M", value: 42 },
  { day: "T", value: 66 },
  { day: "W", value: 50 },
  { day: "T", value: 82 },
  { day: "F", value: 58 },
  { day: "S", value: 72 },
  { day: "S", value: 35 },
] as const;

export const DEMO_UPCOMING_TASKS: UpcomingTaskPreview[] = [
  {
    id: "interview-notes",
    title: "Customer interview review",
    date: "Dec 02",
    note: "Tomorrow · Medium priority",
    tone: "violet",
  },
  {
    id: "onboarding-guide",
    title: "Update onboarding guide",
    date: "Dec 04",
    note: "Friday · Low priority",
    tone: "amber",
  },
];
