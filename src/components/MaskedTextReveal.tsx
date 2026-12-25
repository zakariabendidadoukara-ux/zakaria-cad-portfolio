"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface MaskedTextRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  immediate?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
}

export function MaskedTextReveal({
  lines,
  className = "",
  lineClassName = "",
  as: Tag = "h2",
  immediate = false,
  delay = 0,
  stagger = 0.085,
  duration = 0.9,
}: MaskedTextRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const linesKey = lines.join("|");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const innerLines = el.querySelectorAll<HTMLElement>("[data-masked-line]");
    if (innerLines.length === 0) return;

    if (prefersReduced) {
      gsap.set(innerLines, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          innerLines,
          { yPercent: 112, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration,
            delay,
            stagger,
            ease: "power4.out",
            clearProps: "transform,opacity",
          }
        );
      } else {
        gsap.fromTo(
          innerLines,
          { yPercent: 112, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration,
            delay,
            stagger,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [linesKey, immediate, delay, stagger, duration]);

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, idx) => (
          <span key={`${idx}-${line}`} className="block overflow-hidden py-[0.04em]">
            <span
              data-masked-line
              className={`block will-change-transform ${lineClassName}`}
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
