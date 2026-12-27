"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";
import { useSmoothScroll } from "./SmoothScrollProvider";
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
      <div className="flex h-full w-full items-center justify-center bg-[var(--bg)]">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase">
          Initializing WebGL bench…
        </span>
      </div>
    ),
  }
);

const RULER_TICKS = Array.from({ length: 41 }, (_, i) => i);

export function HeroSection3D() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const smoothScroll = useSmoothScroll();

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const mastheadRef = useRef<HTMLDivElement | null>(null);

  const scrollRef = useRef<HeroScrollState>({
    progress: 0,
    cameraAzDeg: -32,
    cameraDist: 5.15,
    explodePct: 0,
    activeStage: 0,
  });

  const coordRef = useRef<HTMLSpanElement | null>(null);
  const explodeValRef = useRef<HTMLSpanElement | null>(null);
  const sliderRef = useRef<HTMLInputElement | null>(null);
  const stageBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [renderMode, setRenderMode] = useState<HeroRenderMode>("metallic");
  const [inView, setInView] = useState(true);
  const [manualExplode, setManualExplode] = useState<number | null>(null);
  const manualExplodeRef = useRef<number | null>(null);

  const certUrl = CONTACT.certificateByLang[lang];

  const stages = [
    { id: 0, code: "01", label: t.hero.stages.overview, targetP: 0.08, exp: 0 },
    { id: 1, code: "02", label: t.hero.stages.joint, targetP: 0.52, exp: 0.45 },
    { id: 2, code: "03", label: t.hero.stages.exploded, targetP: 0.94, exp: 1 },
  ];

  useEffect(() => {
    manualExplodeRef.current = manualExplode;
    if (manualExplode !== null) {
      const pct = Math.round(manualExplode * 100);
      if (explodeValRef.current) {
        explodeValRef.current.textContent = `${String(pct).padStart(3, "0")} mm`;
      }
      if (sliderRef.current) {
        sliderRef.current.value = String(pct);
      }
    }
  }, [manualExplode]);

  // Subtle editorial masthead entrance
  useEffect(() => {
    const el = mastheadRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-masthead-line]"),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, el);
    return () => ctx.revert();
  }, [lang]);

  // Scroll choreography synced with 3D bench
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

    const updateDom = (p: number, clearManual: boolean) => {
      if (clearManual && manualExplodeRef.current !== null) {
        manualExplodeRef.current = null;
        setManualExplode(null);
      }

      const sample = sampleCameraChoreography(p);
      const effectiveExplode =
        manualExplodeRef.current !== null
          ? manualExplodeRef.current
          : sample.explode;
      const explodePct = Math.round(effectiveExplode * 100);
      const azDeg = Math.round((sample.azimuth * 180) / Math.PI);

      scrollRef.current.progress = p;
      scrollRef.current.cameraAzDeg = azDeg;
      scrollRef.current.cameraDist = sample.distance;
      scrollRef.current.explodePct = explodePct;
      scrollRef.current.activeStage = sample.stage;

      if (explodeValRef.current && manualExplodeRef.current === null) {
        explodeValRef.current.textContent = `${String(explodePct).padStart(3, "0")} mm`;
      }
      if (sliderRef.current && manualExplodeRef.current === null) {
        sliderRef.current.value = String(explodePct);
      }

      stageBtnRefs.current.forEach((btn, idx) => {
        if (!btn) return;
        btn.dataset.active = idx === sample.stage ? "true" : "false";
      });
    };

    updateDom(0, false);

    let lastP = 0;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: "top 52px",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const moved = Math.abs(self.progress - lastP) > 0.002;
          lastP = self.progress;
          updateDom(self.progress, moved);
        },
      });
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const handleStageClick = (targetP: number, exp: number) => {
    setManualExplode(null);
    manualExplodeRef.current = null;
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY - 52;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight + 52);
    if (scrollable > 40) {
      smoothScroll.scrollTo(trackTop + scrollable * targetP, 0);
    } else {
      setManualExplode(exp);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!coordRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xMm = ((e.clientX - rect.left) / rect.width - 0.5) * 840;
    const yMm = (0.5 - (e.clientY - rect.top) / rect.height) * 594;
    const sx = `${xMm >= 0 ? "+" : ""}${xMm.toFixed(1)}`;
    const sy = `${yMm >= 0 ? "+" : ""}${yMm.toFixed(1)}`;
    coordRef.current.textContent = `X ${sx} · Y ${sy} mm`;
  };

  return (
    <section id="studio" ref={sectionRef} className="relative bg-transparent">
      {/* BAND 1 — Archival Editorial Masthead */}
      <div
        ref={mastheadRef}
        className="mx-auto max-w-[1440px] border-b border-[var(--border)] xl:px-7"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Mixed Sans + Instrument Serif Italic Statement */}
          <div className="border-b border-[var(--border)] px-4 py-10 sm:px-6 sm:py-14 lg:col-span-8 lg:border-r lg:border-b-0 lg:px-8 lg:py-16">
            <p
              data-masthead-line
              className="mb-6 font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase"
            >
              {t.hero.sheetLabel}
            </p>

            <h1 className="text-[clamp(2.35rem,5.2vw,4.55rem)] leading-[1.01] tracking-[-0.03em] text-[var(--ink)]">
              <span data-masthead-line className="block font-normal">
                {t.hero.mastheadLine1}
              </span>
              <span
                data-masthead-line
                className="block font-serif text-[1.12em] font-normal italic text-[var(--accent)]"
              >
                {t.hero.mastheadItalic}
              </span>
              <span data-masthead-line className="block font-normal">
                {t.hero.mastheadLine2}
              </span>
            </h1>
          </div>

          {/* Right: First-person note + crisp hairline actions */}
          <div className="flex flex-col justify-between gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:col-span-4 lg:px-8 lg:py-16">
            <div>
              <p
                data-masthead-line
                className="mb-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase"
              >
                {t.hero.role}
              </p>
              <p
                data-masthead-line
                className="max-w-sm text-[14px] leading-[1.68] text-[var(--muted)] sm:text-[15px]"
              >
                {t.hero.intro}
              </p>
            </div>

            <div
              data-masthead-line
              className="flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]"
            >
              <a
                href="#projects"
                className="group flex items-center justify-between py-3 text-[13px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href={certUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-3 text-[13px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{t.hero.certCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="group flex items-center justify-between py-3 text-[13px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{t.hero.contactCta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* BAND 2 — Sticky Full-Width 3D Drafting Bench + ISO 5457 Title Block */}
      <div ref={trackRef} className="relative min-h-[160vh] lg:min-h-[215vh]">
        <div className="sticky top-[52px] mx-auto flex max-w-[1440px] flex-col border-b border-[var(--border)] bg-[var(--bg)] lg:h-[calc(100vh-52px)] xl:px-7">
          {/* Interactive 3D Sheet Stage */}
          <div
            onPointerMove={handlePointerMove}
            className="relative min-h-[420px] flex-1 overflow-hidden border-x border-[var(--border)] bg-[var(--bg)] lg:min-h-0"
          >
            <div className="absolute inset-0 z-0">
              <HeroCadCanvas
                scrollRef={scrollRef}
                manualExplode={manualExplode}
                renderMode={renderMode}
                inView={inView}
                theme={theme}
              />
            </div>

            {/* Faint drafting corner registration marks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 z-10 sm:inset-6"
            >
              <span className="absolute top-0 left-0 h-3 w-px bg-[var(--muted)]/55" />
              <span className="absolute top-0 left-0 h-px w-3 bg-[var(--muted)]/55" />
              <span className="absolute top-0 right-0 h-3 w-px bg-[var(--muted)]/55" />
              <span className="absolute top-0 right-0 h-px w-3 bg-[var(--muted)]/55" />
              <span className="absolute bottom-0 left-0 h-3 w-px bg-[var(--muted)]/55" />
              <span className="absolute bottom-0 left-0 h-px w-3 bg-[var(--muted)]/55" />
              <span className="absolute right-0 bottom-0 h-3 w-px bg-[var(--muted)]/55" />
              <span className="absolute right-0 bottom-0 h-px w-3 bg-[var(--muted)]/55" />
            </div>

            {/* Top Left: Live Crosshair Coordinates */}
            <div className="pointer-events-none absolute top-4 left-4 z-20 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.08em] text-[var(--muted)] sm:top-6 sm:left-6">
              <span className="border border-[var(--border)] bg-[var(--bg)]/88 px-2.5 py-1 text-[var(--ink)] tabular-nums backdrop-blur-sm">
                <span ref={coordRef}>X +000.0 · Y +000.0 mm</span>
              </span>
              <span className="hidden uppercase sm:inline">
                {t.hero.dragHint}
              </span>
            </div>

            {/* Top Right: Crisp Shaded / Wireframe Switch */}
            <div
              role="group"
              aria-label="Render mode"
              className="absolute top-4 right-4 z-20 flex border border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-sm sm:top-6 sm:right-6"
            >
              <button
                type="button"
                onClick={() => setRenderMode("metallic")}
                className={`cursor-pointer border-r border-[var(--border)] px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-colors ${
                  renderMode === "metallic"
                    ? "bg-[var(--ink)] text-[var(--bg)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {t.hero.modeShaded}
              </button>
              <button
                type="button"
                onClick={() => setRenderMode("wireframe")}
                className={`cursor-pointer px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-colors ${
                  renderMode === "wireframe"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {t.hero.modeWireframe}
              </button>
            </div>
          </div>

          {/* Bottom Strip: Left Vernier Caliper Scrubber | Right Authentic ISO 5457 Title Block */}
          <div className="grid grid-cols-1 border-x border-t border-[var(--border)] bg-[var(--surface)] lg:grid-cols-12">
            {/* LEFT: Vernier Caliper Explode Scrubber */}
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] px-4 py-3.5 sm:px-6 lg:col-span-6 lg:border-r lg:border-b-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase">
                  {t.hero.caliperLabel}
                </span>
                <span
                  ref={explodeValRef}
                  className="font-mono text-[11px] font-semibold tabular-nums text-[var(--stamp)]"
                >
                  000 mm
                </span>
              </div>

              {/* SVG Millimeter Ruler + Hairline Range Slider */}
              <div className="relative pt-2 pb-1">
                <svg
                  viewBox="0 0 400 18"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="mb-1 h-4 w-full text-[var(--muted)]"
                >
                  {RULER_TICKS.map((tick) => {
                    const x = tick * 10;
                    const major = tick % 10 === 0;
                    const mid = tick % 5 === 0 && !major;
                    return (
                      <line
                        key={tick}
                        x1={x}
                        y1={major ? 1 : mid ? 6 : 10}
                        x2={x}
                        y2={17}
                        stroke="currentColor"
                        strokeWidth={major ? 1.2 : 0.7}
                      />
                    );
                  })}
                </svg>

                <input
                  ref={sliderRef}
                  type="range"
                  min={0}
                  max={100}
                  defaultValue={0}
                  onChange={(e) => {
                    const next = Number(e.target.value) / 100;
                    manualExplodeRef.current = next;
                    setManualExplode(next);
                  }}
                  aria-label={t.hero.caliperLabel}
                  className="cad-slider w-full"
                />

                <div className="mt-1 flex justify-between font-mono text-[9px] text-[var(--muted)] tabular-nums">
                  <span>0</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>100</span>
                </div>
              </div>

              {/* Stage Quick Jumps */}
              <div className="grid grid-cols-3 border border-[var(--border)] bg-[var(--bg)]">
                {stages.map((stage, idx) => (
                  <button
                    key={stage.code}
                    ref={(el) => {
                      stageBtnRefs.current[idx] = el;
                    }}
                    type="button"
                    data-active={idx === 0 ? "true" : "false"}
                    onClick={() => handleStageClick(stage.targetP, stage.exp)}
                    className="cursor-pointer border-r border-[var(--border)] px-1.5 py-1.5 text-center font-mono text-[9.5px] tracking-[0.04em] uppercase transition-colors last:border-r-0 data-[active=true]:bg-[var(--ink)] data-[active=true]:text-[var(--bg)] data-[active=false]:text-[var(--muted)] hover:text-[var(--ink)] sm:px-2 sm:text-left sm:text-[10px] sm:tracking-[0.06em]"
                  >
                    <span className="mr-1 hidden opacity-70 sm:inline">{stage.code}</span>
                    <span className="truncate">{stage.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: Authentic ISO 5457 Engineering Title Block */}
            <div className="grid grid-cols-2 divide-x divide-y divide-[var(--border)] text-[var(--ink)] sm:grid-cols-3 lg:col-span-6">
              <div className="col-span-2 px-3.5 py-2.5 sm:col-span-2">
                <div className="font-mono text-[8px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  {t.hero.titleBlock.titleLabel}
                </div>
                <div className="mt-0.5 truncate text-[13px] font-semibold tracking-[-0.01em]">
                  {t.hero.titleBlock.titleValue}
                </div>
              </div>

              {/* First-Angle European Projection Symbol (ISO 128) */}
              <div className="col-span-1 flex items-center justify-center px-3 py-2 sm:col-start-3 sm:row-start-1">
                <svg
                  viewBox="0 0 88 30"
                  aria-label="ISO First-Angle projection symbol"
                  className="h-6 w-20 text-[var(--ink)]"
                >
                  <line
                    x1="2"
                    y1="15"
                    x2="86"
                    y2="15"
                    stroke="var(--stamp)"
                    strokeWidth="0.7"
                    strokeDasharray="6 2 1.5 2"
                  />
                  {/* Trapezoid frustum */}
                  <polygon
                    points="8,9 34,4 34,26 8,21"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  {/* Concentric end circles */}
                  <line
                    x1="64"
                    y1="2"
                    x2="64"
                    y2="28"
                    stroke="var(--stamp)"
                    strokeWidth="0.7"
                    strokeDasharray="6 2 1.5 2"
                  />
                  <circle
                    cx="64"
                    cy="15"
                    r="11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="64"
                    cy="15"
                    r="6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              <div className="col-span-1 px-3.5 py-2 sm:col-start-1 sm:row-start-2">
                <div className="font-mono text-[8px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  {t.hero.titleBlock.drawnLabel}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-medium">
                  Z. B. Doukara
                </div>
              </div>

              <div className="col-span-1 px-3.5 py-2 sm:col-start-2 sm:row-start-2">
                <div className="font-mono text-[8px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  {t.hero.titleBlock.scopeLabel}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-medium">
                  {t.hero.titleBlock.scopeValue}
                </div>
              </div>

              <div className="col-span-1 px-3.5 py-2 sm:col-start-3 sm:row-start-2">
                <div className="font-mono text-[8px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  {t.hero.titleBlock.auditLabel}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold text-[var(--stamp)]">
                  {t.hero.titleBlock.auditValue}
                </div>
              </div>

              <div className="col-span-2 px-3.5 py-2 sm:col-span-2 sm:col-start-1 sm:row-start-3">
                <div className="font-mono text-[8px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  {t.hero.titleBlock.standardLabel}
                </div>
                <div className="mt-0.5 font-mono text-[10px] tracking-[0.04em] text-[var(--muted)]">
                  {t.hero.titleBlock.standardValue}
                </div>
              </div>

              <div className="col-span-2 px-3.5 py-2 sm:col-span-1 sm:col-start-3 sm:row-start-3">
                <div className="font-mono text-[8px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  {t.hero.titleBlock.softwareLabel}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                  SW 2026
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
