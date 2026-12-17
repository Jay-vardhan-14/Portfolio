"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/resume";
import {
  PARTICLE_AGENT_STATES,
  ParticleAgent,
  type ParticleAgentState,
} from "@/components/ui/particle-agent";

const HERO_SLIDES = [
  { phrase: "AI Systems", bg: "#FFFF50" },
  { phrase: "RAG Guards", bg: "#FFB8F9" },
  { phrase: "MLOps Gates", bg: "#B8E4FF" },
  { phrase: "Real-Time UI", bg: "#FFFF50" },
];

const FEATURED_AGENT_STATES: ParticleAgentState[] = [
  "idle",
  "thinking",
  "research",
  "review",
  "analyse",
  "voice",
  "reading",
  "speaking",
  "streaming",
];

const AGENT_INK: [number, number, number] = [0.03, 0.03, 0.04];

export function HeroSection({ labMode }: { labMode: boolean }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [agentState, setAgentState] = useState<ParticleAgentState>("idle");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];
  const displayedStates = labMode
    ? PARTICLE_AGENT_STATES
    : PARTICLE_AGENT_STATES.filter((s) => FEATURED_AGENT_STATES.includes(s.id));

  return (
    <section
      id="top"
      style={{ backgroundColor: current.bg }}
      className="relative flex min-h-screen flex-col justify-between px-5 pt-16 pb-5 text-black transition-colors duration-700 sm:px-8 sm:pt-20 sm:pb-7"
    >
      {/* Top Split: Intro Metadata + Seamless Transparent Particle Agent */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-3 lg:col-span-6">
          <p className="text-sm font-medium text-black/75 sm:text-base">
            {PROFILE.name} — {PROFILE.role}
          </p>
          <p className="max-w-lg text-sm font-medium leading-relaxed text-black/80">
            {PROFILE.subheadline}
          </p>
          <p className="max-w-lg text-xs leading-relaxed text-black/70 sm:text-sm">
            {PROFILE.heroBio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              data-magnetic-strength="22"
              className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
            >
              <span>Explore Projects</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-black/10 px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-black/20"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-black/10 px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-black/20"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div data-hero-stage="" data-parallax="down" className="lg:col-span-6">
          <div className="relative flex h-[320px] w-full flex-col justify-end sm:h-[clamp(320px,48vh,450px)]">
            <ParticleAgent
              state={agentState}
              ink={AGENT_INK}
              transparent
              className="absolute inset-0"
            />

            {/* Clean transparent state switcher pills matching Fine Acts */}
            <div
              role="radiogroup"
              aria-label="Agent state"
              className="relative z-10 mx-auto flex max-w-full flex-wrap justify-center gap-1"
            >
              {displayedStates.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={agentState === item.id}
                  title={item.note}
                  onClick={() => setAgentState(item.id)}
                  className={`font-mono-tech rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                    agentState === item.id
                      ? "bg-black text-[#FFFF50]"
                      : "bg-black/10 text-black/75 hover:bg-black/20 hover:text-black"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fine Acts Oversized Swapping Display Headline + Scroll cue */}
      <div className="mx-auto mt-4 flex w-full max-w-[1440px] items-end justify-between gap-6 sm:mt-6">
        <h1 className="text-[clamp(2.4rem,min(7.4vw,10vh),6.5rem)] font-normal leading-[1.02] tracking-[-0.045em] text-black">
          <span className="block">Engineering</span>
          <span className="relative mt-[0.14em] block h-[1.18em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={current.phrase}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
                className="block font-bold"
              >
                {current.phrase}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <a
          href="#projects"
          className="hidden shrink-0 items-center gap-2 pb-2 text-lg font-normal tracking-tight text-black transition-opacity hover:opacity-65 sm:inline-flex"
        >
          <span>Scroll</span>
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
