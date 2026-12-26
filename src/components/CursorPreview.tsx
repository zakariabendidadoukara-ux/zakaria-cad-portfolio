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

    const xTo = gsap.quickTo(el, "x", { duration: 0.32, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.32, ease: "power3.out" });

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
      className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-[300px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 shadow-[var(--shadow-card)] backdrop-blur-md transition-opacity duration-200 lg:block ${
        project ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform" }}
    >
      {project && (
        <>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--elevated)]">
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
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] px-3.5 py-2.5 font-mono text-[10px] uppercase">
            <span className="truncate font-medium text-[var(--ink)]">
              {project.assemblyFile}
            </span>
            <span className="shrink-0 rounded-full bg-[#FF4F17]/12 px-2 py-0.5 font-bold text-[#FF4F17]">
              {project.code}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
