"use client";

import React from "react";
import { useLanguage } from "./LanguageContext";

export type CameraPreset = "front" | "top" | "side" | "iso";

interface WireframeStripProps {
  activePreset: CameraPreset;
  onSelectPreset: (preset: CameraPreset) => void;
}

export function WireframeStrip({
  activePreset,
  onSelectPreset,
}: WireframeStripProps) {
  const { t } = useLanguage();

  const items: { id: CameraPreset; label: string; code: string; svg: React.ReactNode }[] = [
    {
      id: "front",
      label: t.workstation.blueprints.front,
      code: "Z+",
      svg: (
        <svg viewBox="0 0 120 62" className="h-full w-full" fill="none">
          <line x1="10" y1="31" x2="110" y2="31" stroke="rgba(18,19,24,0.16)" strokeWidth="0.7" strokeDasharray="3 3" />
          <line x1="60" y1="6" x2="60" y2="56" stroke="rgba(18,19,24,0.16)" strokeWidth="0.7" strokeDasharray="3 3" />
          <circle cx="42" cy="31" r="16" stroke="rgba(18,19,24,0.72)" strokeWidth="1" />
          <circle cx="42" cy="31" r="10" stroke="#ff5a1f" strokeWidth="1" strokeDasharray="4 2" className="blueprint-dash" />
          <circle cx="42" cy="31" r="4" stroke="rgba(18,19,24,0.85)" strokeWidth="1" />
          <rect x="64" y="19" width="32" height="24" rx="2" stroke="rgba(18,19,24,0.72)" strokeWidth="1" />
          <line x1="70" y1="19" x2="70" y2="43" stroke="rgba(18,19,24,0.32)" strokeWidth="0.8" />
          <line x1="76" y1="19" x2="76" y2="43" stroke="rgba(18,19,24,0.32)" strokeWidth="0.8" />
          <line x1="82" y1="19" x2="82" y2="43" stroke="rgba(18,19,24,0.32)" strokeWidth="0.8" />
          <line x1="88" y1="19" x2="88" y2="43" stroke="rgba(18,19,24,0.32)" strokeWidth="0.8" />
          <line x1="58" y1="31" x2="64" y2="31" stroke="#2563eb" strokeWidth="1.2" />
        </svg>
      ),
    },
    {
      id: "top",
      label: t.workstation.blueprints.top,
      code: "Y+",
      svg: (
        <svg viewBox="0 0 120 62" className="h-full w-full" fill="none">
          <rect x="18" y="14" width="84" height="34" rx="2" stroke="rgba(18,19,24,0.28)" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="12" y1="31" x2="108" y2="31" stroke="#2563eb" strokeWidth="0.85" strokeDasharray="4 2" className="blueprint-dash" />
          <rect x="26" y="21" width="24" height="20" stroke="rgba(18,19,24,0.72)" strokeWidth="1" />
          <circle cx="38" cy="31" r="6" stroke="rgba(18,19,24,0.75)" strokeWidth="0.9" />
          <rect x="54" y="25" width="16" height="12" stroke="#ff5a1f" strokeWidth="1" />
          <rect x="74" y="20" width="22" height="22" rx="2" stroke="rgba(18,19,24,0.72)" strokeWidth="1" />
          <circle cx="24" cy="19" r="1.5" fill="rgba(18,19,24,0.55)" />
          <circle cx="96" cy="19" r="1.5" fill="rgba(18,19,24,0.55)" />
          <circle cx="24" cy="43" r="1.5" fill="rgba(18,19,24,0.55)" />
          <circle cx="96" cy="43" r="1.5" fill="rgba(18,19,24,0.55)" />
        </svg>
      ),
    },
    {
      id: "side",
      label: t.workstation.blueprints.side,
      code: "A-A",
      svg: (
        <svg viewBox="0 0 120 62" className="h-full w-full" fill="none">
          <line x1="60" y1="5" x2="60" y2="57" stroke="#ff5a1f" strokeWidth="0.9" strokeDasharray="3 3" />
          <circle cx="60" cy="31" r="20" stroke="rgba(18,19,24,0.72)" strokeWidth="1" />
          <circle cx="60" cy="31" r="14" stroke="#2563eb" strokeWidth="0.95" strokeDasharray="5 3" className="blueprint-dash" />
          <line x1="40" y1="31" x2="80" y2="31" stroke="rgba(18,19,24,0.22)" strokeWidth="0.7" />
          <line x1="46" y1="17" x2="74" y2="45" stroke="rgba(18,19,24,0.2)" strokeWidth="0.7" />
          <line x1="74" y1="17" x2="46" y2="45" stroke="rgba(18,19,24,0.2)" strokeWidth="0.7" />
          <circle cx="60" cy="31" r="5" stroke="rgba(18,19,24,0.9)" strokeWidth="1.1" />
          <path d="M18 31H34M86 31H102" stroke="rgba(18,19,24,0.45)" strokeWidth="0.8" />
        </svg>
      ),
    },
    {
      id: "iso",
      label: t.workstation.blueprints.iso,
      code: "3D",
      svg: (
        <svg viewBox="0 0 120 62" className="h-full w-full" fill="none">
          <polygon points="60,8 92,24 60,40 28,24" stroke="rgba(18,19,24,0.68)" strokeWidth="0.95" />
          <polygon points="28,24 60,40 60,54 28,38" stroke="rgba(18,19,24,0.5)" strokeWidth="0.9" />
          <polygon points="92,24 60,40 60,54 92,38" stroke="#2563eb" strokeWidth="0.95" strokeDasharray="4 2" className="blueprint-dash" />
          <ellipse cx="60" cy="24" rx="14" ry="7" stroke="#ff5a1f" strokeWidth="1" />
          <line x1="60" y1="24" x2="60" y2="40" stroke="rgba(18,19,24,0.35)" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="60" y1="24" x2="78" y2="16" stroke="#2563eb" strokeWidth="1.1" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {items.map((item) => {
        const active = item.id === activePreset;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPreset(item.id)}
            className={`group relative cursor-pointer overflow-hidden rounded-lg border p-2 text-left transition-all ${
              active
                ? "border-[#ff5a1f] bg-[#ff5a1f]/[0.07] shadow-[0_6px_18px_-8px_rgba(255,90,31,0.35)]"
                : "border-zinc-900/12 bg-white hover:border-zinc-900/30 hover:bg-[#faf9f5]"
            }`}
          >
            <div className="flex items-center justify-between px-0.5">
              <span
                className={`font-mono text-[9px] font-bold tracking-[0.14em] uppercase ${
                  active ? "text-[#ff5a1f]" : "text-zinc-600 group-hover:text-[#121318]"
                }`}
              >
                {item.label}
              </span>
              <span className="font-mono text-[9px] font-semibold text-zinc-400">
                {item.code}
              </span>
            </div>
            <div className="mt-1 h-12 w-full sm:h-14">{item.svg}</div>
          </button>
        );
      })}
    </div>
  );
}
