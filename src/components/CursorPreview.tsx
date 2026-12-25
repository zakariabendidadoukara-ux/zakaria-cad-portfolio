"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { CadProject } from "@/data/projects";
import { useLanguage } from "./LanguageContext";

interface CursorPreviewProps {
  project: CadProject | null;
}

export function CursorPreview({ project }: CursorPreviewProps) {
  const { lang } = useLanguage();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const el = wrapperRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const offsetX = e.clientX + 26 + 300 > window.innerWidth ? -326 : 26;
      const offsetY = e.clientY + 22 + 210 > window.innerHeight ? -220 : 22;
      xTo(e.clientX + offsetX);
      yTo(e.clientY + offsetY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-[300px] overflow-hidden rounded-xl border border-white/[0.12] bg-[#0E0E10]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md transition-opacity duration-250 lg:block ${
        project ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform" }}
    >
      {project && (
        <>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121215]">
            {project.coverVideo ? (
              <video
                key={project.coverVideo}
                src={project.coverVideo}
                poster={project.coverImage}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={project.coverImage}
                alt={project.title[lang]}
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/85 via-transparent to-transparent" />
            <span className="absolute top-2.5 right-2.5 rounded-full border border-emerald-400/30 bg-[#080808]/80 px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.14em] text-emerald-400">
              0.00 mm³
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
            <span className="truncate font-mono text-[10px] font-medium text-[#F5F5F5]/90">
              {project.assemblyFile}
            </span>
            <span className="shrink-0 font-mono text-[9px] tracking-[0.16em] text-[#D4824E]">
              {project.code}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
