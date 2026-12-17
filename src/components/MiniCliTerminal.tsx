"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/resume";

const COMMAND_RESPONSES: Record<string, string[]> = {
  help: ["Available commands: whoami | projects | stack | contact | clear"],
  whoami: [
    "Jay Vardhan Singh — Integrated M.Tech CSE @ SRM (2023-2028)",
    "Technology Intern @ EBibil Technologies Pvt. Ltd.",
  ],
  projects: [
    "01 // DocuQuery AI  -> SQL-RBAC RAG, 500+ chunks, sub-2.5s",
    "02 // FlowBoard     -> <200ms Socket.io Kanban, 10-table Prisma",
    "03 // SentinelML    -> 8-stage Airflow + F1 Gate (0.70 -> 0.82)",
  ],
  stack: [
    "Python, TypeScript, SQL | FastAPI, React, Next.js, Socket.io",
    "PyTorch, pgvector, Airflow, MLflow, Evidently | Docker, CI/CD, AWS",
  ],
  contact: [
    `GitHub: ${PROFILE.githubHandle}`,
    `LinkedIn: ${PROFILE.linkedinHandle}`,
  ],
};

/**
 * Interactive profile Mini CLI terminal shared between the CTA band and navbar modal.
 */
export function MiniCliTerminal({ autoFocus = false }: { autoFocus?: boolean }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "jay@systems:~$ type 'help' to inspect profile",
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory(["jay@systems:~$ cleared"]);
      setInput("");
      return;
    }

    const out = COMMAND_RESPONSES[cmd] ?? [
      `command not found: ${cmd}. Try 'help'.`,
    ];
    setHistory((prev) => [...prev, `jay@systems:~$ ${cmd}`, ...out]);
    setInput("");
  }

  return (
    <div className="rounded-2xl bg-black p-5 text-white">
      <div
        data-lenis-prevent=""
        className="font-mono-tech max-h-56 space-y-1 overflow-y-auto overscroll-contain text-xs"
      >
        {history.map((line, i) => (
          <div
            key={i}
            className={
              line.startsWith("jay@") ? "text-[#FFFF50]" : "text-white/75"
            }
          >
            {line}
          </div>
        ))}
      </div>
      <form
        onSubmit={handleSubmit}
        className="font-mono-tech mt-3 flex items-center gap-2 border-t border-white/15 pt-3 text-xs"
      >
        <span className="text-[#FFFF50]">jay@systems:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="help, whoami, projects, stack, contact..."
          className="w-full bg-transparent text-white placeholder-white/40 focus:outline-none"
        />
      </form>
    </div>
  );
}

/**
 * Floating Mini CLI modal triggered from the navbar button.
 */
export function MiniCliModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-black text-white shadow-2xl"
          >
            <div className="font-mono-tech flex items-center justify-between border-b border-white/15 px-5 py-3 text-xs text-white/70">
              <span className="inline-flex items-center gap-2 text-[#FFFF50]">
                <Terminal className="h-3.5 w-3.5" />
                <span>Mini CLI // jay@systems</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Mini CLI"
                className="rounded-full p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <MiniCliTerminal autoFocus />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
