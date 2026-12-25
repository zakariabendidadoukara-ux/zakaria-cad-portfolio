"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function TechnicalPreloader() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDone(true);
      ScrollTrigger.refresh();
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) return;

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

    tl.to(counter, {
      value: 100,
      duration: 0.85,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = Math.round(counter.value);
        if (pctRef.current) {
          pctRef.current.textContent = `${String(v).padStart(2, "0")}%`;
        }
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${Math.max(0.01, v / 100)})`;
        }
      },
    })
      .to({}, { duration: 0.12 })
      .to(overlay, {
        yPercent: -100,
        duration: 0.6,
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
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#08090C] p-6 sm:p-10"
      style={{ willChange: "transform" }}
    >
      {/* Top 1px corner markers */}
      <div className="flex items-center justify-between border-b border-[#1A1D24] pb-4 font-mono text-[11px] tracking-[0.22em] text-[#8A8F9B] uppercase">
        <span>ZBD // CAD KERNEL</span>
        <span>SW 2026</span>
      </div>

      {/* Center minimal readout */}
      <div className="mx-auto w-full max-w-md">
        <div className="mb-3 flex items-baseline justify-between font-mono text-[11px] tracking-[0.22em] text-[#F5F5F5] uppercase">
          <span>ZBD // CAD KERNEL</span>
          <span ref={pctRef} className="tabular-nums text-[#F5F5F5]">
            00%
          </span>
        </div>
        <div className="h-px w-full overflow-hidden bg-[#1A1D24]">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#F5F5F5]"
            style={{ transform: "scaleX(0.01)" }}
          />
        </div>
      </div>

      {/* Bottom datum metadata */}
      <div className="flex items-center justify-between border-t border-[#1A1D24] pt-4 font-mono text-[11px] tracking-[0.2em] text-[#8A8F9B] uppercase">
        <span>MMGS · ISO 128</span>
        <span>+INIT</span>
      </div>
    </div>
  );
}
