"use client";

import React from "react";
import { Maximize2, Play } from "lucide-react";

interface CadViewportFrameProps {
  filename: string;
  modeBadge: string;
  imageSrc: string;
  imageAlt: string;
  videoSrc?: string;
  isVideoActive?: boolean;
  aspectClass?: string;
  hudRight?: string;
  onClick?: () => void;
}

export function CadViewportFrame({
  filename,
  modeBadge,
  imageSrc,
  imageAlt,
  videoSrc,
  isVideoActive = true,
  aspectClass = "aspect-[16/10]",
  hudRight = "MMGS · ISO 128",
  onClick,
}: CadViewportFrameProps) {
  const showVideo = Boolean(videoSrc && isVideoActive);

  return (
    <div
      onClick={onClick}
      className={`cad-corner-ticks group relative overflow-hidden rounded-xl border border-zinc-900/12 bg-white shadow-[0_14px_34px_-18px_rgba(18,19,24,0.16)] transition-all hover:border-[#ff5a1f]/60 ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      {/* Light architectural chrome bar */}
      <div className="flex items-center justify-between border-b border-zinc-900/[0.08] bg-[#f4f2ec] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff5a1f]" />
          <span className="truncate font-mono text-[11px] font-semibold text-[#121318]">
            {filename}
          </span>
        </div>
        <div className="ml-2 flex shrink-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded border border-zinc-900/10 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-zinc-700">
            {showVideo && <Play className="h-2.5 w-2.5 fill-[#ff5a1f] text-[#ff5a1f]" />}
            {modeBadge}
          </span>
          {onClick && (
            <span className="hidden rounded border border-zinc-900/10 bg-white p-1 text-zinc-500 transition-colors group-hover:border-[#ff5a1f]/40 group-hover:text-[#ff5a1f] sm:inline-flex">
              <Maximize2 className="h-3 w-3" />
            </span>
          )}
        </div>
      </div>

      {/* Viewport media canvas — light SolidWorks renders blend seamlessly */}
      <div className={`relative w-full overflow-hidden bg-[#e8ecf1] ${aspectClass}`}>
        {showVideo ? (
          <video
            key={videoSrc}
            src={videoSrc}
            poster={imageSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        {/* Crisp bottom HUD pill bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-2">
          <span className="rounded bg-[#121318]/80 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white uppercase backdrop-blur-xs">
            SW 2026
          </span>
          <span className="rounded bg-white/90 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-[#121318] shadow-2xs backdrop-blur-xs">
            {hudRight}
          </span>
        </div>
      </div>
    </div>
  );
}
