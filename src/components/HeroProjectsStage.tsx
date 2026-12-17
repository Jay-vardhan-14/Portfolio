"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Coordinates the Hero -> Projects scroll handoff using the sticky scale/tilt
 * hero animation so FlagshipWorkSection rises immediately after the Hero.
 */
export function HeroProjectsStage({
  hero,
  projects,
}: {
  hero: React.ReactNode;
  projects: React.ReactNode;
}) {
  const projectsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: projectsRef,
    offset: ["start end", "start start"],
  });

  const heroScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.8]
  );
  const heroRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -5]
  );

  const projectsScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.92, 1]
  );
  const projectsRotate = useTransform(
    scrollYProgress,
    [0, 0.2, 1],
    prefersReducedMotion ? [0, 0, 0] : [0, 3, 0]
  );

  return (
    <div className="relative bg-black">
      <motion.div
        style={{ scale: heroScale, rotate: heroRotate }}
        className="sticky top-0 z-0 min-h-screen will-change-transform"
      >
        {hero}
      </motion.div>

      <div
        ref={projectsRef}
        data-flow-section
        aria-label="Projects"
        className="relative z-10 min-h-screen w-full overflow-x-clip"
      >
        <motion.div
          data-flow-inner
          style={{
            scale: projectsScale,
            rotate: projectsRotate,
            transformOrigin: "top center",
          }}
          className="flow-art-container relative min-h-screen w-full will-change-transform"
        >
          {projects}
        </motion.div>
      </div>
    </div>
  );
}
