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
    <div className="mt-20 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 shadow-[var(--shadow-card)] backdrop-blur-sm">
      {/* Header bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] px-5 py-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase">
            {t.workstation.compare.eyebrow}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-2xl">
            {t.workstation.compare.title}
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--elevated)] p-1">
          <button
            type="button"
            onClick={() => setPresetId("cabinet")}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
              presetId === "cabinet"
                ? "bg-[#0B0D12] text-white"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t.workstation.compare.cabinetLabel}
          </button>
          <button
            type="button"
            onClick={() => setPresetId("robot")}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
              presetId === "robot"
                ? "bg-[#0B0D12] text-white"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t.workstation.compare.robotLabel}
          </button>
        </div>
      </div>

      {/* Interactive Split Curtain Frame */}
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
        className="relative aspect-[16/9] max-h-[480px] w-full cursor-ew-resize overflow-hidden bg-[var(--elevated)] select-none touch-none"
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

        {/* Vibrant Signal Orange Divider & Circular Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#FF4F17]"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FF4F17] text-white shadow-[0_10px_28px_rgba(255,79,23,0.55)]">
            <MoveHorizontal className="h-4.5 w-4.5" />
          </div>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ink)] uppercase backdrop-blur-md">
          {t.workstation.compare.assembled}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full bg-[#FF4F17] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase shadow-md">
          {t.workstation.compare.exploded}
        </span>
        <span className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] backdrop-blur-md">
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
