"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ensureGuestSession } from "@/lib/auth";
import { COLUMNS, Task, TaskPriority, TaskStatus } from "@/types/board";
import TopBar from "@/components/TopBar";
import TaskMaker from "@/components/TaskMaker";
import BoardColumn from "@/components/BoardColumn";
export default function HomePage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [MakerOpen, setMakerOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("normal");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [hoverCol, setHoverCol] = useState<TaskStatus | null>(null);

  useEffect(() => {
    let alive = true;
    async function boot() {
      setLoading(true);
      setErrorMsg(null);
      try {
        const user = await ensureGuestSession();
        if (!alive) return;
        setUserId(user.id);

        const { data, error } = await supabase
          .from("tasks")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        if (!alive) return;
        setTasks((data as Task[]) ?? []);
      } catch (err) {
        if (!alive) return;
        setErrorMsg(
          err instanceof Error ? err.message : "Could not load board.",
        );
      } finally {
        if (alive) setLoading(false);
      }
    }

    boot();
    return () => {
      alive = false;
    };
  }, []);

  async function onCreateTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !userId) return;
    setSaving(true);
    setErrorMsg(null);
    try {
      const { data, error } = await supabase
        .from("tasks")
        .insert({
          title: title.trim(),
          description: description.trim() || null,
          status: "todo",
          priority,
          due_date: dueDate || null,
          user_id: userId,
        })
        .select()
        .single();

      if (error) throw error;

      setTasks((prev) => [data as Task, ...prev]);
      setTitle("");
      setDescription("");
      setPriority("normal");
      setDueDate("");
      setMakerOpen(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to save task.");
    } finally {
      setSaving(false);
    }
  }
  async function onDropColumn(nextStatus: TaskStatus) {
    setHoverCol(null);
    const id = draggingId;
    setDraggingId(null);
    if (!id) return;

    const task = tasks.find((item) => item.id === id);
    if (!task || task.status === nextStatus) return;

    const snapshot = tasks;
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item,
      ),
    );
    setErrorMsg(null);

    const { error } = await supabase
      .from("tasks")
      .update({ status: nextStatus })
      .eq("id", id);

    if (error) {
      setTasks(snapshot);
      setErrorMsg("Status update failed; restored previous position.");
    }
  }
  async function onDeleteTask(id: string) {
    const snapshot = tasks;
    setTasks((prev) => prev.filter((item) => item.id !== id));
    setErrorMsg(null);

    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) {
      setTasks(snapshot);
      setErrorMsg("Failed to delete task.");
    }
  }
  return (
    <div className="min-h-screen bg-[#f6f5f0] text-[#18181b]">
      <TopBar
        taskCount={tasks.length}
        userId={userId}
        MakerOpen={MakerOpen}
        onToggleMaker={() => setMakerOpen((v) => !v)}
      />

      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
        {errorMsg && (
          <div className="mb-4 flex items-center justify-between border border-[#18181b] bg-[#fef08a] px-3.5 py-2 text-xs font-medium text-[#18181b]">
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              className="ml-4 border border-[#18181b] bg-[#fffef9] px-2 py-0.5 font-mono text-[11px] cursor-pointer"
            >
              dismiss
            </button>
          </div>
        )}
        {MakerOpen && (
          <TaskMaker
            title={title}
            description={description}
            priority={priority}
            dueDate={dueDate}
            saving={saving}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onPriorityChange={setPriority}
            onDueDateChange={setDueDate}
            onClose={() => setMakerOpen(false)}
            onSubmit={onCreateTask}
          />
        )}
        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {COLUMNS.map((col) => (
              <div
                key={col.id}
                className="h-64 border border-[#d6d3c9] bg-[#fffef9] p-3"
              >
                <div className="mb-3 h-4 w-24 bg-[#efede4]" />
                <div className="space-y-2">
                  <div className="h-16 bg-[#f6f5f0]" />
                  <div className="h-16 bg-[#f6f5f0]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {COLUMNS.map((col) => (
              <BoardColumn
                key={col.id}
                id={col.id}
                label={col.label}
                tasks={tasks.filter((t) => t.status === col.id)}
                isDropTarget={hoverCol === col.id}
                draggingId={draggingId}
                onDragOverColumn={(colId) => {
                  if (hoverCol !== colId) setHoverCol(colId);
                }}
                onDragLeaveColumn={(colId) => {
                  if (hoverCol === colId) setHoverCol(null);
                }}
                onDropOnColumn={onDropColumn}
                onDragStartTask={(id) => setDraggingId(id)}
                onDragEndTask={() => {
                  setDraggingId(null);
                  setHoverCol(null);
                }}
                onDeleteTask={onDeleteTask}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
