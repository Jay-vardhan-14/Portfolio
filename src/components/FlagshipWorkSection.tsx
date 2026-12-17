"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { FLAGSHIP_PROJECTS, FlagshipProject } from "@/data/resume";
import { ProjectMotionVisual } from "./ProjectMotionVisuals";
import { ProjectDeepDiveDrawer } from "./sandboxes/ProjectDeepDiveDrawer";

gsap.registerPlugin(ScrollTrigger);

const PROJECT_ACCENTS: Record<
  FlagshipProject["id"],
  { accent: string; captionLine: string; gradient: string }
> = {
  docuquery: {
    accent: "#FFFF50",
    captionLine: "500+ chunks · 0 leaks · <2.5s",
    gradient:
      "radial-gradient(circle at 55% 50%, rgba(255,255,80,0.45), transparent 60%)",
  },
  flowboard: {
    accent: "#B8E4FF",
    captionLine: "<200ms sync · 4-tier RBAC · 10 tables",
    gradient:
      "radial-gradient(circle at 55% 50%, rgba(184,228,255,0.6), transparent 60%)",
  },
  sentinelml: {
    accent: "#FFB8F9",
    captionLine: "8 Airflow stages · 0.70→0.82 F1 · 71s boot",
    gradient:
      "radial-gradient(circle at 55% 50%, rgba(255,184,249,0.55), transparent 60%)",
  },
};

const emptySubscribe = () => () => {};

export function FlagshipWorkSection({ labMode }: { labMode: boolean }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorActive, setCursorActive] = useState(false);
  const [cursorColor, setCursorColor] = useState("#FFFF50");
  const [drawerProject, setDrawerProject] = useState<FlagshipProject | null>(
    null
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cursorEl = cursorRef.current;
    let quickX: ((v: number) => void) | null = null;
    let quickY: ((v: number) => void) | null = null;

    if (cursorEl && !prefersReducedMotion && window.innerWidth >= 768) {
      quickX = gsap.quickTo(cursorEl, "x", { duration: 0.35, ease: "power3.out" });
      quickY = gsap.quickTo(cursorEl, "y", { duration: 0.35, ease: "power3.out" });
    }

    const onMouseMove = (e: MouseEvent) => {
      if (quickX && quickY) {
        quickX(e.clientX);
        quickY(e.clientY);
      }
    };
    window.addEventListener("mousemove", onMouseMove);

    if (prefersReducedMotion) {
      return () => window.removeEventListener("mousemove", onMouseMove);
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".fiddle-featured").forEach((band) => {
        gsap.fromTo(
          band,
          { clipPath: "polygon(0 46%, 100% 46%, 100% 54%, 0 54%)" },
          {
            clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
            duration: 0.95,
            ease: "power4.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: band,
              start: "top 85%",
              once: true,
            },
          }
        );

        const cover = band.querySelector<HTMLElement>(".fiddle-cover");
        if (cover) {
          gsap.fromTo(
            cover,
            { yPercent: -10 },
            {
              yPercent: 10,
              ease: "none",
              scrollTrigger: {
                trigger: band,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, [mounted]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen bg-[#F5F5E9] px-5 pt-20 pb-16 text-black sm:px-8 sm:pt-28 sm:pb-24"
    >
      {/* Floating Cursor Label (portaled so ancestor transforms don't offset fixed coordinates) */}
      {mounted &&
        createPortal(
          <div
            ref={cursorRef}
            aria-hidden="true"
            style={{ backgroundColor: "#000000", color: cursorColor }}
            className={`font-mono-tech pointer-events-none fixed top-0 left-0 z-40 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider shadow-lg transition-all duration-200 md:flex ${
              cursorActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
          >
            <span>Open Sandbox</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>,
          document.body
        )}

      {/* Top-Left Section Header fixed at start of section (matching Stats & Track) */}
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end">
          <h2
            data-scroll-reveal="h"
            className="text-[clamp(3.6rem,11.5vw,10rem)] font-black leading-[0.88] tracking-[-0.045em] text-black"
          >
            Projects
          </h2>
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-black/60">
            Featured systems {"//"} 01–03
          </p>
        </div>

        {/* Fiddle-inspired Full-Width Animated Project Chapters */}
        <div className="space-y-4">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const meta = PROJECT_ACCENTS[project.id];
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="fiddle-featured group relative flex min-h-[70vh] items-center overflow-hidden border-t border-black/15 py-16 sm:min-h-[78vh] sm:py-20"
              >
                {/* Parallax soft color wash that dims smoothly on stage hover */}
                <div
                  aria-hidden="true"
                  style={{ backgroundImage: meta.gradient }}
                  className="fiddle-cover pointer-events-none absolute -inset-y-20 inset-x-0 opacity-100 transition-opacity duration-700 ease-[cubic-bezier(.22,.31,0,1)] group-has-[.fiddle-stage:hover]:opacity-25"
                />

                <div className="relative z-10 grid w-full items-end gap-8 lg:grid-cols-12">
                  {/* Left Index Counter */}
                  <div className="lg:col-span-2">
                    <span
                      className="font-mono-tech inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-black"
                      style={{ backgroundColor: meta.accent }}
                    >
                      {project.index} {"//"} 0{FLAGSHIP_PROJECTS.length}
                    </span>
                  </div>

                  {/* Centerpiece 16:10 Animated Visual Stage */}
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() => setDrawerProject(project)}
                      onMouseEnter={() => {
                        setCursorColor(meta.accent);
                        setCursorActive(true);
                      }}
                      onMouseLeave={() => setCursorActive(false)}
                      className="fiddle-stage relative block w-full cursor-pointer text-left focus:outline-none"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0A0A0C] transition-transform duration-700 ease-[cubic-bezier(.22,.31,0,1)] hover:scale-[1.015]">
                        <ProjectMotionVisual
                          id={project.id}
                          accent={meta.accent}
                        />

                        <span
                          className="font-mono-tech absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-black md:opacity-0 md:transition-opacity md:duration-300 md:group-hover:opacity-100"
                          style={{ backgroundColor: meta.accent }}
                        >
                          <span>Sandbox</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>

                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h3 className="text-2xl font-bold tracking-tight text-black transition-opacity duration-300 group-hover:opacity-75 sm:text-3xl">
                          {project.name}
                        </h3>
                        <span className="font-mono-tech text-xs text-black/60">
                          {project.subtitle}
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Right Concise Editorial Caption */}
                  <div className="lg:col-span-4 lg:pl-4">
                    <p className="relative pl-5 text-sm leading-relaxed text-black/80 sm:text-base">
                      <span
                        aria-hidden="true"
                        className="font-mono-tech absolute top-0 left-0 text-sm font-bold text-black"
                      >
                        ↳
                      </span>
                      {project.tagline}
                    </p>

                    <div className="font-mono-tech mt-3 pl-5 text-xs font-medium text-black/60">
                      {meta.captionLine}
                    </div>

                    {labMode && (
                      <div className="font-mono-tech mt-2.5 pl-5 text-[11px] text-black/55">
                        {project.tech.join(" · ")}
                      </div>
                    )}

                    <div className="mt-5 pl-5">
                      <button
                        type="button"
                        onClick={() => setDrawerProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#FFFF50] hover:text-black"
                      >
                        <span>Open Sandbox</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <span className="font-mono-tech pointer-events-none absolute right-0 bottom-5 text-[10px] uppercase tracking-widest text-black/30">
                  0{idx + 1} / {project.id}
                </span>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectDeepDiveDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
