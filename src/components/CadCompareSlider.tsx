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
    <div className="mt-14 overflow-hidden rounded-2xl border border-zinc-900/12 bg-white shadow-[0_24px_60px_-24px_rgba(18,19,24,0.12)]">
      {/* Header bar */}
      <div className="flex flex-col justify-between gap-3 border-b border-zinc-900/10 bg-[#faf9f5] px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ff5a1f] uppercase">
            {t.workstation.compare.eyebrow}
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-[#121318] sm:text-xl">
            {t.workstation.compare.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-zinc-900/10 bg-[#ece9e0] p-1">
          <button
            type="button"
            onClick={() => setPresetId("cabinet")}
            className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
              presetId === "cabinet"
                ? "bg-[#121318] text-white shadow-sm"
                : "text-zinc-600 hover:text-[#121318]"
            }`}
          >
            {t.workstation.compare.cabinetLabel}
          </button>
          <button
            type="button"
            onClick={() => setPresetId("robot")}
            className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
              presetId === "robot"
                ? "bg-[#121318] text-white shadow-sm"
                : "text-zinc-600 hover:text-[#121318]"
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
        className="relative aspect-[16/9] max-h-[460px] w-full cursor-ew-resize overflow-hidden bg-[#eaeef2] select-none touch-none"
      >
        {/* Background Layer: Exploded */}
        <img
          src={active.after}
          alt={`${active.filename} exploded`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain bg-[#e6eaf0]"
        />

        {/* Foreground Clipped Layer: Assembled */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#e6eaf0]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={active.before}
            alt={`${active.filename} assembled`}
            draggable={false}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Vertical Signal-Orange Divider & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#ff5a1f] shadow-[0_0_16px_rgba(255,90,31,0.55)]"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#ff5a1f] text-white shadow-[0_8px_24px_rgba(255,90,31,0.55)]">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Corner Badges */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-md bg-[#121318]/90 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-white backdrop-blur-xs">
          {t.workstation.compare.assembled}
        </span>
        <span className="pointer-events-none absolute top-3.5 right-3.5 z-10 rounded-md bg-[#ff5a1f]/95 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-white shadow-sm">
          {t.workstation.compare.exploded}
        </span>
        <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full border border-zinc-900/12 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-zinc-700 backdrop-blur-xs">
          {active.filename} · {Math.round(position)}%
        </span>

        {/* Accessible range input */}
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
