"use client";

import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const COMPARE_PRESETS = [
  {
    id: "cabinet",
    filename: "ECC-000-ASM.SLDASM",
    before: "/media/ip65-hero.webp",
    after: "/media/ip65-exploded.webp",
  },
  {
    id: "robot",
    filename: "RobotArm_6DOF_v2.SLDASM",
    before: "/media/robot-hero.webp",
    after: "/media/robot-exploded.webp",
  },
] as const;

const TOP_RULER_TICKS = Array.from({ length: 49 }, (_, i) => i);

export function CadCompareSlider() {
  const { t } = useLanguage();
  const [presetId, setPresetId] = useState<"cabinet" | "robot">("cabinet");
  const [position, setPosition] = useState(48);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const active =
    COMPARE_PRESETS.find((p) => p.id === presetId) ?? COMPARE_PRESETS[0];

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div className="border-x border-[var(--border)] bg-[var(--surface)]">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] px-4 py-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase">
            {t.workstation.compare.eyebrow}
          </p>
          <h3 className="mt-1 text-lg font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-xl">
            {t.workstation.compare.title}
          </h3>
        </div>

        <div className="flex border border-[var(--border)] bg-[var(--bg)]">
          <button
            type="button"
            onClick={() => setPresetId("cabinet")}
            className={`cursor-pointer border-r border-[var(--border)] px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-colors ${
              presetId === "cabinet"
                ? "bg-[var(--ink)] text-[var(--bg)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t.workstation.compare.cabinetLabel}
          </button>
          <button
            type="button"
            onClick={() => setPresetId("robot")}
            className={`cursor-pointer px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-colors ${
              presetId === "robot"
                ? "bg-[var(--ink)] text-[var(--bg)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t.workstation.compare.robotLabel}
          </button>
        </div>
      </div>

      {/* Top Millimeter Calibration Ruler */}
      <div className="border-b border-[var(--border)] bg-[var(--bg)] px-0">
        <svg
          viewBox="0 0 480 12"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-3 w-full text-[var(--muted)]/60"
        >
          {TOP_RULER_TICKS.map((tick) => {
            const x = tick * 10;
            const major = tick % 8 === 0;
            const mid = tick % 4 === 0 && !major;
            return (
              <line
                key={tick}
                x1={x}
                y1={major ? 1 : mid ? 5 : 8}
                x2={x}
                y2={12}
                stroke="currentColor"
                strokeWidth={major ? 1 : 0.6}
              />
            );
          })}
        </svg>
      </div>

      {/* Split Curtain Frame */}
      <div
        ref={frameRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[16/9] max-h-[500px] w-full cursor-ew-resize overflow-hidden bg-[var(--elevated)] select-none touch-none"
      >
        <img
          src={active.after}
          alt={`${active.filename} exploded`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full bg-[var(--elevated)] object-contain"
        />

        <div
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--elevated)]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={active.before}
            alt={`${active.filename} assembled`}
            draggable={false}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Crisp Vermilion Hairline & Square Vernier Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] bg-[var(--stamp)]"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[var(--surface)] bg-[var(--stamp)] text-white">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Minimal Architectural Labels */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 z-10 border border-[var(--border)] bg-[var(--surface)]/92 px-2.5 py-1 font-mono text-[9.5px] font-medium tracking-[0.12em] text-[var(--ink)] uppercase backdrop-blur-sm">
          {t.workstation.compare.assembled}
        </span>
        <span className="pointer-events-none absolute top-3.5 right-3.5 z-10 border border-[var(--stamp)] bg-[var(--stamp)] px-2.5 py-1 font-mono text-[9.5px] font-medium tracking-[0.12em] text-white uppercase">
          {t.workstation.compare.exploded}
        </span>
        <span className="pointer-events-none absolute bottom-3.5 left-1/2 z-10 -translate-x-1/2 border border-[var(--border)] bg-[var(--surface)]/92 px-3 py-1 font-mono text-[9.5px] tracking-[0.1em] text-[var(--muted)] tabular-nums backdrop-blur-sm">
          {active.filename} · {Math.round(position)}%
        </span>

        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={t.workstation.compare.title}
          className="sr-only"
        />
      </div>
    </div>
  );
}
