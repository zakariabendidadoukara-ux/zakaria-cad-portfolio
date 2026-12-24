"use client";

import React, { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { useLanguage } from "./LanguageContext";

function spurGearPath(teeth: number, outerR: number, rootR: number, innerR: number) {
  const step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.16;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.56;
    const a4 = a0 + step * 0.74;
    const p = (r: number, a: number) =>
      `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
    d += i === 0 ? `M ${p(rootR, a0)} ` : `L ${p(rootR, a0)} `;
    d += `L ${p(outerR, a1)} L ${p(outerR, a2)} L ${p(rootR, a3)} L ${p(rootR, a4)} `;
  }
  d += "Z ";
  d += `M ${innerR},0 A ${innerR},${innerR} 0 1,0 ${-innerR},0 A ${innerR},${innerR} 0 1,0 ${innerR},0 Z`;
  return d;
}

const G16 = spurGearPath(16, 44, 35, 11);
const G24 = spurGearPath(24, 64, 55, 18);
const G12 = spurGearPath(12, 34, 25, 9);

export function InteractiveGearLab() {
  const { t } = useLanguage();
  const [rpm, setRpm] = useState(32);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [angle, setAngle] = useState(0);
  const rpmRef = useRef(rpm);
  const dirRef = useRef(direction);

  useEffect(() => {
    rpmRef.current = rpm;
    dirRef.current = direction;
  }, [rpm, direction]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // degrees per second = rpm * 6
      setAngle((prev) => (prev + dt * rpmRef.current * 6 * dirRef.current) % 36000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const a1 = angle;
  const a2 = 7.5 - angle * (16 / 24);
  const a3 = angle * (16 / 12);
  const outRpm = Math.round(rpm * (16 / 12));

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-900/12 bg-white p-5 shadow-[0_14px_40px_-20px_rgba(18,19,24,0.12)]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ff5a1f] uppercase">
            KINEMATICS // INTERACTIVE
          </p>
          <h4 className="mt-1 font-display text-lg font-bold text-[#121318]">
            {t.workstation.gearLab.title}
          </h4>
          <p className="mt-0.5 font-mono text-[10px] text-zinc-500">
            {t.workstation.gearLab.sub}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDirection((d) => (d === 1 ? -1 : 1))}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-900/12 bg-[#f6f4ee] px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#121318] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
        >
          <RefreshCw className="h-3 w-3" />
          <span>{t.workstation.gearLab.reverseBtn}</span>
        </button>
      </div>

      {/* Live Meshing SVG Gear Train */}
      <div className="cad-light-studio-bg my-4 overflow-hidden rounded-lg border border-zinc-900/10">
        <svg viewBox="0 0 320 156" className="h-36 w-full sm:h-40">
          {/* Pitch circles */}
          <circle cx="68" cy="78" r="39.5" fill="none" stroke="rgba(255,90,31,0.35)" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="167" cy="78" r="59.5" fill="none" stroke="rgba(18,19,24,0.2)" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="256" cy="78" r="29.5" fill="none" stroke="rgba(37,99,235,0.35)" strokeDasharray="3 3" strokeWidth="1" />

          {/* Z=16 Driver (Orange) */}
          <g transform={`translate(68,78) rotate(${a1})`}>
            <path d={G16} fill="#ff5a1f" fillRule="evenodd" stroke="#c83f10" strokeWidth="1" />
            <circle cx="0" cy="-23" r="3" fill="#fff" opacity="0.85" />
          </g>

          {/* Z=24 Idler (Carbon Ink) */}
          <g transform={`translate(167,78) rotate(${a2})`}>
            <path d={G24} fill="#181b22" fillRule="evenodd" stroke="#090a0d" strokeWidth="1" />
            <circle cx="0" cy="-36" r="4" fill="#ff5a1f" />
            <circle cx="0" cy="36" r="4" fill="#e5e7eb" opacity="0.7" />
          </g>

          {/* Z=12 Output (Blueprint Cobalt) */}
          <g transform={`translate(256,78) rotate(${a3})`}>
            <path d={G12} fill="#2563eb" fillRule="evenodd" stroke="#1d4ed8" strokeWidth="1" />
            <circle cx="0" cy="-17" r="2.6" fill="#fff" opacity="0.85" />
          </g>

          {/* Center Pin Dots */}
          <circle cx="68" cy="78" r="4.5" fill="#fff" stroke="#121318" strokeWidth="1.5" />
          <circle cx="167" cy="78" r="5.5" fill="#fff" stroke="#121318" strokeWidth="1.5" />
          <circle cx="256" cy="78" r="4" fill="#fff" stroke="#121318" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Controls */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-600 uppercase">
            {t.workstation.gearLab.rpmLabel}
          </span>
          <input
            type="range"
            min={0}
            max={120}
            value={rpm}
            onChange={(e) => setRpm(Number(e.target.value))}
            className="cad-slider flex-1"
            aria-label={t.workstation.gearLab.rpmLabel}
          />
          <span className="w-16 text-right font-mono text-xs font-bold text-[#ff5a1f]">
            {rpm} RPM
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-lg bg-[#f6f4ee] px-3 py-2 font-mono text-[10px]">
          <div>
            <span className="text-zinc-500">Z₁ IN: </span>
            <strong className="text-[#121318]">{rpm}</strong>
          </div>
          <div className="text-center">
            <span className="text-zinc-500">{t.workstation.gearLab.ratioLabel}: </span>
            <strong className="text-[#2563eb]">0.75</strong>
          </div>
          <div className="text-right">
            <span className="text-zinc-500">Z₃ OUT: </span>
            <strong className="text-[#ff5a1f]">{outRpm}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
