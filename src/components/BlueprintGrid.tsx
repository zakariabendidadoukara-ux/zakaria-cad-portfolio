"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ZONE_LETTERS = ["A", "B", "C", "D"];

export function BlueprintGrid() {
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Cotton-vellum tactile grain */}
      <div className="archival-grain absolute inset-0" />

      {/* Whisper-quiet ISO 5457 sheet margin border on wide viewports */}
      <div className="absolute inset-y-0 left-0 hidden w-7 flex-col items-center justify-between border-r border-[var(--border)]/65 bg-[var(--bg)]/40 py-24 xl:flex">
        {ZONE_LETTERS.map((letter) => (
          <span
            key={letter}
            className="font-mono text-[9px] font-medium tracking-[0.2em] text-[var(--muted)]/70"
          >
            {letter}
          </span>
        ))}
        {/* Live scroll-progress hairline on left margin */}
        <div
          ref={progressRef}
          className="absolute inset-y-0 right-[-1px] w-[1.5px] origin-top bg-[var(--stamp)]"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      {/* Matching quiet right margin rule */}
      <div className="absolute inset-y-0 right-0 hidden w-4 border-l border-[var(--border)]/50 xl:block" />
    </div>
  );
}
