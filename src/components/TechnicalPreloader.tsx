"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function TechnicalPreloader() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDone(true);
      ScrollTrigger.refresh();
      return;
    }

    const overlay = overlayRef.current;
    const pill = pillRef.current;
    if (!overlay || !pill) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setDone(true);
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      },
    });

    tl.fromTo(
      pill,
      { scale: 0.72, opacity: 0, width: 160 },
      {
        scale: 1,
        opacity: 1,
        width: 312,
        duration: 0.38,
        ease: "back.out(1.6)",
      }
    )
      .to(
        counter,
        {
          value: 100,
          duration: 0.65,
          ease: "power2.inOut",
          onUpdate: () => {
            const v = Math.round(counter.value);
            if (pctRef.current) {
              pctRef.current.textContent = `${String(v).padStart(2, "0")}%`;
            }
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${Math.max(0.02, v / 100)})`;
            }
          },
        },
        "-=0.12"
      )
      .to(overlay, {
        yPercent: -100,
        duration: 0.52,
        ease: "power4.inOut",
      });

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Loading CAD portfolio"
      className="mech-blueprint-bg fixed inset-0 z-[200] flex items-center justify-center p-6"
      style={{ willChange: "transform" }}
    >
      {/* Dynamic Island Preloader Pill */}
      <div
        ref={pillRef}
        className="flex flex-col gap-3 rounded-full border border-white/10 bg-[#0B0D12] px-6 py-4 text-white shadow-[0_28px_70px_-15px_rgba(11,13,18,0.55)]"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Spinning Signal Orange Mechanical Gear Ring */}
            <svg
              viewBox="0 0 28 28"
              className="h-6 w-6 animate-spin text-[#FF4F17]"
              style={{ animationDuration: "2.2s" }}
            >
              <circle
                cx="14"
                cy="14"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="4 3"
              />
              <circle cx="14" cy="14" r="3" fill="currentColor" />
            </svg>
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-white uppercase">
              ZBD // CAD MOTION
            </span>
          </div>
          <span
            ref={pctRef}
            className="font-mono text-[11px] font-semibold tabular-nums text-[#FF4F17]"
          >
            00%
          </span>
        </div>

        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left rounded-full bg-[#FF4F17]"
            style={{ transform: "scaleX(0.02)" }}
          />
        </div>
      </div>
    </div>
  );
}
