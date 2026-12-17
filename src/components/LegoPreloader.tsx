"use client";

import type { RefObject } from "react";
import { PROFILE } from "@/data/resume";

interface BrickSpec {
  id: string;
  label: string;
  colClass: string;
  studs: number;
  bg: string;
  text: string;
}

/**
 * Interlocking 6-column Lego stack rendered bottom-to-top in visual order
 * (ordered bottom-up in DOM order by row so GSAP staggers drop foundation first).
 */
const LEGO_ROWS: BrickSpec[][] = [
  // Row 4 (Top keystone)
  [
    {
      id: "keystone",
      label: "JAY VARDHAN",
      colClass: "col-start-2 col-span-4",
      studs: 4,
      bg: "#FFFF50",
      text: "#000000",
    },
  ],
  // Row 3
  [
    {
      id: "realtime",
      label: "REAL-TIME",
      colClass: "col-span-3",
      studs: 3,
      bg: "#B8E4FF",
      text: "#000000",
    },
    {
      id: "rag",
      label: "RAG",
      colClass: "col-span-3",
      studs: 3,
      bg: "#FFB8F9",
      text: "#000000",
    },
  ],
  // Row 2
  [
    {
      id: "ai",
      label: "AI",
      colClass: "col-span-2",
      studs: 2,
      bg: "#FFB8F9",
      text: "#000000",
    },
    {
      id: "mlops",
      label: "MLOPS",
      colClass: "col-span-4",
      studs: 4,
      bg: "#FD5200",
      text: "#FFFFFF",
    },
  ],
  // Row 1 (Foundation)
  [
    {
      id: "systems",
      label: "SYSTEMS",
      colClass: "col-span-4",
      studs: 4,
      bg: "#1A3DE8",
      text: "#FFFFFF",
    },
    {
      id: "ci",
      label: "CI",
      colClass: "col-span-2",
      studs: 2,
      bg: "#00BB88",
      text: "#000000",
    },
  ],
];

const PROGRESS_SEGMENTS = [
  "#1A3DE8",
  "#00BB88",
  "#FD5200",
  "#B8E4FF",
  "#FFB8F9",
  "#FFFF50",
];

function LegoBrick({ brick, order }: { brick: BrickSpec; order: number }) {
  return (
    <div
      data-lego-brick={order}
      style={{ opacity: 0 }}
      className={`${brick.colClass} relative flex flex-col items-stretch`}
    >
      {/* Cylindrical Lego studs along top edge */}
      <div className="flex justify-around px-2">
        {Array.from({ length: brick.studs }).map((_, i) => (
          <span
            key={i}
            style={{ backgroundColor: brick.bg }}
            className="h-2.5 w-5 rounded-t-[3px] border-2 border-b-0 border-black shadow-[inset_0_2px_0_rgba(255,255,255,0.45)] sm:h-3 sm:w-6"
          />
        ))}
      </div>

      {/* Main extruded brick body */}
      <div
        style={{
          backgroundColor: brick.bg,
          color: brick.text,
          boxShadow:
            "inset 0 3px 0 rgba(255,255,255,0.42), inset 0 -4px 0 rgba(0,0,0,0.22), 0 6px 0 rgba(0,0,0,0.35)",
        }}
        className="font-mono-tech flex h-11 items-center justify-center rounded-[5px] border-2 border-black text-[10px] font-bold tracking-[0.16em] uppercase select-none sm:h-12 sm:text-xs"
      >
        {brick.label}
      </div>
    </div>
  );
}

/**
 * Precomputed bottom-to-top drop order so foundation bricks land before upper rows.
 */
const LEGO_ROW_ORDERS: number[][] = (() => {
  let cursor = 0;
  return [...LEGO_ROWS]
    .reverse()
    .map((row) =>
      row.map(() => {
        const order = cursor;
        cursor += 1;
        return order;
      })
    )
    .reverse();
})();

/**
 * Full-screen Lego brick assembly preloader matching the portfolio palette.
 * Animated and dismissed by SonDavenMotionEngine's GSAP timeline.
 */
export function LegoPreloader({
  preloaderRef,
  percentRef,
}: {
  preloaderRef: RefObject<HTMLDivElement | null>;
  percentRef: RefObject<HTMLSpanElement | null>;
}) {
  const totalRows = LEGO_ROWS.length;

  return (
    <div
      ref={preloaderRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-black px-5 py-8 text-white sm:px-8 sm:py-10"
    >
      {/* Top status bar */}
      <div className="font-mono-tech flex items-center justify-between text-xs uppercase tracking-widest text-[#AFAFAF]">
        <span>{PROFILE.shortName}</span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFFF50]" />
          <span>Assembling Stack</span>
        </span>
      </div>

      {/* Center Lego brick tower */}
      <div className="mx-auto flex w-full max-w-[340px] flex-col items-center sm:max-w-[390px]">
        <div className="grid w-full grid-cols-6 gap-x-1 gap-y-0.5">
          {LEGO_ROWS.map((row, rIdx) =>
            row.map((brick, bIdx) => (
              <LegoBrick
                key={brick.id}
                brick={brick}
                order={LEGO_ROW_ORDERS[rIdx][bIdx]}
              />
            ))
          )}
        </div>

        {/* Studded Lego baseplate */}
        <div
          data-lego-baseplate=""
          className="mt-0.5 w-full rounded-[4px] border-2 border-white/25 bg-white/10 px-1.5 py-1.5"
        >
          <div className="grid grid-cols-6 gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="mx-auto h-1.5 w-5 rounded-full bg-white/25 sm:w-6"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom progress & counter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2.5">
          <span className="block text-sm font-medium text-white/75 sm:text-base">
            AI · MLOps · Real-Time · {totalRows}-Layer Build
          </span>
          <div className="flex items-center gap-1.5">
            {PROGRESS_SEGMENTS.map((color, idx) => (
              <span
                key={color + idx}
                data-lego-segment={idx}
                style={{ backgroundColor: color, opacity: 0.16 }}
                className="h-2.5 w-7 rounded-[3px] border border-white/20 sm:w-9"
              />
            ))}
          </div>
        </div>

        <span
          ref={percentRef}
          className="font-mono-tech text-[clamp(2.8rem,9vw,6.2rem)] font-bold leading-none tracking-tight text-[#FFFF50]"
        >
          0%
        </span>
      </div>
    </div>
  );
}
