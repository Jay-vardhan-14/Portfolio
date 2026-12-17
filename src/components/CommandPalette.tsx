"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { PROFILE } from "@/data/resume";

interface CommandItem {
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onToggleMode,
}: {
  open: boolean;
  onClose: () => void;
  onToggleMode: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          onClose();
        }
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const jumpTo = (selector: string) => {
    onClose();
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  const items: CommandItem[] = [
    {
      label: "Projects — DocuQuery AI / FlowBoard / SentinelML",
      hint: "Interactive flagship sandboxes",
      action: () => jumpTo("#projects"),
    },
    {
      label: "Capabilities",
      hint: "Core systems engineering pillars",
      action: () => jumpTo("#capabilities"),
    },
    {
      label: "Story Scroll",
      hint: "Pinned GSAP narrative chapters",
      action: () => jumpTo("#story"),
    },
    {
      label: "Stats",
      hint: "Production & CI metrics",
      action: () => jumpTo("#stats"),
    },
    {
      label: "Track — Experience, Education & Off-Track",
      hint: "EBibil Technologies, SRM, Hackathons",
      action: () => jumpTo("#track"),
    },
    {
      label: "Stack Wheel",
      hint: "Spin to filter technical stack",
      action: () => jumpTo("#wheels"),
    },
    {
      label: "Toggle Clean / Lab View",
      hint: "Switch detail density",
      action: () => {
        onToggleMode();
        onClose();
      },
    },
    {
      label: "Open LinkedIn Profile",
      hint: PROFILE.linkedinHandle,
      action: () => {
        window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      label: "Open GitHub Profile",
      hint: PROFILE.githubHandle,
      action: () => {
        window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
  );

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
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white text-black shadow-2xl"
          >
            <div className="flex items-center gap-3 bg-[#FFFF50] px-4 py-3.5">
              <Search className="h-4 w-4 text-black" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                className="w-full bg-transparent text-sm font-medium text-black placeholder-black/55 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-black hover:opacity-65"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              data-lenis-prevent=""
              className="max-h-72 overflow-y-auto overscroll-contain p-2"
            >
              {filtered.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-black/50">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#B8E4FF]/55"
                  >
                    <div>
                      <div className="text-sm font-semibold text-black">
                        {item.label}
                      </div>
                      <div className="font-mono-tech text-[11px] text-black/55">
                        {item.hint}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-black" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
