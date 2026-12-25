"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ExternalLink, MessageCircle, ShieldCheck } from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MaskedTextReveal } from "./MaskedTextReveal";
import {
  sampleCameraChoreography,
  type HeroRenderMode,
  type HeroScrollState,
} from "./HeroCadCanvas";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HeroCadCanvas = dynamic(
  () => import("./HeroCadCanvas").then((mod) => mod.HeroCadCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#08090C]">
        <div className="h-10 w-10 animate-spin rounded-[2px] border border-[#1A1D24] border-t-[#D4824E]" />
      </div>
    ),
  }
);

const STAGES = [
  { id: 0, code: "01", label: "Overview", targetP: 0.08 },
  { id: 1, code: "02", label: "Joint Zoom", targetP: 0.52 },
  { id: 2, code: "03", label: "Exploded", targetP: 0.94 },
] as const;

export function HeroSection3D() {
  const { lang, t } = useLanguage();
  const smoothScroll = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollRef = useRef<HeroScrollState>({
    progress: 0,
    cameraAzDeg: -32,
    cameraDist: 5.15,
    explodePct: 0,
    activeStage: 0,
  });

  const explodeTextRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const camReadoutRef = useRef<HTMLSpanElement | null>(null);
  const stageBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [renderMode, setRenderMode] = useState<HeroRenderMode>("metallic");
  const [inView, setInView] = useState(true);

  const certUrl = CONTACT.certificateByLang[lang];

  const jumpToStage = (targetP: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    smoothScroll.scrollTo(trackTop + scrollable * targetP, 0);
  };

  useEffect(() => {
    const el = sectionRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "200px" }
    );
    io.observe(el);

    const updateDom = (p: number) => {
      const sample = sampleCameraChoreography(p);
      const explodePct = Math.round(sample.explode * 100);
      const azDeg = Math.round((sample.azimuth * 180) / Math.PI);

      scrollRef.current.progress = p;
      scrollRef.current.cameraAzDeg = azDeg;
      scrollRef.current.cameraDist = sample.distance;
      scrollRef.current.explodePct = explodePct;
      scrollRef.current.activeStage = sample.stage;

      if (explodeTextRef.current) {
        explodeTextRef.current.textContent = `${String(explodePct).padStart(2, "0")}%`;
      }
      if (camReadoutRef.current) {
        camReadoutRef.current.textContent = `AZ ${azDeg >= 0 ? "+" : ""}${azDeg}° · D ${sample.distance.toFixed(1)}`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, p)})`;
      }

      stageBtnRefs.current.forEach((btn, idx) => {
        if (!btn) return;
        const active = idx === sample.stage;
        btn.dataset.active = active ? "true" : "false";
      });
    };

    updateDom(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          updateDom(self.progress);
        },
      });
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative border-b border-[#1A1D24] bg-[#08090C]"
    >
      {/* Scroll-Choreographed Sticky 45% / 55% Split Stage */}
      <div ref={trackRef} className="relative min-h-[200vh] lg:min-h-[280vh]">
        <div className="sticky top-0 w-full bg-[#08090C] pt-16 lg:h-screen lg:overflow-hidden">
          <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 lg:grid-cols-[45%_55%]">
            {/* RIGHT 55% ON DESKTOP (TOP ON MOBILE): 100% Unobstructed 3D Rig */}
            <div className="relative order-1 min-h-[44vh] w-full border-b border-[#1A1D24] bg-[#08090C] lg:order-2 lg:h-full lg:min-h-0 lg:border-b-0 lg:border-l">
              {/* Full unobstructed Canvas */}
              <div className="absolute inset-0 z-0">
                <HeroCadCanvas
                  scrollRef={scrollRef}
                  renderMode={renderMode}
                  inView={inView}
                />
              </div>

              {/* Minimal Swiss 1px Corner Crosshairs */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-4 z-10 sm:inset-6">
                {/* Top-left */}
                <span className="absolute top-0 left-0 h-3 w-px bg-[#F5F5F5]/40" />
                <span className="absolute top-0 left-0 h-px w-3 bg-[#F5F5F5]/40" />
                {/* Top-right */}
                <span className="absolute top-0 right-0 h-3 w-px bg-[#F5F5F5]/40" />
                <span className="absolute top-0 right-0 h-px w-3 bg-[#F5F5F5]/40" />
                {/* Bottom-left */}
                <span className="absolute bottom-0 left-0 h-3 w-px bg-[#F5F5F5]/40" />
                <span className="absolute bottom-0 left-0 h-px w-3 bg-[#F5F5F5]/40" />
                {/* Bottom-right */}
                <span className="absolute bottom-0 right-0 h-3 w-px bg-[#F5F5F5]/40" />
                <span className="absolute bottom-0 right-0 h-px w-3 bg-[#F5F5F5]/40" />
              </div>

              {/* Top HUD Row */}
              <div className="pointer-events-none absolute inset-x-6 top-6 z-20 flex items-start justify-between gap-3 sm:inset-x-9 sm:top-9">
                <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                  <div className="text-[#F5F5F5]">AXIS // 6-DOF RIG</div>
                  <div className="mt-0.5 text-[10px]">
                    <span ref={camReadoutRef} className="tabular-nums">
                      AZ -32° · D 5.2
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#8A8F9B] uppercase">
                    <span>Explode</span>
                    <span
                      ref={explodeTextRef}
                      className="w-9 text-right font-medium tabular-nums text-[#D4824E]"
                    >
                      00%
                    </span>
                  </div>
                  <div className="h-px w-24 overflow-hidden bg-[#1A1D24] sm:w-32">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full origin-left bg-[#D4824E]"
                      style={{ transform: "scaleX(0.02)" }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom HUD Row */}
              <div className="pointer-events-none absolute inset-x-6 bottom-6 z-20 flex flex-wrap items-end justify-between gap-3 sm:inset-x-9 sm:bottom-9">
                <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#8A8F9B] uppercase sm:block">
                  Drag to orbit · Damping 0.05
                </span>

                <div
                  role="group"
                  aria-label="3D Render Mode"
                  className="pointer-events-auto ml-auto inline-flex items-center rounded-[2px] border border-[#1A1D24] bg-[#0D0F14]/90 p-0.5 backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={() => setRenderMode("metallic")}
                    className={`cursor-pointer rounded-[1px] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                      renderMode === "metallic"
                        ? "bg-[#F5F5F5] text-[#08090C]"
                        : "text-[#8A8F9B] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {t.workstation.shaders.metallic}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenderMode("wireframe")}
                    className={`cursor-pointer rounded-[1px] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                      renderMode === "wireframe"
                        ? "bg-[#D4824E] text-[#08090C]"
                        : "text-[#8A8F9B] hover:text-[#F5F5F5]"
                    }`}
                  >
                    CAD Wireframe
                  </button>
                </div>
              </div>
            </div>

            {/* LEFT 45% ON DESKTOP (BOTTOM ON MOBILE): Pure Unobstructed Typography */}
            <div className="order-2 flex flex-col justify-between bg-[#08090C] px-4 py-8 sm:px-6 sm:py-10 lg:order-1 lg:h-full lg:px-8 lg:py-10">
              {/* Top status */}
              <div className="flex items-center gap-2.5 border-b border-[#1A1D24] pb-4 font-mono text-[11px] font-medium tracking-[0.14em] text-[#F5F5F5] uppercase">
                <span className="h-1.5 w-1.5 shrink-0 bg-emerald-400" />
                <span className="truncate">{t.hero.badge}</span>
              </div>

              {/* Center massive Syne block */}
              <div className="my-8 lg:my-auto">
                <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4824E] uppercase">
                  {t.hero.role}
                </p>

                <MaskedTextReveal
                  as="h1"
                  immediate
                  lines={["Zakaria", "Bendida", "Doukara"]}
                  className="font-display text-[clamp(2.5rem,5.2vw,4.9rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#F5F5F5]"
                />

                <p className="mt-6 max-w-md text-sm leading-relaxed text-[#8A8F9B]">
                  {t.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-[2px] border border-[#F5F5F5] bg-[#F5F5F5] px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:border-[#D4824E] hover:bg-[#D4824E]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] px-4 py-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[#F5F5F5] uppercase transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.hero.secondaryCta}</span>
                  </a>

                  <a
                    href={certUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#1A1D24] bg-transparent px-3.5 py-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[#8A8F9B] uppercase transition-colors hover:border-[#F5F5F5]/40 hover:text-[#F5F5F5]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D4824E]" />
                    <span>PDF</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Bottom Interactive 3-Stage Choreography Indicator */}
              <div className="grid grid-cols-3 divide-x divide-[#1A1D24] border border-[#1A1D24] bg-[#0D0F14]">
                {STAGES.map((stage, idx) => (
                  <button
                    key={stage.code}
                    ref={(el) => {
                      stageBtnRefs.current[idx] = el;
                    }}
                    type="button"
                    data-active={idx === 0 ? "true" : "false"}
                    onClick={() => jumpToStage(stage.targetP)}
                    className="group cursor-pointer px-3 py-3 text-left font-mono text-[11px] uppercase transition-colors data-[active=true]:bg-[#12151C] data-[active=true]:text-[#F5F5F5] data-[active=false]:text-[#8A8F9B] hover:text-[#F5F5F5]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="group-data-[active=true]:text-[#D4824E]">
                        {stage.code}
                      </span>
                      <span className="hidden h-1 w-1 bg-[#D4824E] opacity-0 group-data-[active=true]:opacity-100 sm:block" />
                    </div>
                    <div className="mt-1 truncate text-[10px] tracking-[0.12em]">
                      {stage.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hairline 4-Column KPI Strip */}
      <div className="border-t border-[#1A1D24] bg-[#08090C]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[#1A1D24] sm:grid-cols-4 sm:divide-y-0">
          {t.hero.kpis.map((kpi, idx) => (
            <div key={kpi.label} className="px-5 py-9 sm:px-7 sm:py-11">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl font-bold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl">
                  {kpi.value}
                </span>
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#D4824E]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-2.5 text-xs font-medium text-[#F5F5F5]/90">
                {kpi.label}
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-[#8A8F9B] uppercase">
                {kpi.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
