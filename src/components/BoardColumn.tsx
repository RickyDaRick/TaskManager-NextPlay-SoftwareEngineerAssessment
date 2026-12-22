"use client";
import { Task, TaskStatus } from "@/types/board";
import TaskCard from "./TaskCard";
interface BoardColumnProps {
  id: TaskStatus;
  label: string;
  tasks: Task[];
  isDropTarget: boolean;
  draggingId: string | null;
  onDragOverColumn: (id: TaskStatus) => void;
  onDragLeaveColumn: (id: TaskStatus) => void;
  onDropOnColumn: (id: TaskStatus) => void;
  onDragStartTask: (id: string) => void;
  onDragEndTask: () => void;
  onDeleteTask: (id: string) => void;
}
export default function BoardColumn({
  id,
  label,
  tasks,
  isDropTarget,
  draggingId,
  onDragOverColumn,
  onDragLeaveColumn,
  onDropOnColumn,
  onDragStartTask,
  onDragEndTask,
  onDeleteTask,
}: BoardColumnProps) {
  return (
    <section
      onDragOver={(e) => {
        e.preventDefault();
        onDragOverColumn(id);
      }}
      onDragLeave={() => onDragLeaveColumn(id)}
      onDrop={() => onDropOnColumn(id)}
      className={`flex min-h-[440px] flex-col border ${
        isDropTarget
          ? "border-[#18181b] bg-[#fef9c3]"
          : "border-[#d6d3c9] bg-[#efede4]/70"
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#d6d3c9] bg-[#fffef9] px-3 py-2">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wide text-[#18181b]">
            {label}
          </h2>
        </div>
        <span className="border border-[#d6d3c9] bg-[#f6f5f0] px-1.5 py-0.5 font-mono text-[11px] text-[#57534e]">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-2.5">
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-4 font-mono text-xs text-[#78716c]">
            empty
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              activeDrag={draggingId === task.id}
              onDragStart={onDragStartTask}
              onDragEnd={onDragEndTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </section>
  );
}
