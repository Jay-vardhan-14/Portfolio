"use client";

import { useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";
import { CheckCircle2, XCircle } from "lucide-react";

const STAGES = [
  "Ingest",
  "Validate",
  "Split",
  "Train",
  "Eval",
  "F1 Gate",
  "Serve",
  "Drift",
];

const DRIFT_DATA = [
  { day: "D1", drift: 0.04 },
  { day: "D2", drift: 0.06 },
  { day: "D3", drift: 0.05 },
  { day: "D4", drift: 0.09 },
  { day: "D5", drift: 0.14 },
  { day: "D6", drift: 0.08 },
  { day: "D7", drift: 0.05 },
];

export function SentinelMLSandbox() {
  const [challengerF1, setChallengerF1] = useState<number>(0.82);
  const incumbentF1 = 0.7;
  const promoted = challengerF1 > incumbentF1;

  return (
    <div className="rounded-2xl border border-white/15 bg-[#0E0E10] p-6">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#AFAFAF]">
          MLflow F1 Promotion Gate
        </span>
        <span className="font-mono-tech rounded-full bg-[#FFB8F9] px-2.5 py-0.5 text-[10px] font-medium text-black">
          8-Stage Airflow DAG
        </span>
      </div>

      <div className="mb-4 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
        {STAGES.map((stage, i) => {
          const isGate = i === 5;
          return (
            <div
              key={stage}
              className={`font-mono-tech rounded-md px-1.5 py-1 text-center text-[9px] font-medium uppercase ${
                isGate
                  ? promoted
                    ? "bg-[#FFFF50] text-black"
                    : "bg-[#FF8341] text-black"
                  : "bg-black text-[#AFAFAF]"
              }`}
            >
              {stage}
            </div>
          );
        })}
      </div>

      <div className="mb-3 rounded-xl bg-black p-4">
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="f1-slider"
            className="font-mono-tech text-[11px] text-[#AFAFAF]"
          >
            Challenger F1 (Incumbent: {incumbentF1.toFixed(2)})
          </label>
          <span className="font-mono-tech rounded-full bg-[#FFFF50] px-2.5 py-0.5 text-xs font-semibold text-black">
            {challengerF1.toFixed(2)} F1
          </span>
        </div>

        <input
          id="f1-slider"
          type="range"
          min={0.6}
          max={0.9}
          step={0.01}
          value={challengerF1}
          onChange={(e) => setChallengerF1(parseFloat(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#FFFF50]"
        />

        <div className="mt-2.5 flex items-center justify-between text-xs">
          {promoted ? (
            <span className="inline-flex items-center gap-1.5 text-[#FFFF50]">
              <CheckCircle2 className="h-4 w-4" />
              Promoted to Production (incumbent archived)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#FF8341]">
              <XCircle className="h-4 w-4" />
              Blocked — degraded model rejected
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl bg-black px-4 py-3">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#FFB8F9]">
            Evidently Drift Index
          </div>
          <div className="font-mono-tech text-xs text-white">
            Healthy · 6 svcs / 71s
          </div>
        </div>
        <div className="h-12 w-36">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={DRIFT_DATA}>
              <defs>
                <linearGradient id="faPinkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFB8F9" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#FFB8F9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#000000",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "8px",
                  fontSize: "10px",
                  color: "#FFFFFF",
                }}
              />
              <Area
                type="monotone"
                dataKey="drift"
                stroke="#FFB8F9"
                strokeWidth={2}
                fill="url(#faPinkGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
