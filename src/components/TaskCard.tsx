"use client";
import { PRIORITY_STYLES, Task } from "@/types/board";
interface TaskCardProps {
  task: Task;
  activeDrag: boolean;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDelete: (id: string) => void;
}
export default function TaskCard({
  task,
  activeDrag,
  onDragStart,
  onDragEnd,
  onDelete,
}: TaskCardProps) {
  return (
    <article
      draggable
      onDragStart={() => onDragStart(task.id)}
      onDragEnd={onDragEnd}
      className={`border bg-[#fffef9] p-3 cursor-grab active:cursor-grabbing ${
        activeDrag
          ? "border-[#18181b] opacity-60"
          : "border-[#d6d3c9] hover:border-[#18181b]"
      }`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span
          className={`border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
            PRIORITY_STYLES[task.priority] ?? PRIORITY_STYLES.normal
          }`}
        >
          {task.priority}
        </span>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="font-mono text-[11px] text-[#78716c] hover:text-[#18181b] cursor-pointer"
        >
          [x]
        </button>
      </div>

      <h3 className="text-sm font-semibold leading-snug text-[#18181b]">
        {task.title}
      </h3>

      {task.description && (
        <p className="mt-1 text-xs leading-relaxed text-[#57534e]">
          {task.description}
        </p>
      )}

      {task.due_date && (
        <div className="mt-2.5 border-t border-[#efede4] pt-1.5 font-mono text-[11px] text-[#57534e]">
          due {task.due_date}
        </div>
      )}
    </article>
  );
}
