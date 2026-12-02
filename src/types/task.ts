export type TaskStatus = "pending" | "in_progress" | "completed";

export type TaskPriority = "low" | "medium" | "high";

export type AvatarTone = "violet" | "amber" | "sky" | "emerald";

export const MAX_TASK_SUBTASKS = 5;

export interface TaskSubtask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  category: string | null;
  subtasks: TaskSubtask[];
  createdAt: string;
  updatedAt: string;
}

export type DashboardTaskPreview = Pick<
  Task,
  "id" | "title" | "description" | "status" | "priority"
> & {
  dueLabel: string;
  initials: string;
  avatarTone: AvatarTone;
};

export interface DashboardCounts {
  total: number;
  pending: number;
  in_progress: number;
  completed: number;
}

export interface UpcomingTaskPreview {
  id: string;
  title: string;
  date: string;
  note: string;
  tone: "violet" | "amber";
}
