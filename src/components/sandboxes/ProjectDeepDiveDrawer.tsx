"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Layers, X } from "lucide-react";
import { FlagshipProject } from "@/data/resume";
import { DocuQuerySandbox } from "./DocuQuerySandbox";
import { FlowBoardSandbox } from "./FlowBoardSandbox";
import { SentinelMLSandbox } from "./SentinelMLSandbox";

function DrawerSandbox({ id }: { id: FlagshipProject["id"] }) {
  if (id === "docuquery") return <DocuQuerySandbox />;
  if (id === "flowboard") return <FlowBoardSandbox />;
  return <SentinelMLSandbox />;
}

const emptySubscribe = () => () => {};

export function ProjectDeepDiveDrawer({
  project,
  onClose,
}: {
  project: FlagshipProject | null;
  onClose: () => void;
}) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.aside
            data-lenis-prevent=""
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="relative z-10 h-full w-full max-w-2xl overflow-y-auto overscroll-contain bg-white p-6 text-black sm:p-10"
          >
            <div className="mb-7 flex items-start justify-between gap-4 border-b border-black/15 pb-5">
              <div>
                <div className="font-mono-tech inline-block rounded-full bg-[#FFFF50] px-3 py-1 text-[11px] font-medium text-black">
                  {project.index} {"//"} LIVE SANDBOX &amp; ARCHITECTURE
                </div>
                <h3 className="mt-2.5 text-3xl font-bold tracking-tight text-black">
                  {project.name}
                </h3>
                <p className="font-mono-tech mt-1 text-xs text-black/60">
                  {project.architecture.stackSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture drawer"
                className="rounded-full bg-black/5 p-2.5 text-black transition-colors hover:bg-black hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Live Sandbox inside Drawer */}
            <div className="mb-8">
              <h4 className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-wider text-black/60">
                Interactive System Sandbox
              </h4>
              <DrawerSandbox id={project.id} />
            </div>

            <div className="mb-8">
              <h4 className="font-mono-tech mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black/60">
                <Layers className="h-3.5 w-3.5" />
                Containerized Service Topology
              </h4>
              <div className="space-y-2.5">
                {project.architecture.services.map((svc) => (
                  <div key={svc.name} className="rounded-xl bg-[#F2F2F2] p-4">
                    <div className="font-mono-tech text-xs font-semibold text-black">
                      {svc.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-black/70">
                      {svc.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h4 className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-wider text-black/60">
                Execution Flow
              </h4>
              <div className="space-y-2 rounded-xl bg-black p-4 text-white">
                {project.architecture.dataFlow.map((step, i) => (
                  <div
                    key={step}
                    className="font-mono-tech flex items-start gap-2.5 text-xs"
                  >
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFFF50]" />
                    <span>
                      <span className="text-[#B8E4FF]">0{i + 1}.</span> {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-wider text-black/60">
                Verified Engineering Guarantees
              </h4>
              <ul className="space-y-2.5">
                {project.architecture.guarantees.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-black"
                  >
                    <span className="mt-0.5 rounded-full bg-[#B8E4FF] p-1">
                      <Check className="h-3 w-3 text-black" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
