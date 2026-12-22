"use client";
interface TopBarProps {
  taskCount: number;
  userId: string | null;
  MakerOpen: boolean;
  onToggleMaker: () => void;
}
export default function TopBar({
  taskCount,
  userId,
  MakerOpen,
  onToggleMaker,
}: TopBarProps) {
  return (
    <header className="border-b border-[#d6d3c9] bg-[#fffef9]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-block h-4 w-4 border border-[#18181b] bg-[#eab308]" />
          <h1 className="text-base font-bold tracking-tight">BOARD</h1>
          <span className="border border-[#d6d3c9] bg-[#efede4] px-2 py-0.5 font-mono text-xs text-[#57534e]">
            {taskCount} {taskCount === 1 ? "task" : "tasks"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#57534e]">
            {`guest:${userId}`}
          </span>
          <button
            type="button"
            onClick={onToggleMaker}
            className="border border-[#18181b] bg-[#eab308] px-3 py-1.5 text-xs font-bold text-[#141204] hover:bg-[#facc15] cursor-pointer"
          >
            {MakerOpen ? "Cancel" : "+ Add Task"}
          </button>
        </div>
      </div>
    </header>
  );
}
