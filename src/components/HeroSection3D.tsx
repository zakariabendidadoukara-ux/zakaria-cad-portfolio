"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CONTACT, type Lang } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";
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
      <div className="flex h-full w-full items-center justify-center bg-[var(--elevated)]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--border)] border-t-[#FF4F17]" />
      </div>
    ),
  }
);

const STAGES = [
  { id: 0, code: "01", label: "Overview", targetP: 0.08 },
  { id: 1, code: "02", label: "Joint Zoom", targetP: 0.52 },
  { id: 2, code: "03", label: "Exploded", targetP: 0.94 },
] as const;

const MOTION_BADGE: Record<Lang, string> = {
  en: "PRECISION IN MOTION",
  fr: "PRÉCISION EN MOUVEMENT",
  de: "PRÄZISION IN BEWEGUNG",
};

function parseKpiValue(raw: string): {
  target: number;
  decimals: number;
  suffix: string;
} | null {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const numStr = match[1];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return {
    target: parseFloat(numStr),
    decimals,
    suffix: match[2],
  };
}

export function HeroSection3D() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const smoothScroll = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const kpiStripRef = useRef<HTMLDivElement | null>(null);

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
        btn.dataset.active = idx === sample.stage ? "true" : "false";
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

  // Rolling odometer KPI counters
  useEffect(() => {
    const strip = kpiStripRef.current;
    if (!strip) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const nums = strip.querySelectorAll<HTMLElement>("[data-kpi-num]");
    if (prefersReduced) {
      nums.forEach((el) => {
        el.textContent = el.dataset.raw ?? "";
      });
      return;
    }

    const ctx = gsap.context(() => {
      nums.forEach((el) => {
        const raw = el.dataset.raw ?? "";
        const parsed = parseKpiValue(raw);
        if (!parsed || parsed.target === 0) {
          el.textContent = raw;
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: parsed.target,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: strip,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(parsed.decimals)}${parsed.suffix}`;
          },
          onComplete: () => {
            el.textContent = raw;
          },
        });
      });

      gsap.fromTo(
        strip.querySelectorAll("[data-kpi-card]"),
        { y: 24, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: strip,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, strip);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section id="studio" ref={sectionRef} className="relative bg-transparent">
      {/* Scroll-Choreographed Sticky Split Stage */}
      <div ref={trackRef} className="relative min-h-[195vh] lg:min-h-[260vh]">
        <div className="sticky top-0 w-full bg-transparent pt-20 lg:h-screen lg:overflow-hidden lg:pt-24">
          <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 items-stretch gap-5 px-4 pb-6 sm:px-6 lg:grid-cols-[44%_56%] lg:gap-7 lg:px-8 lg:pb-8">
            {/* RIGHT 56% ON DESKTOP (TOP ON MOBILE): Unobstructed Studio 3D Rig */}
            <div className="relative order-1 min-h-[44vh] w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--elevated)] shadow-[var(--shadow-card)] lg:order-2 lg:h-full lg:min-h-0">
              <div className="absolute inset-0 z-0">
                <HeroCadCanvas
                  scrollRef={scrollRef}
                  renderMode={renderMode}
                  inView={inView}
                  theme={theme}
                />
              </div>

              {/* Minimal Corner Crosshairs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 z-10 sm:inset-6"
              >
                <span className="absolute top-0 left-0 h-3 w-[1.5px] bg-[var(--ink)]/35" />
                <span className="absolute top-0 left-0 h-[1.5px] w-3 bg-[var(--ink)]/35" />
                <span className="absolute top-0 right-0 h-3 w-[1.5px] bg-[var(--ink)]/35" />
                <span className="absolute top-0 right-0 h-[1.5px] w-3 bg-[var(--ink)]/35" />
                <span className="absolute bottom-0 left-0 h-3 w-[1.5px] bg-[var(--ink)]/35" />
                <span className="absolute bottom-0 left-0 h-[1.5px] w-3 bg-[var(--ink)]/35" />
                <span className="absolute right-0 bottom-0 h-3 w-[1.5px] bg-[var(--ink)]/35" />
                <span className="absolute right-0 bottom-0 h-[1.5px] w-3 bg-[var(--ink)]/35" />
              </div>

              {/* Top HUD Row */}
              <div className="pointer-events-none absolute inset-x-5 top-5 z-20 flex items-start justify-between gap-3 sm:inset-x-8 sm:top-7">
                <div className="rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--ink)] uppercase backdrop-blur-md sm:px-3.5 sm:tracking-[0.14em]">
                  <span className="whitespace-nowrap">AXIS // 6-DOF</span>
                  <span className="mx-2 hidden text-[var(--border)] sm:inline">·</span>
                  <span
                    ref={camReadoutRef}
                    className="hidden tabular-nums text-[var(--muted)] sm:inline"
                  >
                    AZ -32° · D 5.2
                  </span>
                </div>

                <div className="flex flex-col items-end gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 px-3.5 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase">
                    <span>Explode</span>
                    <span
                      ref={explodeTextRef}
                      className="w-8 text-right font-semibold tabular-nums text-[#FF4F17]"
                    >
                      00%
                    </span>
                  </div>
                  <div className="h-[2px] w-20 overflow-hidden rounded-full bg-[var(--border)] sm:w-28">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full origin-left rounded-full bg-[#FF4F17]"
                      style={{ transform: "scaleX(0.02)" }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom HUD Row */}
              <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex flex-wrap items-end justify-between gap-3 sm:inset-x-8 sm:bottom-7">
                <span className="hidden rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase backdrop-blur-md sm:block">
                  Drag to orbit · Damping 0.05
                </span>

                <div
                  role="group"
                  aria-label="3D Render Mode"
                  className="pointer-events-auto ml-auto inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 p-1 shadow-lg backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={() => setRenderMode("metallic")}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      renderMode === "metallic"
                        ? "bg-[#0B0D12] text-white"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {t.workstation.shaders.metallic}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenderMode("wireframe")}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      renderMode === "wireframe"
                        ? "bg-[#FF4F17] text-white"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    CAD Wireframe
                  </button>
                </div>
              </div>
            </div>

            {/* LEFT 44% ON DESKTOP (BOTTOM ON MOBILE): Kinetic Typography over Blueprint Grid */}
            <div className="order-2 flex flex-col justify-between bg-transparent py-2 lg:order-1 lg:h-full lg:py-4">
              {/* Top Spring Status Pill */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ink)] uppercase shadow-sm backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{t.hero.badge}</span>
                </span>
              </div>

              {/* Massive Syne Kinetic Lockup */}
              <div className="my-7 lg:my-auto">
                <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#FF4F17] uppercase">
                  {t.hero.role}
                </p>

                <MaskedTextReveal
                  as="h1"
                  immediate
                  lines={["Zakaria", "Bendida", "Doukara"]}
                  className="font-display text-[clamp(2.55rem,5.1vw,4.85rem)] font-bold leading-[0.9] tracking-[-0.045em] text-[var(--ink)]"
                />

                {/* Bouncing Signal Orange PromptMotion Badge */}
                <div className="mt-4">
                  <motion.span
                    initial={{ scale: 0.85, opacity: 0, rotate: -3 }}
                    animate={{ scale: 1, opacity: 1, rotate: -1.6 }}
                    whileHover={{ scale: 1.05, rotate: 1.2, y: -2 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className="inline-flex cursor-default items-center gap-2 rounded-full bg-[#FF4F17] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] text-white uppercase shadow-[0_12px_28px_-8px_rgba(255,79,23,0.65)]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{MOTION_BADGE[lang]}</span>
                  </motion.span>
                </div>

                <p className="mt-6 max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                  {t.hero.subheadline}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0B0D12] px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_14px_30px_-12px_rgba(11,13,18,0.45)] transition-all hover:scale-[1.03] hover:bg-[#FF4F17]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase shadow-sm transition-all hover:scale-[1.02] hover:border-[#FF4F17] hover:text-[#FF4F17]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#FF4F17]" />
                    <span>{t.hero.secondaryCta}</span>
                  </a>

                  <a
                    href={certUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/75 px-3.5 py-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#FF4F17]" />
                    <span>PDF</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Floating Rounded-2xl 3-Stage Choreography Switcher */}
              <div className="grid grid-cols-3 gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-1.5 shadow-[var(--shadow-card)] backdrop-blur-md">
                {STAGES.map((stage, idx) => (
                  <button
                    key={stage.code}
                    ref={(el) => {
                      stageBtnRefs.current[idx] = el;
                    }}
                    type="button"
                    data-active={idx === 0 ? "true" : "false"}
                    onClick={() => jumpToStage(stage.targetP)}
                    className="group cursor-pointer rounded-xl px-3 py-2.5 text-left font-mono text-[11px] uppercase transition-all data-[active=true]:bg-[#0B0D12] data-[active=true]:text-white data-[active=false]:text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold group-data-[active=true]:text-[#FF4F17]">
                        {stage.code}
                      </span>
                      <span className="hidden h-1.5 w-1.5 rounded-full bg-[#FF4F17] opacity-0 group-data-[active=true]:opacity-100 sm:block" />
                    </div>
                    <div className="mt-0.5 truncate text-[10px] tracking-[0.1em]">
                      {stage.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spring-Elevated Rolling Odometer KPI Cards */}
      <div
        ref={kpiStripRef}
        className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {t.hero.kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              data-kpi-card
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  data-kpi-num
                  data-raw={kpi.value}
                  className="font-display text-3xl font-bold tabular-nums tracking-[-0.04em] text-[var(--ink)] sm:text-4xl"
                >
                  {kpi.value}
                </span>
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#FF4F17]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-[var(--ink)]">
                {kpi.label}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase">
                {kpi.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
