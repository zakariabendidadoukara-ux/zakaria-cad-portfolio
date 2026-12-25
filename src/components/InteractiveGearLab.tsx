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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const g1Ref = useRef<SVGGElement | null>(null);
  const g2Ref = useRef<SVGGElement | null>(null);
  const g3Ref = useRef<SVGGElement | null>(null);
  const rpmRef = useRef(rpm);
  const dirRef = useRef(direction);
  const angleRef = useRef(0);

  useEffect(() => {
    rpmRef.current = rpm;
    dirRef.current = direction;
  }, [rpm, direction]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let raf = 0;
    let last = performance.now();
    let visible = false;

    const tick = (now: number) => {
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      angleRef.current =
        (angleRef.current + dt * rpmRef.current * 6 * dirRef.current) % 36000;
      const a1 = angleRef.current;
      const a2 = 7.5 - a1 * (16 / 24);
      const a3 = a1 * (16 / 12);

      g1Ref.current?.setAttribute("transform", `translate(68,78) rotate(${a1})`);
      g2Ref.current?.setAttribute("transform", `translate(167,78) rotate(${a2})`);
      g3Ref.current?.setAttribute("transform", `translate(256,78) rotate(${a3})`);

      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "100px" }
    );
    io.observe(el);

    return () => {
      visible = false;
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const outRpm = Math.round(rpm * (16 / 12));

  return (
    <div
      ref={containerRef}
      className="flex h-full flex-col justify-between rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-6"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase">
            KINEMATICS // LIVE
          </p>
          <h4 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-[#F5F5F5]">
            {t.workstation.gearLab.title}
          </h4>
          <p className="mt-1 font-mono text-[11px] text-[#8A8F9B] uppercase">
            {t.workstation.gearLab.sub}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDirection((d) => (d === 1 ? -1 : 1))}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#1A1D24] bg-[#08090C] px-3 py-1.5 font-mono text-[11px] font-medium text-[#C8CED6] uppercase transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
        >
          <RefreshCw className="h-3 w-3" />
          <span>{t.workstation.gearLab.reverseBtn}</span>
        </button>
      </div>

      {/* Live Meshing SVG Gear Train */}
      <div className="my-5 overflow-hidden rounded-[2px] border border-[#1A1D24] bg-[#08090C]">
        <svg viewBox="0 0 320 156" className="h-36 w-full sm:h-40">
          <circle cx="68" cy="78" r="39.5" fill="none" stroke="rgba(212,130,78,0.28)" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="167" cy="78" r="59.5" fill="none" stroke="rgba(245,245,245,0.12)" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="256" cy="78" r="29.5" fill="none" stroke="rgba(200,206,214,0.22)" strokeDasharray="3 3" strokeWidth="1" />

          <g ref={g1Ref} transform="translate(68,78) rotate(0)">
            <path d={G16} fill="#D4824E" fillRule="evenodd" stroke="#9A5830" strokeWidth="1" />
            <circle cx="0" cy="-23" r="3" fill="#08090C" opacity="0.8" />
          </g>

          <g ref={g2Ref} transform="translate(167,78) rotate(7.5)">
            <path d={G24} fill="#181B22" fillRule="evenodd" stroke="#2D323E" strokeWidth="1" />
            <circle cx="0" cy="-36" r="4" fill="#D4824E" />
            <circle cx="0" cy="36" r="3.5" fill="#8A8F9B" opacity="0.7" />
          </g>

          <g ref={g3Ref} transform="translate(256,78) rotate(0)">
            <path d={G12} fill="#C8CED6" fillRule="evenodd" stroke="#6E7580" strokeWidth="1" />
            <circle cx="0" cy="-17" r="2.6" fill="#08090C" opacity="0.75" />
          </g>

          <circle cx="68" cy="78" r="4.5" fill="#08090C" stroke="#D4824E" strokeWidth="1.5" />
          <circle cx="167" cy="78" r="5.5" fill="#08090C" stroke="#F5F5F5" strokeWidth="1.5" />
          <circle cx="256" cy="78" r="4" fill="#08090C" stroke="#C8CED6" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] font-medium tracking-wider text-[#8A8F9B] uppercase">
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
          <span className="w-16 text-right font-mono text-[11px] font-medium text-[#D4824E] uppercase">
            {rpm} RPM
          </span>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#1A1D24] border border-[#1A1D24] bg-[#08090C] py-2 font-mono text-[11px] uppercase">
          <div className="px-2.5">
            <span className="text-[#8A8F9B]">Z₁: </span>
            <strong className="text-[#F5F5F5]">{rpm}</strong>
          </div>
          <div className="px-2.5 text-center">
            <span className="text-[#8A8F9B]">i: </span>
            <strong className="text-[#C8CED6]">0.75</strong>
          </div>
          <div className="px-2.5 text-right">
            <span className="text-[#8A8F9B]">Z₃: </span>
            <strong className="text-[#D4824E]">{outRpm}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
