"use client";
import React from "react";
import { TaskPriority } from "@/types/board";
interface TaskMakerProps {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  saving: boolean;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onPriorityChange: (value: TaskPriority) => void;
  onDueDateChange: (value: string) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}
export default function TaskMaker({
  title,
  description,
  priority,
  dueDate,
  saving,
  onTitleChange,
  onDescriptionChange,
  onPriorityChange,
  onDueDateChange,
  onClose,
  onSubmit,
}: TaskMakerProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="mb-5 border border-[#18181b] bg-[#fffef9] p-4"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[#d6d3c9] pb-2">
        <span className="font-mono text-xs font-semibold uppercase text-[#57534e]">
          Make New Task
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-6">
          <label className="mb-1 block font-mono text-[11px] uppercase text-[#57534e]">
            Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Title of task"
            className="w-full border border-[#d6d3c9] bg-[#f6f5f0] px-2.5 py-1.5 text-sm text-[#18181b] focus:border-[#18181b] focus:bg-[#fffef9] focus:outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <label className="mb-1 block font-mono text-[11px] uppercase text-[#57534e]">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value as TaskPriority)}
            className="w-full border border-[#d6d3c9] bg-[#f6f5f0] px-2.5 py-1.5 text-sm text-[#18181b] focus:border-[#18181b] focus:bg-[#fffef9] focus:outline-none"
          >
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <label className="mb-1 block font-mono text-[11px] uppercase text-[#57534e]">
            Due Date
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => onDueDateChange(e.target.value)}
            className="w-full border border-[#d6d3c9] bg-[#f6f5f0] px-2.5 py-1.5 text-sm text-[#18181b] focus:border-[#18181b] focus:bg-[#fffef9] focus:outline-none"
          />
        </div>
        <div className="md:col-span-12">
          <label className="mb-1 block font-mono text-[11px] uppercase text-[#57534e]">
            Notes
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="Notes of task"
            className="w-full border border-[#d6d3c9] bg-[#f6f5f0] px-2.5 py-1.5 text-sm text-[#18181b] focus:border-[#18181b] focus:bg-[#fffef9] focus:outline-none"
          />
        </div>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="border border-[#d6d3c9] bg-[#efede4] px-3 py-1.5 text-xs font-medium text-[#18181b] hover:bg-[#e5e2d5] cursor-pointer"
        >
          Close
        </button>
        <button
          type="submit"
          disabled={saving || !title.trim()}
          className="border border-[#18181b] bg-[#eab308] px-3.5 py-1.5 text-xs font-bold text-[#141204] hover:bg-[#facc15] disabled:opacity-50 cursor-pointer"
        >
          {saving ? "Saving..." : "Save Task"}
        </button>
      </div>
    </form>
  );
}
