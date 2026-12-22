export type TaskStatus = "todo" | "in_progress" | "in_review" | "done";
export type TaskPriority = "low" | "normal" | "high";
export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  user_id: string;
  created_at: string;
}
export const COLUMNS: { id: TaskStatus; label: string }[] = [
  { id: "todo", label: "To Do" },
  { id: "in_progress", label: "In Porgress" },
  { id: "in_review", label: "In Review" },
  { id: "done", label: "Done" },
];
export const PRIORITY_STYLES: Record<TaskPriority, string> = {
  low: "bg-[#efede4] text-[#57534e] border-[#d6d3c9]",
  normal: "bg-[#fef9c3] text-[#713f12] border-[#eab308]",
  high: "bg-[#18181b] text-[#facc15] border-[#18181b]",
};
