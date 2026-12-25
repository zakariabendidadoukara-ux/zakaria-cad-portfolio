"use client";

import React from "react";

const MARQUEE_ITEMS = [
  "SOLIDWORKS 2026",
  "6-DOF KINEMATICS",
  "SHEET METAL DFM",
  "1:1 LASER DXF",
  "ISO 128 FIRST-ANGLE",
  "0.00 MM³ CLASH VERIFIED",
  "NATIVE STL STUDIO",
  "VBA AUTOMATION",
];

export function KineticMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-white/[0.08] bg-[#080808] py-4 select-none">
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-10"
          >
            <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#8E9099] uppercase">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-[#D4824E]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
