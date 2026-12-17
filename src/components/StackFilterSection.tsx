"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { DomainCategory, SKILLS } from "@/data/resume";

const WHEEL_DOMAINS: { name: DomainCategory; short: string; angle: number }[] = [
  { name: "All", short: "ALL STACK", angle: 0 },
  { name: "AI & RAG", short: "AI & RAG", angle: -60 },
  { name: "MLOps & Data", short: "MLOPS", angle: -120 },
  { name: "Backend & Real-Time", short: "BACKEND", angle: -180 },
  { name: "Frontend", short: "FRONTEND", angle: -240 },
  { name: "DevOps & CI", short: "DEVOPS", angle: -300 },
];

export function StackFilterSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = WHEEL_DOMAINS[activeIdx];
  const activeDomain = current.name;

  const matchingSkills =
    activeDomain === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.domains.includes(activeDomain));

  function spinRandom() {
    setActiveIdx((prev) => (prev + 1) % WHEEL_DOMAINS.length);
  }

  return (
    <section
      id="wheels"
      className="flex min-h-screen flex-col justify-center overflow-hidden bg-[#FFFF50] px-5 py-24 text-black sm:px-8 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <p
          data-highlight-text=""
          className="mb-14 max-w-2xl text-2xl font-normal leading-snug tracking-[-0.02em] text-black sm:text-3xl"
        >
          Not sure where to start? Spin the wheel to explore my engineering stack.
        </p>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Fine Acts-style Interactive Circular SVG Wheel (fa-wowm) */}
          <div
            data-parallax="up"
            className="flex flex-col items-center lg:col-span-5"
          >
            <div className="relative h-[320px] w-[320px] sm:h-[400px] sm:w-[400px]">
              {/* Top Indicator Notch */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-black"
              />

              <motion.svg
                viewBox="0 0 500 500"
                animate={{ rotate: current.angle }}
                transition={{ type: "spring", stiffness: 90, damping: 16 }}
                className="h-full w-full select-none"
              >
                <circle
                  cx="250"
                  cy="250"
                  r="244"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="1.5"
                />
                <circle
                  cx="250"
                  cy="250"
                  r="62"
                  fill="#000000"
                />

                {WHEEL_DOMAINS.map((seg, idx) => {
                  const deg = idx * 60;
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const x2 = 250 + Math.cos(rad) * 244;
                  const y2 = 250 + Math.sin(rad) * 244;
                  const tx = 250 + Math.cos(rad) * 165;
                  const ty = 250 + Math.sin(rad) * 165;
                  const isActive = idx === activeIdx;

                  return (
                    <g
                      key={seg.name}
                      onClick={() => setActiveIdx(idx)}
                      className="cursor-pointer"
                    >
                      <line
                        x1="250"
                        y1="250"
                        x2={x2}
                        y2={y2}
                        stroke="#000000"
                        strokeOpacity="0.18"
                        strokeWidth="1"
                      />
                      <text
                        x={tx}
                        y={ty}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${deg}, ${tx}, ${ty})`}
                        fill={isActive ? "#000000" : "rgba(0,0,0,0.45)"}
                        fontSize="16"
                        fontWeight={isActive ? "700" : "500"}
                        letterSpacing="0.05em"
                      >
                        {seg.short}
                      </text>
                    </g>
                  );
                })}
              </motion.svg>

              {/* Center Spin Button */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={spinRandom}
                  data-magnetic-strength="22"
                  aria-label="Spin stack wheel"
                  className="pointer-events-auto flex h-20 w-20 flex-col items-center justify-center rounded-full bg-black text-white transition-transform hover:scale-105 sm:h-24 sm:w-24"
                >
                  <RotateCw className="h-4 w-4 text-[#FFFF50]" />
                  <span className="font-mono-tech mt-1 text-[10px] uppercase tracking-wider text-[#FFFF50]">
                    Spin
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Domain Selection + Filtered Tools */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap gap-2">
              {WHEEL_DOMAINS.map((d, idx) => (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    idx === activeIdx
                      ? "bg-black text-[#FFFF50]"
                      : "bg-black/10 text-black hover:bg-black/20"
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {matchingSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl bg-white/85 px-3.5 py-3 transition-colors hover:bg-white"
                >
                  <div className="text-sm font-semibold text-black">
                    {skill.name}
                  </div>
                  <div className="font-mono-tech mt-1 truncate text-[10px] text-black/55">
                    {skill.usedIn.join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
