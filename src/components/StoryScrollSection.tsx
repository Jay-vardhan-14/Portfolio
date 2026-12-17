"use client";

import Image from "next/image";
import ethosPortrait from "../../public/jay-vardhan-ethos.png";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { FlowSection } from "@/components/ui/story-scroll";

export function StoryScrollSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <FlowSection
        id="story"
        aria-label="01 — Engineering ethos"
        style={{ backgroundColor: "#fd5200", color: "#fff" }}
      >
        <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em]">
          01 — Engineering Ethos
        </p>
        <hr className="my-[1.2vw] border-none border-t border-black opacity-100" />
        <div>
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex items-end pb-2 lg:col-span-6 lg:pb-4">
              <h2 className="text-[clamp(3rem,9.2vw,10rem)] font-bold leading-[0.86] uppercase tracking-tight">
                Ship
                <br />
                Systems
                <br />
                Not
                <br />
                Demos
              </h2>
            </div>

            <div className="relative flex items-end justify-center lg:col-span-6 lg:justify-end">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 36, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-[380px] w-full max-w-[420px] items-end justify-center sm:h-[480px] sm:max-w-[500px] lg:h-full lg:min-h-[480px] lg:max-w-[580px]"
              >
                {/* Ambient warm aura behind portrait */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [0.96, 1.06, 0.96], opacity: [0.32, 0.52, 0.32] }
                  }
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute top-[12%] h-[72%] w-[78%] rounded-full bg-[#FFFF50]/65 blur-3xl"
                />

                {/* Subtle rotating technical halo ring */}
                <motion.div
                  aria-hidden="true"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute top-[10%] h-[74%] w-[74%] rounded-full border border-dashed border-black/20"
                />

                {/* Floating, hover-reactive portrait with smooth bottom fade */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.025 }}
                  style={{
                    maskImage:
                      "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.48) 14%, black 38%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.48) 14%, black 38%)",
                  }}
                  className="relative h-full w-full cursor-default transition-transform duration-300"
                >
                  <Image
                    src={ethosPortrait}
                    alt="Jay Vardhan Singh"
                    fill
                    sizes="(max-width: 640px) 420px, (max-width: 1024px) 500px, 580px"
                    className="object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.22)]"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
          <hr className="mt-0 mb-[1.2vw] border-none border-t border-black opacity-100" />
        </div>
        <p className="mt-auto max-w-[52ch] text-[clamp(1rem,2.1vw,1.65rem)] font-normal leading-relaxed">
          I build production-grade AI pipelines, sub-200ms collaborative apps,
          and F1-gated MLOps workflows — verified by automated CI, not slide
          decks.
        </p>
      </FlowSection>

      <FlowSection
        aria-label="02 — AI and SQL security"
        style={{ backgroundColor: "#000", color: "#fff" }}
      >
        <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[#FFFF50]">
          02 — AI &amp; SQL Security
        </p>
        <hr className="my-[1vw] border-none border-t border-white/40" />
        <div>
          <h2 className="text-[clamp(2.8rem,9vw,10rem)] font-bold leading-[0.86] uppercase tracking-tight">
            Zero
            <br />
            Cross-Tier
            <br />
            Leaks
          </h2>
        </div>
        <hr className="my-[1vw] border-none border-t border-white/40" />
        <p className="max-w-[54ch] text-[clamp(0.95rem,1.9vw,1.5rem)] font-normal leading-relaxed text-white/90">
          DocuQuery AI enforces role permissions inside pgvector SQL queries
          before retrieved context ever reaches the LLM.
        </p>
        <hr className="my-[1vw] border-none border-t border-white/40" />
        <div className="flex flex-wrap gap-[2.5vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FFFF50]">
              <ShieldCheck className="h-4 w-4" />
              SQL RBAC
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/75">
              4 permission tiers filtered directly at the pgvector retrieval
              layer with 0 cross-tier leaks.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FFFF50]">
              <Terminal className="h-4 w-4" />
              Injection Guard
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/75">
              Layered input sanitization blocking 95%+ of prompt-injection
              attempts before generation.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FFFF50]">
              <Activity className="h-4 w-4" />
              Grounded Answers
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/75">
              Mandatory source citations across 500+ chunks cut hallucinations
              by 40% under 2.5s latency.
            </p>
          </div>
        </div>
        <hr className="my-[1vw] border-none border-t border-white/40" />
        <div className="flex flex-wrap gap-[2.5vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
              <Layers className="h-4 w-4 text-[#FFFF50]" />
              4-Service Docker
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/75">
              React client, FastAPI gateway, PostgreSQL + pgvector, and OpenAI
              generation containerized cleanly.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
              <GitBranch className="h-4 w-4 text-[#FFFF50]" />
              Compliance Audit
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/75">
              Every query and retrieved chunk ID persisted to a searchable audit
              trail.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
              <Zap className="h-4 w-4 text-[#FFFF50]" />
              60+ CI Tests
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/75">
              Automated GitHub Actions suite running at 80%+ coverage on every
              push.
            </p>
          </div>
        </div>
        <hr className="my-[1vw] border-none border-t border-white/40" />
        <p className="mt-auto ml-auto max-w-[48ch] text-right text-[clamp(0.95rem,1.8vw,1.45rem)] font-normal leading-relaxed text-white/90">
          Security belongs in the query layer — never as an afterthought.
        </p>
      </FlowSection>

      <FlowSection
        aria-label="03 — Real-time and MLOps"
        style={{ backgroundColor: "#F5F5E9", color: "#000" }}
      >
        <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em]">
          03 — Real-Time &amp; MLOps
        </p>
        <hr className="my-[1vw] border-none border-t border-black/50" />
        <div>
          <h2 className="text-[clamp(2.8rem,8.8vw,9.5rem)] font-bold leading-[0.86] uppercase tracking-tight">
            Live Sync.
            <br />
            Gated
            <br />
            Release.
          </h2>
        </div>
        <hr className="my-[1vw] border-none border-t border-black/50" />
        <p className="max-w-[54ch] text-[clamp(0.95rem,1.9vw,1.5rem)] font-normal leading-relaxed">
          From sub-200ms Socket.io Kanban coordination in FlowBoard to 8-stage
          Airflow pipelines with automated F1 gates in SentinelML.
        </p>
        <hr className="my-[1vw] border-none border-t border-black/50" />
        <div className="flex flex-wrap gap-[2.5vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 text-sm font-bold uppercase tracking-wider">
              01 — &lt;200ms Sync
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed opacity-75">
              Room-based Socket.io broadcasting paired with Redis state across
              concurrent workspace clients.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 text-sm font-bold uppercase tracking-wider">
              02 — Gap Ordering
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed opacity-75">
              Normalized 10-table PostgreSQL + Prisma schema avoids full-column
              re-indexing on card drags.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 text-sm font-bold uppercase tracking-wider">
              03 — Safe Rollback
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed opacity-75">
              Optimistic UI snapshots revert cleanly whenever an API mutation or
              RBAC check rejects.
            </p>
          </div>
        </div>
        <hr className="my-[1vw] border-none border-t border-black/50" />
        <div className="flex flex-wrap gap-[2.5vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 text-sm font-bold uppercase tracking-wider">
              04 — 8 Airflow Stages
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed opacity-75">
              Deterministic PyTorch + HuggingFace runs orchestrated from
              ingestion through serving.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 text-sm font-bold uppercase tracking-wider">
              05 — 0.70 → 0.82 F1
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed opacity-75">
              MLflow Model Registry archives incumbents and promotes challengers
              only on verified F1 gain.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1.5 text-sm font-bold uppercase tracking-wider">
              06 — Drift Telemetry
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed opacity-75">
              FastAPI prediction logging paired with daily Evidently AI
              statistical drift monitoring.
            </p>
          </div>
        </div>
      </FlowSection>

      <FlowSection
        aria-label="04 — Production proof"
        style={{ backgroundColor: "#1A3DE8", color: "#fff" }}
      >
        <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em]">
          04 — Production Proof
        </p>
        <hr className="my-[1vw] border-none border-t border-white/45" />
        <div>
          <h2 className="text-[clamp(2.8rem,9.5vw,10.5rem)] font-bold leading-[0.86] uppercase tracking-tight">
            Built
            <br />
            To
            <br />
            Scale
          </h2>
        </div>
        <hr className="my-[1vw] border-none border-t border-white/45" />
        <p className="max-w-[54ch] text-[clamp(0.95rem,1.9vw,1.5rem)] font-normal leading-relaxed">
          From B2B CRM API automation and AI dataset evals at EBibil
          Technologies to containerized multi-service repositories.
        </p>
        <hr className="my-[1vw] border-none border-t border-white/45" />
        <div className="flex flex-wrap gap-[2.5vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-1 text-2xl font-bold tracking-tight text-[#FFFF50]">
              110+ Tests
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/80">
              Automated CI test suites spanning DocuQuery AI (60+) and
              SentinelML (51).
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1 text-2xl font-bold tracking-tight text-[#FFFF50]">
              71s Boot
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/80">
              Full 6-container SentinelML Docker Compose topology reaching
              healthchecks in CI.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-1 text-2xl font-bold tracking-tight text-[#FFFF50]">
              Minutes CRM
            </p>
            <p className="text-[clamp(0.82rem,1.15vw,1rem)] leading-relaxed text-white/80">
              REST API lead-funnel automation replacing manual entry at EBibil
              Technologies.
            </p>
          </div>
        </div>
        <hr className="my-[1vw] border-none border-t border-white/45" />
        <p className="mt-auto max-w-[52ch] text-[clamp(0.95rem,1.8vw,1.45rem)] font-normal leading-relaxed text-white/90">
          Next up: live verified metrics, engineering track, and interactive
          stack wheel.
        </p>
      </FlowSection>
    </>
  );
}
