"use client";

import React, { useMemo, useState } from "react";
import { useLanguage } from "./LanguageContext";
import { InteractiveGearLab } from "./InteractiveGearLab";

interface SheetPreset {
  id: string;
  label: string;
  thickness: number;
  kFactor: number;
  vDie: number;
  radius: number;
}

const SHEET_PRESETS: SheetPreset[] = [
  {
    id: "dc01",
    label: "DC01 Steel · 1.5 mm",
    thickness: 1.5,
    kFactor: 0.42,
    vDie: 12,
    radius: 1.5,
  },
  {
    id: "aisi304",
    label: "AISI 304 · 1.5 mm",
    thickness: 1.5,
    kFactor: 0.44,
    vDie: 12,
    radius: 1.5,
  },
  {
    id: "al5754",
    label: "Al 5754 · 2.0 mm",
    thickness: 2.0,
    kFactor: 0.4,
    vDie: 16,
    radius: 2.0,
  },
];

export function ShopFloorLab() {
  const { t } = useLanguage();
  const [presetId, setPresetId] = useState<string>("dc01");
  const [bendAngle, setBendAngle] = useState<number>(68);

  const preset =
    SHEET_PRESETS.find((p) => p.id === presetId) ?? SHEET_PRESETS[0];

  const calc = useMemo(() => {
    const ba =
      (Math.PI / 180) * bendAngle * (preset.radius + preset.kFactor * preset.thickness);
    const flangeA = 60;
    const flangeB = 40;
    const flatLength = flangeA + flangeB - 2 * (preset.radius + preset.thickness) + ba;
    return {
      bendAllowance: ba,
      flatLength,
      neutralRadius: preset.radius + preset.kFactor * preset.thickness,
    };
  }, [preset, bendAngle]);

  // SVG bend geometry parameters (visual scale)
  const hingeX = 160;
  const hingeY = 122;
  const armLen = 96;
  const thicknessPx = Math.round(preset.thickness * 7);
  const punchDrop = (bendAngle / 90) * 34;
  const vHalf = preset.vDie === 16 ? 48 : 38;
  const halfAngle = bendAngle / 2;

  return (
    <section
      id="lab"
      className="mx-auto max-w-[1440px] border-b border-[var(--border)] bg-transparent xl:px-7"
    >
      {/* Section Header */}
      <div className="border-x border-b border-[var(--border)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase">
          {t.lab.eyebrow}
        </p>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[var(--ink)] lg:col-span-7">
            <span className="font-serif text-[1.12em] italic text-[var(--accent)]">
              {t.lab.title.split(" ").slice(0, 2).join(" ")}
            </span>{" "}
            {t.lab.title.split(" ").slice(2).join(" ")}
          </h2>
          <p className="max-w-lg text-[14px] leading-[1.65] text-[var(--muted)] lg:col-span-5">
            {t.lab.subtitle}
          </p>
        </div>
      </div>

      {/* 2-Column Hairline-Divided Bench Instruments */}
      <div className="grid grid-cols-1 border-x border-[var(--border)] lg:grid-cols-12">
        {/* INSTRUMENT 01 — Interactive Sheet-Metal Air-Bending & K-Factor Fold */}
        <div className="flex flex-col justify-between border-b border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.lab.sheetMetal.eyebrow}
                </p>
                <h3 className="mt-1 text-xl font-medium tracking-[-0.015em] text-[var(--ink)]">
                  {t.lab.sheetMetal.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                  {t.lab.sheetMetal.sub}
                </p>
              </div>
              <span className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--accent)]">
                K = {preset.kFactor.toFixed(2)} · V{preset.vDie}
              </span>
            </div>

            {/* Material Stock Selector */}
            <div className="mt-5 flex flex-wrap border border-[var(--border)] bg-[var(--bg)]">
              {SHEET_PRESETS.map((item) => {
                const active = item.id === preset.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPresetId(item.id)}
                    className={`flex-1 cursor-pointer border-r border-[var(--border)] px-3 py-2 font-mono text-[10px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors last:border-r-0 ${
                      active
                        ? "bg-[var(--ink)] text-[var(--bg)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Live Architectural Air-Bending SVG */}
            <div className="drafting-rule-surface my-5 overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
              <svg viewBox="0 0 320 185" className="h-52 w-full sm:h-56">
                {/* Lower V-Die cross section */}
                <path
                  d={`M ${hingeX - 110} 185 L ${hingeX - 110} 136 L ${hingeX - vHalf} 136 L ${hingeX} ${136 + vHalf * 0.72} L ${hingeX + vHalf} 136 L ${hingeX + 110} 136 L ${hingeX + 110} 185 Z`}
                  fill="var(--elevated)"
                  stroke="var(--ink)"
                  strokeWidth="1.2"
                />
                {/* V-Die width callout */}
                <line
                  x1={hingeX - vHalf}
                  y1={174}
                  x2={hingeX + vHalf}
                  y2={174}
                  stroke="var(--muted)"
                  strokeWidth="0.9"
                />
                <text
                  x={hingeX}
                  y={170}
                  textAnchor="middle"
                  fill="var(--muted)"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  V{preset.vDie} ({preset.vDie} mm)
                </text>

                {/* Folding Sheet Metal Blank (Left & Right symmetrical flanges) */}
                <g transform={`translate(${hingeX}, ${hingeY - 8 + punchDrop * 0.52})`}>
                  {/* Left Flange */}
                  <g transform={`rotate(${halfAngle})`}>
                    <rect
                      x={-armLen}
                      y={0}
                      width={armLen}
                      height={thicknessPx}
                      fill="var(--accent-soft)"
                      stroke="var(--ink)"
                      strokeWidth="1.3"
                    />
                    {/* Neutral axis (K * t) */}
                    <line
                      x1={-armLen}
                      y1={thicknessPx * preset.kFactor}
                      x2={0}
                      y2={thicknessPx * preset.kFactor}
                      stroke="var(--accent)"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                    />
                  </g>

                  {/* Right Flange */}
                  <g transform={`rotate(${-halfAngle})`}>
                    <rect
                      x={0}
                      y={0}
                      width={armLen}
                      height={thicknessPx}
                      fill="var(--accent-soft)"
                      stroke="var(--ink)"
                      strokeWidth="1.3"
                    />
                    {/* Neutral axis (K * t) */}
                    <line
                      x1={0}
                      y1={thicknessPx * preset.kFactor}
                      x2={armLen}
                      y2={thicknessPx * preset.kFactor}
                      stroke="var(--accent)"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                    />
                  </g>

                  {/* Bend origin node */}
                  <circle cx="0" cy={thicknessPx / 2} r="2.6" fill="var(--stamp)" />
                </g>

                {/* Upper Descending Punch */}
                <path
                  d={`M ${hingeX - 18} 0 L ${hingeX + 18} 0 L ${hingeX + 12} ${68 + punchDrop * 0.52} L ${hingeX} ${112 + punchDrop * 0.52} L ${hingeX - 12} ${68 + punchDrop * 0.52} Z`}
                  fill="var(--surface)"
                  stroke="var(--ink)"
                  strokeWidth="1.2"
                />
                <text
                  x={16}
                  y={20}
                  fill="var(--muted)"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {t.lab.sheetMetal.punchLabel.toUpperCase()} · θ = {bendAngle}°
                </text>
                <text
                  x={304}
                  y={20}
                  textAnchor="end"
                  fill="var(--stamp)"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  t = {preset.thickness.toFixed(1)} mm
                </text>
              </svg>
            </div>
          </div>

          {/* Angle Slider & Calculated Telemetry */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label
                htmlFor="bend-angle-slider"
                className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase"
              >
                {t.lab.sheetMetal.angleLabel}
              </label>
              <input
                id="bend-angle-slider"
                type="range"
                min={0}
                max={90}
                value={bendAngle}
                onChange={(e) => setBendAngle(Number(e.target.value))}
                className="cad-slider flex-1"
              />
              <span className="w-12 text-right font-mono text-[12px] font-semibold tabular-nums text-[var(--stamp)]">
                {bendAngle}°
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--bg)] sm:grid-cols-4 sm:divide-y-0">
              <div className="px-3 py-2.5">
                <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                  {t.lab.sheetMetal.radiusLabel}
                </div>
                <div className="mt-1 font-mono text-[12px] font-semibold tabular-nums text-[var(--ink)]">
                  {preset.radius.toFixed(1)} mm
                </div>
              </div>
              <div className="px-3 py-2.5">
                <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                  {t.lab.sheetMetal.allowanceLabel}
                </div>
                <div className="mt-1 font-mono text-[12px] font-semibold tabular-nums text-[var(--accent)]">
                  {calc.bendAllowance.toFixed(2)} mm
                </div>
              </div>
              <div className="px-3 py-2.5">
                <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                  {t.lab.sheetMetal.vDieLabel}
                </div>
                <div className="mt-1 font-mono text-[12px] font-semibold tabular-nums text-[var(--ink)]">
                  V{preset.vDie} ({preset.vDie} mm)
                </div>
              </div>
              <div className="px-3 py-2.5">
                <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                  {t.lab.sheetMetal.flatLengthLabel}
                </div>
                <div className="mt-1 font-mono text-[12px] font-semibold tabular-nums text-[var(--stamp)]">
                  {calc.flatLength.toFixed(2)} mm
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] text-[var(--muted)]">
              {t.lab.sheetMetal.flangeNote}
            </p>
          </div>
        </div>

        {/* INSTRUMENT 02 — Restyled Spur Gear-Train Bench */}
        <div className="bg-[var(--surface)] p-5 sm:p-8 lg:col-span-5">
          <InteractiveGearLab />
        </div>
      </div>
    </section>
  );
}
