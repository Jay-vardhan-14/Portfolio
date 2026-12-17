"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { ArrowLeftRight, GripVertical, RotateCcw } from "lucide-react";

type ColId = "progress" | "done";

interface MiniTask {
  id: string;
  title: string;
  col: ColId;
  gap: number;
}

const INITIAL_TASKS: MiniTask[] = [
  { id: "t1", title: "Room-based Socket.io sync", col: "progress", gap: 1024 },
  { id: "t2", title: "Prisma 10-table RBAC schema", col: "progress", gap: 2048 },
  { id: "t3", title: "JWT + Google OAuth guard", col: "done", gap: 1024 },
];

function DraggableTaskCard({
  task,
  onQuickMove,
}: {
  task: MiniTask;
  onQuickMove: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: task.id });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs transition-colors ${
        isDragging
          ? "z-20 bg-[#B8E4FF] text-black"
          : "bg-[#161619] text-white hover:bg-white/10"
      }`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag ${task.title}`}
          className="cursor-grab opacity-60 hover:opacity-100 active:cursor-grabbing"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>
        <div className="min-w-0">
          <div className="truncate font-medium">{task.title}</div>
          <div className="font-mono-tech text-[10px] opacity-60">
            gap:{task.gap}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onQuickMove(task.id)}
        title="Move column"
        className="font-mono-tech shrink-0 rounded-full bg-white/10 p-1.5 transition-colors hover:bg-[#B8E4FF] hover:text-black"
      >
        <ArrowLeftRight className="h-3 w-3" />
      </button>
    </div>
  );
}

function KanbanColumn({
  id,
  title,
  tasks,
  onQuickMove,
}: {
  id: ColId;
  title: string;
  tasks: MiniTask[];
  onQuickMove: (id: string) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[175px] rounded-xl p-3 transition-colors ${
        isOver ? "bg-[#B8E4FF]/15" : "bg-black"
      }`}
    >
      <div className="font-mono-tech mb-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#AFAFAF]">
        <span>{title}</span>
        <span>{tasks.length}</span>
      </div>
      <div className="space-y-2">
        {tasks.map((t) => (
          <DraggableTaskCard key={t.id} task={t} onQuickMove={onQuickMove} />
        ))}
      </div>
    </div>
  );
}

export function FlowBoardSandbox() {
  const [tasks, setTasks] = useState<MiniTask[]>(INITIAL_TASKS);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [statusLog, setStatusLog] = useState<string>(
    "Socket.io connected · <200ms room sync ready"
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  );

  function moveTask(taskId: string, targetCol: ColId) {
    const current = tasks.find((t) => t.id === taskId);
    if (!current || current.col === targetCol) return;

    const snapshot = tasks;
    const nextGap =
      Math.max(0, ...tasks.filter((t) => t.col === targetCol).map((t) => t.gap)) +
      1024;

    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, col: targetCol, gap: nextGap } : t
      )
    );

    if (simulateFailure) {
      setStatusLog("Optimistic move attempted -> API error -> rolling back...");
      setTimeout(() => {
        setTasks(snapshot);
        setStatusLog("Rolled back cleanly · state consistent");
      }, 520);
    } else {
      const latency = 94 + Math.floor(Math.random() * 68);
      setStatusLog(`Room broadcast synced across clients in ${latency}ms`);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;
    moveTask(String(active.id), over.id as ColId);
  }

  function handleQuickMove(id: string) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    moveTask(id, task.col === "progress" ? "done" : "progress");
  }

  return (
    <div className="rounded-2xl border border-white/15 bg-[#0E0E10] p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#AFAFAF]">
          dnd-kit Optimistic Sync Sandbox
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSimulateFailure((v) => !v)}
            className={`font-mono-tech rounded-full px-3 py-1 text-[10px] font-medium uppercase transition-colors ${
              simulateFailure
                ? "bg-[#FFB8F9] text-black"
                : "bg-white/[0.06] text-[#AFAFAF] hover:text-white"
            }`}
          >
            {simulateFailure ? "Failure Mode: ON" : "Simulate Failure"}
          </button>
          <button
            type="button"
            onClick={() => {
              setTasks(INITIAL_TASKS);
              setStatusLog("Board reset · <200ms room sync ready");
            }}
            aria-label="Reset Kanban sandbox"
            className="rounded-full bg-white/[0.06] p-1.5 text-[#AFAFAF] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <KanbanColumn
            id="progress"
            title="In Progress"
            tasks={tasks.filter((t) => t.col === "progress")}
            onQuickMove={handleQuickMove}
          />
          <KanbanColumn
            id="done"
            title="Done"
            tasks={tasks.filter((t) => t.col === "done")}
            onQuickMove={handleQuickMove}
          />
        </div>
      </DndContext>

      <div className="font-mono-tech mt-3 flex items-center gap-2 rounded-xl bg-black px-3.5 py-2.5 text-[11px]">
        <span
          className={`h-2 w-2 rounded-full ${
            simulateFailure ? "bg-[#FFB8F9]" : "bg-[#B8E4FF]"
          }`}
        />
        <span className="truncate text-[#AFAFAF]">{statusLog}</span>
      </div>
    </div>
  );
}
