"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

interface HalftoneDot {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  heat: number;
}

interface ShockRing {
  x: number;
  y: number;
  radius: number;
  speed: number;
  maxRadius: number;
  alpha: number;
}

export interface HalftoneWordmarkCanvasProps {
  wordmark?: string;
  baseColor?: string;
  warmColor?: string;
  accentColor?: string;
  className?: string;
}

/**
 * Interactive canvas rendering a bottom-cropped halftone wordmark whose dots
 * react to pointer proximity on damped springs and ripple on click shockwaves.
 */
export function HalftoneWordmarkCanvas({
  wordmark = "JAY VARDHAN",
  baseColor = "#ffffff",
  warmColor = "#ffff50",
  accentColor = "#ffb8f9",
  className = "",
}: HalftoneWordmarkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: HalftoneDot[] = [];
    const rings: ShockRing[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = true;

    const hexToRgb = (hex: string): [number, number, number] => {
      const clean = hex.replace("#", "");
      const full =
        clean.length === 3
          ? clean
              .split("")
              .map((c) => c + c)
              .join("")
          : clean;
      const num = parseInt(full, 16);
      if (Number.isNaN(num)) return [255, 255, 255];
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    };

    const baseRgb = hexToRgb(baseColor);
    const warmRgb = hexToRgb(warmColor);
    const accentRgb = hexToRgb(accentColor);

    const buildDots = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const off = document.createElement("canvas");
      const octx = off.getContext("2d");
      if (!octx) return;

      // Fit wordmark cleanly edge-to-edge and size canvas height to capHeight
      // so there is no empty gap above the letters.
      let fontSize = Math.max(48, Math.floor(width * 0.175));
      const fontFamily =
        getComputedStyle(document.body).fontFamily ||
        '"Space Grotesk", system-ui, sans-serif';
      octx.font = `800 ${fontSize}px ${fontFamily}`;

      const initialMetrics = octx.measureText(wordmark);
      if (initialMetrics.width > width * 0.96 && initialMetrics.width > 0) {
        fontSize = Math.floor(fontSize * ((width * 0.96) / initialMetrics.width));
        octx.font = `800 ${fontSize}px ${fontFamily}`;
      }

      const fittedMetrics = octx.measureText(wordmark);
      const capHeight = fittedMetrics.actualBoundingBoxAscent || fontSize * 0.72;
      const desiredHeight = Math.max(64, Math.ceil(capHeight * 0.9));

      if (Math.abs(height - desiredHeight) > 2) {
        height = desiredHeight;
        canvas.style.height = `${desiredHeight}px`;
      }

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      off.width = width;
      off.height = height;
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "alphabetic";
      octx.font = `800 ${fontSize}px ${fontFamily}`;

      // Start glyph tops right near y=4px and crop bottom ~10% at the edge
      const baselineY = capHeight + 4;
      octx.fillText(wordmark, width / 2, baselineY);

      const img = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 6 : width < 1024 ? 7 : 8;
      const maxDotR = step * 0.44;
      const nextDots: HalftoneDot[] = [];

      for (let y = Math.floor(step / 2); y < height; y += step) {
        const rowOffset = Math.floor(y / step) % 2 === 1 ? step * 0.5 : 0;
        for (let x = Math.floor(step / 2 + rowOffset); x < width; x += step) {
          const sx = Math.min(width - 1, Math.floor(x));
          const sy = Math.min(height - 1, Math.floor(y));
          const alpha = img[(sy * width + sx) * 4 + 3] / 255;
          if (alpha > 0.12) {
            const radius = Math.max(0.6, alpha * maxDotR);
            nextDots.push({
              hx: sx,
              hy: sy,
              x: sx,
              y: sy,
              vx: 0,
              vy: 0,
              baseRadius: radius,
              heat: 0,
            });
          }
        }
      }

      dots = nextDots;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgb(${baseRgb[0]}, ${baseRgb[1]}, ${baseRgb[2]})`;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        ctx.beginPath();
        ctx.arc(d.hx, d.hy, d.baseRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stepPhysics = () => {
      ctx.clearRect(0, 0, width, height);

      const interactRadius = Math.min(130, Math.max(76, width * 0.1));
      const spring = 0.085;
      const damping = 0.82;

      // Advance shock rings
      for (let r = rings.length - 1; r >= 0; r--) {
        const ring = rings[r];
        ring.radius += ring.speed;
        ring.alpha = Math.max(0, 1 - ring.radius / ring.maxRadius);

        if (ring.alpha > 0.01) {
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, Math.max(0, ring.radius), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${warmRgb[0]}, ${warmRgb[1]}, ${warmRgb[2]}, ${
            ring.alpha * 0.4
          })`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        if (ring.radius >= ring.maxRadius) {
          rings.splice(r, 1);
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        // Spring back to home coordinate
        d.vx += (d.hx - d.x) * spring;
        d.vy += (d.hy - d.y) * spring;

        // Pointer radial repulsion
        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < interactRadius * interactRadius && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / interactRadius;
            const force = falloff * falloff * 7.5;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
            d.heat = Math.min(1, d.heat + falloff * 0.35);
          }
        }

        // Shock ring wavefront impulse
        for (let r = 0; r < rings.length; r++) {
          const ring = rings[r];
          const dx = d.x - ring.x;
          const dy = d.y - ring.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const band = 26;
          const delta = Math.abs(dist - ring.radius);
          if (delta < band && dist > 0.001) {
            const wave = (1 - delta / band) * ring.alpha * 4.2;
            d.vx += (dx / dist) * wave;
            d.vy += (dy / dist) * wave;
            d.heat = Math.min(1, d.heat + (1 - delta / band) * ring.alpha * 0.6);
          }
        }

        d.vx *= damping;
        d.vy *= damping;
        d.x += d.vx;
        d.y += d.vy;

        const speed = Math.sqrt(d.vx * d.vx + d.vy * d.vy);
        d.heat = Math.max(0, Math.min(1, d.heat * 0.92 + speed * 0.045));

        const r = Math.max(0.5, d.baseRadius * (1 + d.heat * 0.32));

        // Interpolate base -> warm -> accent based on dot energy
        const t1 = Math.min(1, d.heat * 1.4);
        const t2 = Math.max(0, (d.heat - 0.55) * 2.2);
        const red = Math.round(
          baseRgb[0] +
            (warmRgb[0] - baseRgb[0]) * t1 +
            (accentRgb[0] - warmRgb[0]) * t2
        );
        const green = Math.round(
          baseRgb[1] +
            (warmRgb[1] - baseRgb[1]) * t1 +
            (accentRgb[1] - warmRgb[1]) * t2
        );
        const blue = Math.round(
          baseRgb[2] +
            (warmRgb[2] - baseRgb[2]) * t1 +
            (accentRgb[2] - warmRgb[2]) * t2
        );

        ctx.fillStyle = `rgb(${red}, ${green}, ${blue})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (visible && !reducedMotion) {
        raf = requestAnimationFrame(stepPhysics);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onClick = (e: MouseEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      rings.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 4,
        speed: 9,
        maxRadius: Math.max(240, width * 0.38),
        alpha: 1,
      });
    };

    buildDots();

    const ro = new ResizeObserver(() => {
      buildDots();
      if (reducedMotion) drawStatic();
    });
    ro.observe(canvas);

    if (reducedMotion) {
      drawStatic();
      return () => ro.disconnect();
    }

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        raf = requestAnimationFrame(stepPhysics);
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(stepPhysics);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [wordmark, baseColor, warmColor, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`${wordmark} interactive halftone wordmark`}
      className={`block w-full cursor-crosshair touch-pan-y select-none ${className}`}
    />
  );
}

export interface HalftoneWordmarkFooterProps {
  wordmark?: string;
  studioLabel?: string;
  statusLine?: string;
  baseColor?: string;
  warmColor?: string;
  accentColor?: string;
  children?: React.ReactNode;
  bottomMeta?: React.ReactNode;
  className?: string;
}

/**
 * Halftone wordmark footer with subtle print grain, studio header bar,
 * tracked link columns, back-to-top button, and bottom-cropped interactive canvas.
 */
export default function HalftoneWordmarkFooter({
  wordmark = "JAY VARDHAN",
  studioLabel = "SYSTEMS STUDIO // CHENNAI",
  statusLine = "INTERACTIVE HALFTONE — HOVER OR CLICK",
  baseColor = "#ffffff",
  warmColor = "#ffff50",
  accentColor = "#ffb8f9",
  children,
  bottomMeta,
  className = "",
}: HalftoneWordmarkFooterProps) {
  return (
    <footer
      data-footer-scene=""
      className={`relative flex flex-col overflow-hidden bg-black pt-10 text-white ${className}`}
    >
      {/* Subtle print-grain texture overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.65) 0.5px, transparent 0.5px)",
          backgroundSize: "4px 4px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        {/* Studio Bar + Back to Top */}
        <div
          data-footer-scale=""
          className="font-mono-tech flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6 text-[11px] uppercase tracking-widest text-[#AFAFAF]"
        >
          <span>{studioLabel}</span>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">{statusLine}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:border-[#FFFF50] hover:bg-[#FFFF50] hover:text-black"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Link Columns */}
        <div className="mt-10">{children}</div>

        {/* Bottom Copyright & Stack Meta */}
        {bottomMeta && (
          <div className="font-mono-tech mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[11px] text-[#AFAFAF]">
            {bottomMeta}
          </div>
        )}
      </div>

      {/* Bottom-Cropped Interactive Halftone Wordmark */}
      <div className="relative z-10 mt-4 w-full overflow-hidden">
        <HalftoneWordmarkCanvas
          wordmark={wordmark}
          baseColor={baseColor}
          warmColor={warmColor}
          accentColor={accentColor}
          className="h-[96px] sm:h-[130px] lg:h-[160px]"
        />
      </div>
    </footer>
  );
}
