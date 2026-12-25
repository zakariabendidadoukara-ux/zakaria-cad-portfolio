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
    <div className="mt-24 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E0E10]">
      {/* Header bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
        <div>
          <p className="font-mono text-[10px] font-medium tracking-[0.24em] text-[#D4824E] uppercase">
            {t.workstation.compare.eyebrow}
          </p>
          <h3 className="mt-1 font-display text-xl font-medium tracking-[-0.02em] text-[#F5F5F5] sm:text-2xl">
            {t.workstation.compare.title}
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#080808] p-1">
          <button
            type="button"
            onClick={() => setPresetId("cabinet")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.12em] uppercase transition-all ${
              presetId === "cabinet"
                ? "bg-[#F5F5F5] text-[#080808]"
                : "text-[#8E9099] hover:text-[#F5F5F5]"
            }`}
          >
            {t.workstation.compare.cabinetLabel}
          </button>
          <button
            type="button"
            onClick={() => setPresetId("robot")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.12em] uppercase transition-all ${
              presetId === "robot"
                ? "bg-[#F5F5F5] text-[#080808]"
                : "text-[#8E9099] hover:text-[#F5F5F5]"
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
        className="relative aspect-[16/9] max-h-[480px] w-full cursor-ew-resize overflow-hidden bg-[#141418] select-none touch-none"
      >
        {/* Background Layer: Exploded */}
        <img
          src={active.after}
          alt={`${active.filename} exploded`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full bg-[#141418] object-contain brightness-95"
        />

        {/* Foreground Clipped Layer: Assembled */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#141418]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={active.before}
            alt={`${active.filename} assembled`}
            draggable={false}
            className="h-full w-full object-contain brightness-95"
          />
        </div>

        {/* Vertical Copper Divider & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-px bg-[#D4824E] shadow-[0_0_20px_rgba(212,130,78,0.65)]"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F5F5]/40 bg-[#D4824E] text-[#080808] shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Corner Badges */}
        <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full border border-white/[0.12] bg-[#080808]/80 px-3 py-1 font-mono text-[9px] font-medium tracking-[0.18em] text-[#F5F5F5] uppercase backdrop-blur-md">
          {t.workstation.compare.assembled}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full border border-[#D4824E]/40 bg-[#080808]/80 px-3 py-1 font-mono text-[9px] font-medium tracking-[0.18em] text-[#D4824E] uppercase backdrop-blur-md">
          {t.workstation.compare.exploded}
        </span>
        <span className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/[0.12] bg-[#080808]/80 px-3.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#A1A3AB] backdrop-blur-md">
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
