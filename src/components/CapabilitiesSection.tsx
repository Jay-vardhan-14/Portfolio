"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CAPABILITIES = [
  {
    id: "rag",
    title: "Enforce SQL-layer AI security",
    metric: "0 Violations",
    detail:
      "Embedding role-based access control directly inside pgvector SQL queries and layering prompt-injection sanitization (95%+ blocked).",
    color: "#FFFF50",
  },
  {
    id: "realtime",
    title: "Sync multi-client state under 200ms",
    metric: "<200ms Sync",
    detail:
      "Room-based Socket.io broadcasting paired with gap-indexed PostgreSQL schemas and automatic optimistic UI rollback on failure.",
    color: "#B8E4FF",
  },
  {
    id: "mlops",
    title: "Gate model promotions by live F1",
    metric: "0.70 → 0.82 F1",
    detail:
      "8-stage Airflow DAGs with seed-locked MLflow tracking, automated challenger promotion gates, and daily Evidently AI drift telemetry.",
    color: "#FFB8F9",
  },
  {
    id: "crm",
    title: "Automate B2B & product pipelines",
    metric: "Minutes Hand-Off",
    detail:
      "At EBibil Technologies: shipped responsive JavaScript features, reproducible AI dataset evals, and REST API CRM lead-funnel automation.",
    color: "#00BB88",
  },
  {
    id: "containers",
    title: "Ship CI-tested Docker stacks",
    metric: "110+ CI Tests",
    detail:
      "4-to-6 container Docker Compose topologies verified via GitHub Actions CI/CD, hitting 80%+ test coverage and full stack health in 71s.",
    color: "#FFFF50",
  },
];

export function CapabilitiesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CAPABILITIES[activeIdx];

  return (
    <section
      id="capabilities"
      className="flex min-h-screen flex-col justify-center bg-white px-5 py-24 text-black sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-12">
        {/* Left: Prefix + Active Visual Card (fa-wwdm style) */}
        <div className="lg:col-span-6">
          <div
            data-scroll-reveal="h"
            className="mb-8 text-[clamp(2rem,3.5vw,3.5rem)] font-normal tracking-[-0.03em] text-black"
          >
            I engineer
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              style={{ backgroundColor: current.color }}
              className="flex min-h-[260px] flex-col justify-between rounded-2xl p-8 transition-colors duration-500 sm:p-10"
            >
              <div className="font-mono-tech text-xs uppercase tracking-widest text-black/70">
                0{activeIdx + 1} {"//"} Core Capability
              </div>
              <div>
                <div className="text-[clamp(2.2rem,5vw,4rem)] font-bold leading-none tracking-[-0.04em] text-black">
                  {current.metric}
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-black/80 sm:text-base">
                  {current.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Interactive Opacity-Shifting List (fa-wwdm__list) */}
        <div data-scroll-reveal="ctn" className="lg:col-span-6">
          <ul className="divide-y divide-black/10">
            {CAPABILITIES.map((cap, idx) => {
              const active = idx === activeIdx;
              return (
                <li key={cap.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`w-full py-5 text-left text-xl font-normal tracking-[-0.02em] transition-opacity duration-300 sm:text-2xl ${
                      active ? "opacity-100" : "opacity-30 hover:opacity-75"
                    }`}
                  >
                    {cap.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
