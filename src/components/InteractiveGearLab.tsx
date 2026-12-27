"use client";

import React, { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";

function spurGearPath(
  teeth: number,
  outerR: number,
  rootR: number,
  innerR: number
) {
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
  const { theme } = useTheme();
  const isLight = theme === "light";

  const [rpm, setRpm] = useState(28);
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
    <div ref={containerRef} className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase">
              {t.workstation.gearLab.eyebrow}
            </p>
            <h3 className="mt-1 text-xl font-medium tracking-[-0.015em] text-[var(--ink)]">
              {t.workstation.gearLab.title}
            </h3>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
              {t.workstation.gearLab.sub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDirection((d) => (d === 1 ? -1 : 1))}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-[10px] font-medium text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <RefreshCw className="h-3 w-3" />
            <span>{t.workstation.gearLab.reverseBtn}</span>
          </button>
        </div>

        {/* Live Meshing Spur Gear Train — Archival Palette */}
        <div className="drafting-rule-surface my-5 overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
          <svg viewBox="0 0 320 156" className="h-52 w-full sm:h-56">
            {/* Pitch circles */}
            <circle
              cx="68"
              cy="78"
              r="39.5"
              fill="none"
              stroke="var(--accent)"
              strokeDasharray="3 3"
              strokeWidth="0.9"
              opacity="0.55"
            />
            <circle
              cx="167"
              cy="78"
              r="59.5"
              fill="none"
              stroke="var(--muted)"
              strokeDasharray="3 3"
              strokeWidth="0.9"
              opacity="0.55"
            />
            <circle
              cx="256"
              cy="78"
              r="29.5"
              fill="none"
              stroke="var(--muted)"
              strokeDasharray="3 3"
              strokeWidth="0.9"
              opacity="0.55"
            />

            {/* Driver Z1 = 16 (Prussian Cobalt) */}
            <g ref={g1Ref} transform="translate(68,78) rotate(0)">
              <path
                d={G16}
                fill={isLight ? "#163C6B" : "#4E89D0"}
                fillRule="evenodd"
                stroke={isLight ? "#0E2847" : "#2E62A1"}
                strokeWidth="1"
              />
              <circle cx="0" cy="-23" r="2.8" fill="var(--surface)" />
            </g>

            {/* Idler Z2 = 24 (Graphite Charcoal) */}
            <g ref={g2Ref} transform="translate(167,78) rotate(7.5)">
              <path
                d={G24}
                fill={isLight ? "#3B3A36" : "#2A303C"}
                fillRule="evenodd"
                stroke={isLight ? "#1F1E1C" : "#4B5567"}
                strokeWidth="1"
              />
              <circle cx="0" cy="-36" r="3.5" fill="var(--stamp)" />
              <circle cx="0" cy="36" r="3" fill="var(--muted)" opacity="0.7" />
            </g>

            {/* Output Z3 = 12 (Brushed Steel) */}
            <g ref={g3Ref} transform="translate(256,78) rotate(0)">
              <path
                d={G12}
                fill={isLight ? "#C8C3B8" : "#A6AEBA"}
                fillRule="evenodd"
                stroke={isLight ? "#6F6B62" : "#5D6573"}
                strokeWidth="1"
              />
              <circle cx="0" cy="-17" r="2.4" fill="var(--ink)" opacity="0.8" />
            </g>

            {/* Vermilion Pitch Point Markers */}
            <circle cx="107.5" cy="78" r="2.2" fill="var(--stamp)" />
            <circle cx="226.5" cy="78" r="2.2" fill="var(--stamp)" />

            {/* Shaft Centers */}
            <circle
              cx="68"
              cy="78"
              r="4.2"
              fill="var(--surface)"
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
            <circle
              cx="167"
              cy="78"
              r="5"
              fill="var(--surface)"
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
            <circle
              cx="256"
              cy="78"
              r="3.8"
              fill="var(--surface)"
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      {/* Controls & Telemetry */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <label
            htmlFor="gear-rpm-slider"
            className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase"
          >
            {t.workstation.gearLab.rpmLabel}
          </label>
          <input
            id="gear-rpm-slider"
            type="range"
            min={0}
            max={120}
            value={rpm}
            onChange={(e) => setRpm(Number(e.target.value))}
            className="cad-slider flex-1"
          />
          <span className="w-16 text-right font-mono text-[12px] font-semibold tabular-nums text-[var(--accent)]">
            {rpm} RPM
          </span>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[var(--border)] border border-[var(--border)] bg-[var(--bg)] font-mono text-[11px]">
          <div className="px-3 py-2.5">
            <span className="block text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
              Driver Z₁
            </span>
            <strong className="mt-0.5 block tabular-nums text-[var(--ink)]">
              {rpm} rpm
            </strong>
          </div>
          <div className="px-3 py-2.5 text-center">
            <span className="block text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
              Ratio i
            </span>
            <strong className="mt-0.5 block tabular-nums text-[var(--ink)]">
              0.750
            </strong>
          </div>
          <div className="px-3 py-2.5 text-right">
            <span className="block text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
              Output Z₃
            </span>
            <strong className="mt-0.5 block tabular-nums text-[var(--stamp)]">
              {outRpm} rpm
            </strong>
          </div>
        </div>

        <p className="font-mono text-[10px] text-[var(--muted)]">
          {direction === 1 ? "CW → CCW → CW" : "CCW → CW → CCW"} · pitch points marked in vermilion.
        </p>
      </div>
    </div>
  );
}
