"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STATS = [
  {
    id: "chunks",
    label: "Document chunks",
    number: "500",
    suffix: "+",
    caption: "Indexed in pgvector with 4-tier SQL RBAC",
  },
  {
    id: "sync",
    label: "Socket.io sync",
    number: "200",
    suffix: "ms",
    caption: "Under-200ms room broadcast across concurrent FlowBoard clients",
  },
  {
    id: "f1",
    label: "MLflow F1 gate",
    number: "0.82",
    suffix: "F1",
    caption: "Promoted live over 0.70 incumbent in SentinelML",
  },
  {
    id: "tests",
    label: "Automated CI tests",
    number: "110",
    suffix: "+",
    caption: "Across DocuQuery AI (60+ tests) and SentinelML (51 tests)",
  },
  {
    id: "guard",
    label: "Injection blocked",
    number: "95",
    suffix: "%+",
    caption: "Blocked by layered input-sanitization guard & -40% hallucinations",
  },
];

export function StatsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STATS[activeIdx];

  return (
    <section
      id="stats"
      className="flex min-h-screen flex-col justify-center overflow-hidden bg-[#FFB8F9] px-5 py-20 text-black sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <h2
          data-scroll-reveal="h"
          className="mb-8 text-[clamp(3.6rem,11.5vw,10rem)] font-black leading-[0.88] tracking-[-0.045em] text-black sm:mb-14"
        >
          Stats
        </h2>
        <p
          data-highlight-text=""
          className="mb-10 text-xl font-normal tracking-tight text-black sm:mb-14 sm:text-2xl"
        >
          Verified in production &amp; CI.
        </p>

        <div
          data-scroll-reveal="line"
          className="grid items-center gap-8 border-y border-black py-10 lg:grid-cols-12"
        >
          {/* Left: Circle-dot stats switcher (fa-sm__list) */}
          <ul className="space-y-1 lg:col-span-5">
            {STATS.map((stat, idx) => {
              const active = idx === activeIdx;
              return (
                <li key={stat.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`relative block w-full py-2 text-left text-[clamp(1.5rem,2.6vw,2.35rem)] leading-[1.15] tracking-[-0.025em] transition-colors duration-300 ${
                      active
                        ? "text-black"
                        : "text-black/25 hover:text-black"
                    }`}
                  >
                    <span
                      className={`absolute top-1/2 left-0 inline-block h-[0.55em] w-[0.55em] -translate-y-1/2 rounded-full bg-black transition-all duration-300 ${
                        active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                      }`}
                    />
                    <span
                      className={`inline-block transition-transform duration-300 ${
                        active ? "translate-x-[0.9em]" : "translate-x-0"
                      }`}
                    >
                      {stat.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: Giant Fine Acts Number Display */}
          <div className="flex flex-col items-start overflow-hidden lg:col-span-7 lg:items-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.25 }}
                className="text-left lg:text-right"
              >
                <div className="flex items-baseline leading-[0.82] tracking-[-0.055em] text-black">
                  <span className="text-[clamp(4.8rem,16vw,13.5rem)] font-normal">
                    {current.number}
                  </span>
                  <span className="text-[clamp(2.5rem,7vw,6.5rem)] font-normal">
                    {current.suffix}
                  </span>
                </div>
                <p className="mt-4 max-w-md text-sm font-medium text-black/75 lg:ml-auto sm:text-base">
                  {current.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
