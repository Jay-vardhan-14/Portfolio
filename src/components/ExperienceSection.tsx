"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE } from "@/data/resume";

type TabId = "01" | "02" | "03";

const TABS: { id: TabId; label: string }[] = [
  { id: "01", label: "Experience" },
  { id: "02", label: "Education" },
  { id: "03", label: "Off-Track" },
];

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<TabId>("01");

  return (
    <section
      id="track"
      className="flex min-h-screen flex-col justify-center bg-[#D9D9D9] px-5 py-20 text-black sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-20 sm:flex-row sm:items-end">
          <h2
            data-scroll-reveal="h"
            className="text-[clamp(3.6rem,11.5vw,10rem)] font-black leading-[0.88] tracking-[-0.045em] text-black"
          >
            Track
          </h2>

          {/* Fine Acts Journal-style numbered tabs (fa-jfm__tabs) */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`group flex items-center gap-2.5 text-left transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-35 hover:opacity-75"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full bg-black transition-transform duration-300 ${
                      active ? "scale-100" : "scale-0"
                    }`}
                  />
                  <span className="text-2xl font-normal tracking-tight sm:text-3xl">
                    {tab.id}
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-wider">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Editorial Panel */}
        <div
          data-scroll-reveal="line"
          className="border-t border-black/20 pt-10"
        >
          <AnimatePresence mode="wait">
            {activeTab === "01" && (
              <motion.div
                key="01"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="font-mono-tech text-xs uppercase tracking-wider text-black/60">
                    {EXPERIENCE[0].period} · {EXPERIENCE[0].mode}
                  </div>
                  <h3 className="mt-2 text-3xl font-bold tracking-tight text-black">
                    {EXPERIENCE[0].role}
                  </h3>
                  <p className="mt-1 text-base text-black/75">
                    {EXPERIENCE[0].company}
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                  {EXPERIENCE[0].bullets.map((b) => (
                    <div key={b.title} className="rounded-2xl bg-white p-6">
                      <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-black">
                        {b.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-black/75">
                        {b.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "02" && (
              <motion.div
                key="02"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 md:grid-cols-2"
              >
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="rounded-2xl bg-white p-8">
                    <div className="font-mono-tech flex items-center justify-between text-xs text-black/60">
                      <span>{edu.period}</span>
                      <span>{edu.location}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-bold tracking-tight text-black">
                      {edu.institution}
                    </h3>
                    <p className="mt-1.5 text-base text-black/75">
                      {edu.degree}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "03" && (
              <motion.div
                key="03"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 md:grid-cols-2"
              >
                {ACHIEVEMENTS.map((item) => (
                  <div key={item.title} className="rounded-2xl bg-white p-8">
                    <span className="font-mono-tech inline-block rounded-full bg-[#FFFF50] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-black">
                      {item.tag}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-black/75">
                      {item.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
