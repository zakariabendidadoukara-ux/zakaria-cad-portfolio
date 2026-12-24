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
    <div className="relative overflow-hidden border-y border-zinc-900/10 bg-[#121318] py-3.5 text-white select-none">
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-8"
          >
            <span className="font-mono text-xs font-bold tracking-[0.22em] text-zinc-100 sm:text-[13px]">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#ff5a1f] shadow-[0_0_10px_rgba(255,90,31,0.65)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
