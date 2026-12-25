"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Box, ExternalLink, MessageCircle, ShieldCheck } from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { MaskedTextReveal } from "./MaskedTextReveal";
import type { HeroRenderMode } from "./HeroCadCanvas";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HeroCadCanvas = dynamic(
  () => import("./HeroCadCanvas").then((mod) => mod.HeroCadCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#080808]">
        <div className="h-12 w-12 animate-spin rounded-full border border-white/10 border-t-[#D4824E]" />
      </div>
    ),
  }
);

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function HeroSection3D() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<{ progress: number }>({ progress: 0 });
  const explodeTextRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [renderMode, setRenderMode] = useState<HeroRenderMode>("metallic");
  const [inView, setInView] = useState(true);

  const certUrl = CONTACT.certificateByLang[lang];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "200px" }
    );
    io.observe(el);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          scrollRef.current.progress = p;
          const pct = Math.round(smoothstep(0.12, 0.86, p) * 100);
          if (explodeTextRef.current) {
            explodeTextRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, p)})`;
          }
        },
      });
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section id="studio" ref={sectionRef} className="relative bg-[#080808]">
      {/* Scroll-Choreographed Sticky Full-Bleed 3D Stage */}
      <div className="relative min-h-[215vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080808]">
          {/* Full-Bleed 3D Canvas */}
          <div className="absolute inset-0 z-0">
            <HeroCadCanvas
              scrollRef={scrollRef}
              renderMode={renderMode}
              inView={inView}
            />
          </div>

          {/* Subtle vignette for effortless legibility on desktop and mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,8,8,0.90) 0%, rgba(8,8,8,0.48) 42%, rgba(8,8,8,0.06) 72%, rgba(8,8,8,0.35) 100%), linear-gradient(180deg, rgba(8,8,8,0.52) 0%, rgba(8,8,8,0) 24%, rgba(8,8,8,0) 72%, rgba(8,8,8,0.94) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 md:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,8,8,0.45) 0%, rgba(8,8,8,0.05) 22%, rgba(8,8,8,0.22) 42%, rgba(8,8,8,0.86) 62%, rgba(8,8,8,0.97) 84%, #080808 100%)",
            }}
          />

          {/* Minimal BrandMotion Overlay */}
          <div className="pointer-events-none relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-12 lg:px-8">
            {/* Top Row: Availability Pill + Model Spec Code */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#0E0E10]/70 px-3.5 py-1.5 backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#F5F5F5]/90 uppercase">
                  {t.hero.badge}
                </span>
              </div>

              <div className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#8E9099] uppercase sm:flex">
                <Box className="h-3.5 w-3.5 text-[#D4824E]" />
                <span>6-DOF · PLANETARY · 19 PARTS</span>
              </div>
            </div>

            {/* Bottom Row: Monumental Masked Typography (Left) + Minimal 3D Controls (Right) */}
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              {/* Left Editorial Block */}
              <div className="max-w-2xl">
                <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.24em] text-[#D4824E] uppercase sm:text-[11px]">
                  {t.hero.role}
                </p>

                <MaskedTextReveal
                  as="h1"
                  immediate
                  lines={["Zakaria Bendida", "Doukara"]}
                  className="font-display text-[clamp(2.5rem,6.4vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.035em] text-[#F5F5F5]"
                />

                <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#A1A3AB] sm:text-[15px]">
                  {t.hero.subheadline}
                </p>

                <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#080808] uppercase transition-all hover:bg-[#D4824E] hover:text-[#080808]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#0E0E10]/70 px-5 py-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[#F5F5F5] uppercase backdrop-blur-md transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.hero.secondaryCta}</span>
                  </a>

                  <a
                    href={certUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-transparent px-4 py-3 font-mono text-[10px] font-medium tracking-[0.12em] text-[#A1A3AB] uppercase transition-colors hover:border-white/30 hover:text-[#F5F5F5]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D4824E]" />
                    <span className="hidden sm:inline">{t.hero.certCta}</span>
                    <span className="sm:hidden">PDF</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Right Minimal 3D Mode Toggle + Scroll Explode Readout */}
              <div className="pointer-events-auto flex flex-row items-center justify-between gap-4 sm:items-end lg:flex-col">
                {/* Metallic vs CAD Wireframe Pill */}
                <div
                  role="group"
                  aria-label="3D Render Mode"
                  className="inline-flex items-center rounded-full border border-white/[0.12] bg-[#0E0E10]/80 p-1 backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={() => setRenderMode("metallic")}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-all ${
                      renderMode === "metallic"
                        ? "bg-[#F5F5F5] text-[#080808]"
                        : "text-[#8E9099] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {t.workstation.shaders.metallic}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenderMode("wireframe")}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-all ${
                      renderMode === "wireframe"
                        ? "bg-[#D4824E] text-[#080808]"
                        : "text-[#8E9099] hover:text-[#F5F5F5]"
                    }`}
                  >
                    CAD Wireframe
                  </button>
                </div>

                {/* Live Scroll-Explode Telemetry */}
                <div className="flex flex-col items-end gap-1.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#8E9099] uppercase">
                    <span className="hidden sm:inline">Scroll · Explode</span>
                    <span className="sm:hidden">Explode</span>
                    <span ref={explodeTextRef} className="w-8 text-right font-semibold text-[#F5F5F5]">
                      00%
                    </span>
                  </div>
                  <div className="h-px w-28 overflow-hidden bg-white/[0.14] sm:w-40">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full origin-left bg-[#D4824E]"
                      style={{ transform: "scaleX(0.02)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hairline 4-Column KPI Strip */}
      <div className="border-t border-white/[0.08] bg-[#080808]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-white/[0.08] sm:grid-cols-4 sm:divide-y-0">
          {t.hero.kpis.map((kpi, idx) => (
            <div key={kpi.label} className="px-5 py-7 sm:px-7 sm:py-9">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
                  {kpi.value}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#D4824E]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-[#F5F5F5]/85">
                {kpi.label}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#8E9099] uppercase">
                {kpi.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
