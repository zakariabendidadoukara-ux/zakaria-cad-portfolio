"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function buildGearPath(
  teeth: number,
  outerR: number,
  rootR: number,
  innerR: number
): string {
  const step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.14;
    const a2 = a0 + step * 0.36;
    const a3 = a0 + step * 0.56;
    const a4 = a0 + step * 0.78;
    const p = (r: number, a: number) =>
      `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
    d += i === 0 ? `M ${p(rootR, a0)} ` : `L ${p(rootR, a0)} `;
    d += `L ${p(outerR, a1)} L ${p(outerR, a2)} L ${p(rootR, a3)} L ${p(rootR, a4)} `;
  }
  d += "Z ";
  d += `M ${innerR},0 A ${innerR},${innerR} 0 1,0 ${-innerR},0 A ${innerR},${innerR} 0 1,0 ${innerR},0 Z`;
  return d;
}

const BIG_GEAR_28 = buildGearPath(28, 220, 198, 128);
const RING_GEAR_24 = buildGearPath(24, 155, 138, 108);
const PINION_16 = buildGearPath(16, 76, 61, 22);

const RULER_MARKS = ["000", "100", "200", "300", "400"];

export function BlueprintGrid() {
  const gearTopRightRef = useRef<SVGGElement | null>(null);
  const ringMidLeftRef = useRef<SVGGElement | null>(null);
  const pinionMidLeftRef = useRef<SVGGElement | null>(null);
  const bottomPitchRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (gearTopRightRef.current) {
        gsap.to(gearTopRightRef.current, {
          rotation: 360,
          transformOrigin: "0px 0px",
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        });
      }

      if (ringMidLeftRef.current) {
        gsap.to(ringMidLeftRef.current, {
          rotation: -360,
          transformOrigin: "0px 0px",
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
      }

      if (pinionMidLeftRef.current) {
        gsap.to(pinionMidLeftRef.current, {
          rotation: 540,
          transformOrigin: "0px 0px",
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
      }

      if (bottomPitchRef.current) {
        gsap.to(bottomPitchRef.current, {
          rotation: 180,
          transformOrigin: "0px 0px",
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="mech-blueprint-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-Right: Oversized 28-tooth precision spur gear + bearing race + datum crosshairs */}
      <svg
        viewBox="-260 -260 520 520"
        className="absolute -top-36 -right-36 h-[460px] w-[460px] sm:h-[580px] sm:w-[580px]"
        style={{ color: "var(--gear-stroke)" }}
      >
        <circle
          cx="0"
          cy="0"
          r="242"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <line x1="-256" y1="0" x2="256" y2="0" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="-256" x2="0" y2="256" stroke="currentColor" strokeWidth="1" />
        <g ref={gearTopRightRef}>
          <path
            d={BIG_GEAR_28}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            fillRule="evenodd"
          />
          <circle cx="0" cy="0" r="168" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="0"
            cy="0"
            r="146"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="10 8"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx={(Math.cos((deg * Math.PI) / 180) * 146).toFixed(1)}
              cy={(Math.sin((deg * Math.PI) / 180) * 146).toFixed(1)}
              r="11"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          ))}
        </g>
        <text
          x="-210"
          y="-10"
          fill="currentColor"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="2"
        >
          Ø220 · Z28
        </text>
      </svg>

      {/* Mid-Left: Interlocking planetary ring + 16-tooth pinion + degree protractor ticks */}
      <svg
        viewBox="-220 -220 440 440"
        className="absolute top-[36%] -left-40 h-[360px] w-[360px] sm:-left-32 sm:h-[440px] sm:w-[440px]"
        style={{ color: "var(--gear-stroke)" }}
      >
        <circle
          cx="0"
          cy="0"
          r="196"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <g key={deg}>
              <line
                x1={Math.cos(rad) * 176}
                y1={Math.sin(rad) * 176}
                x2={Math.cos(rad) * 204}
                y2={Math.sin(rad) * 204}
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <text
                x={Math.cos(rad) * 212}
                y={Math.sin(rad) * 212 + 3}
                fill="currentColor"
                fontSize="9"
                textAnchor="middle"
                fontFamily="monospace"
              >
                {deg}°
              </text>
            </g>
          );
        })}
        <g ref={ringMidLeftRef}>
          <path
            d={RING_GEAR_24}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            fillRule="evenodd"
          />
        </g>
        <g ref={pinionMidLeftRef}>
          <path
            d={PINION_16}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            fillRule="evenodd"
          />
          <circle cx="0" cy="0" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </g>
      </svg>

      {/* Bottom-Right: Vernier caliper scale & dashed pitch circles */}
      <svg
        viewBox="-180 -180 360 360"
        className="absolute -right-24 -bottom-28 h-[320px] w-[320px] sm:h-[380px] sm:w-[380px]"
        style={{ color: "var(--gear-stroke)" }}
      >
        <g ref={bottomPitchRef}>
          <circle
            cx="0"
            cy="0"
            r="152"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="12 6"
          />
          <circle cx="0" cy="0" r="118" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle
            cx="0"
            cy="0"
            r="80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <line x1="-165" y1="0" x2="165" y2="0" stroke="currentColor" strokeWidth="0.9" />
          <line x1="0" y1="-165" x2="0" y2="165" stroke="currentColor" strokeWidth="0.9" />
        </g>
        {/* Static vernier ticks */}
        {Array.from({ length: 17 }).map((_, i) => {
          const x = -120 + i * 15;
          const tall = i % 4 === 0;
          return (
            <line
              key={i}
              x1={x}
              y1="94"
              x2={x}
              y2={tall ? "110" : "103"}
              stroke="currentColor"
              strokeWidth="1"
            />
          );
        })}
        <text
          x="-118"
          y="124"
          fill="currentColor"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="2"
        >
          MMGS · ISO 128-20
        </text>
      </svg>

      {/* Fixed right-edge MMGS coordinate ruler strip on wide screens */}
      <div className="absolute top-28 right-3 hidden flex-col items-end gap-16 font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]/50 xl:flex">
        {RULER_MARKS.map((mark) => (
          <div key={mark} className="flex items-center gap-1.5">
            <span>{mark}</span>
            <span className="h-px w-3 bg-[var(--border)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
