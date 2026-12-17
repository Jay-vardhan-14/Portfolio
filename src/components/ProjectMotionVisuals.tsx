"use client";

import { useEffect, useRef } from "react";
import { FlagshipProject } from "@/data/resume";

/**
 * Custom 60fps canvas motion visuals for each project — replaces static
 * card descriptions with living, engineering-themed animations.
 */
export function ProjectMotionVisual({
  id,
  accent,
}: {
  id: FlagshipProject["id"];
  accent: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // Seeded nodes for DocuQuery vector cloud
    const nodes = Array.from({ length: 42 }, (_, i) => {
      const angle = i * 2.39996;
      const r = 0.14 + (i / 42) * 0.34;
      return {
        bx: 0.5 + Math.cos(angle) * r,
        by: 0.5 + Math.sin(angle) * r * 0.72,
        phase: i * 0.41,
        tier: i % 4,
      };
    });

    // FlowBoard moving task blocks
    const blocks = Array.from({ length: 7 }, (_, i) => ({
      lane: i % 3,
      offset: i / 7,
      speed: 0.12 + (i % 3) * 0.035,
      w: 0.15 + (i % 2) * 0.06,
    }));

    const drawDocuQuery = (w: number, h: number, time: number) => {
      ctx.clearRect(0, 0, w, h);

      // Subtle concentric vector rings
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * (0.14 * r), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Sweeping RBAC retrieval scanline
      const scanX = ((time * 0.24) % 1.2 - 0.1) * w;
      const grad = ctx.createLinearGradient(scanX - 60, 0, scanX + 10, 0);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(1, "rgba(255, 255, 80, 0.25)");
      ctx.fillStyle = grad;
      ctx.fillRect(scanX - 60, 0, 70, h);

      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(scanX, 0);
      ctx.lineTo(scanX, h);
      ctx.stroke();

      // Connect grounded nodes
      const pts = nodes.map((n) => ({
        x: n.bx * w + Math.sin(time * 0.9 + n.phase) * 10,
        y: n.by * h + Math.cos(time * 0.7 + n.phase) * 8,
        tier: n.tier,
      }));

      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 0.8;
      for (let i = 0; i < pts.length; i++) {
        const next = pts[(i + 5) % pts.length];
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
      }

      pts.forEach((p) => {
        const hit = Math.abs(p.x - scanX) < 36;
        const blocked = p.tier === 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, hit ? 4.5 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = hit
          ? blocked
            ? "#FF4D8D"
            : accent
          : blocked
          ? "rgba(255,255,255,0.22)"
          : "rgba(255,255,255,0.72)";
        ctx.fill();
      });

      // Minimal monospace HUD corner
      ctx.fillStyle = "rgba(255,255,255,0.48)";
      ctx.font = "11px monospace";
      ctx.fillText("PGVECTOR // SQL RBAC SWEEP", 20, h - 18);
    };

    const drawFlowBoard = (w: number, h: number, time: number) => {
      ctx.clearRect(0, 0, w, h);

      const laneCols = [0.2, 0.5, 0.8];
      // Vertical Kanban lane rails
      laneCols.forEach((cx) => {
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx * w, h * 0.14);
        ctx.lineTo(cx * w, h * 0.86);
        ctx.stroke();
      });

      // Socket.io sync pulse arc between lanes
      const pulsePhase = (((time * 0.75) % 1) + 1) % 1;
      const arcX = w * (0.2 + pulsePhase * 0.6);
      const arcY = h * 0.5 - Math.sin(pulsePhase * Math.PI) * (h * 0.24);

      ctx.strokeStyle = "rgba(184, 228, 255, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.2, h * 0.5);
      ctx.quadraticCurveTo(w * 0.5, h * 0.06, w * 0.8, h * 0.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(arcX, arcY, 5, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();

      // Ripple ring at target node
      const rippleR = Math.max(0, pulsePhase * 34);
      ctx.beginPath();
      ctx.arc(w * 0.8, h * 0.5, rippleR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(184, 228, 255, ${1 - rippleR / 34})`;
      ctx.stroke();

      // Animated gliding task blocks
      blocks.forEach((b, idx) => {
        const y = h * (0.2 + ((b.offset + time * b.speed) % 0.68));
        const x = laneCols[b.lane] * w - (b.w * w) / 2;
        const bw = b.w * w;
        const bh = 26;
        const active = idx % 3 === Math.floor(time) % 3;

        ctx.fillStyle = active
          ? "rgba(184, 228, 255, 0.16)"
          : "rgba(255,255,255,0.05)";
        ctx.strokeStyle = active ? accent : "rgba(255,255,255,0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, 6);
        ctx.fill();
        ctx.stroke();
      });

      ctx.fillStyle = "rgba(255,255,255,0.48)";
      ctx.font = "11px monospace";
      ctx.fillText("SOCKET.IO // <200MS OPTIMISTIC SYNC", 20, h - 18);
    };

    const drawSentinelML = (w: number, h: number, time: number) => {
      ctx.clearRect(0, 0, w, h);

      // 8-stage Airflow nodes across top third
      const yTop = h * 0.28;
      const activeStage = Math.floor(time * 2.2) % 8;
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.12, yTop);
      ctx.lineTo(w * 0.88, yTop);
      ctx.stroke();

      for (let i = 0; i < 8; i++) {
        const nx = w * (0.12 + (i / 7) * 0.76);
        const lit = i <= activeStage;
        ctx.beginPath();
        ctx.arc(nx, yTop, lit ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = i === 5 && lit ? "#FFFF50" : lit ? accent : "rgba(255,255,255,0.22)";
        ctx.fill();
      }

      // F1 Promotion Threshold dashed line
      const gateY = h * 0.62;
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(255, 255, 80, 0.45)";
      ctx.beginPath();
      ctx.moveTo(w * 0.08, gateY);
      ctx.lineTo(w * 0.92, gateY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Live F1 & Drift Waveform
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = w * 0.08; x <= w * 0.92; x += 4) {
        const norm = (x - w * 0.08) / (w * 0.84);
        const wave =
          Math.sin(norm * 10 - time * 2.4) * 18 +
          Math.cos(norm * 22 + time * 1.3) * 7;
        const lift = norm > 0.55 ? -26 * Math.sin(((norm - 0.55) / 0.45) * Math.PI * 0.5) : 0;
        const py = gateY + 12 + wave + lift;
        if (x === w * 0.08) ctx.moveTo(x, py);
        else ctx.lineTo(x, py);
      }
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.48)";
      ctx.font = "11px monospace";
      ctx.fillText("AIRFLOW 8-STAGE // F1 GATE 0.70 -> 0.82", 20, h - 18);
    };

    const drawFrame = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (id === "docuquery") drawDocuQuery(rect.width, rect.height, time);
      else if (id === "flowboard") drawFlowBoard(rect.width, rect.height, time);
      else drawSentinelML(rect.width, rect.height, time);
    };

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      t += dt;
      drawFrame(t);
      if (visible && !reduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    if (reduced) {
      drawFrame(1.2);
    } else {
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        } else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      });
      io.observe(canvas);
      last = performance.now();
      raf = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
      };
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [id, accent]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}
