"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  ExternalLink,
  MessageCircle,
  Play,
  ShieldCheck,
} from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { CadViewportFrame } from "./CadViewportFrame";

type HeroSlideId = "robot" | "stirling" | "cabinet";

interface HeroSlide {
  id: HeroSlideId;
  filename: string;
  modeBadge: string;
  imageSrc: string;
  videoSrc?: string;
  hudRight: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "robot",
    filename: "RobotArm_6DOF_v2.SLDASM",
    modeBadge: "LIVE MOTION · 1080p",
    imageSrc: "/media/robot-hero.webp",
    videoSrc: "/media/robot-arm-v2.mp4",
    hudRight: "6-DOF · SHADED WITH EDGES",
  },
  {
    id: "stirling",
    filename: "GammaStirling_Horizontal.SLDASM",
    modeBadge: "360° ORBIT · MOTION",
    imageSrc: "/media/stirling-h-01.webp",
    videoSrc: "/media/stirling-horizontal.mp4",
    hudRight: "SECTION A-A · ISO 128",
  },
  {
    id: "cabinet",
    filename: "ECC-000-ASM.SLDASM",
    modeBadge: "SHEET METAL · IP65",
    imageSrc: "/media/ip65-hero.webp",
    hudRight: "30.436 KG · 0 CLASHES",
  },
];

export function HeroSection() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<HeroSlideId>("robot");
  const activeSlide =
    HERO_SLIDES.find((s) => s.id === activeId) ?? HERO_SLIDES[0];

  const certUrl = CONTACT.certificateByLang[lang];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            {/* Availability badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Role eyebrow */}
            <p className="mb-3 font-mono text-xs tracking-widest text-cyan-300/90 uppercase">
              {t.hero.role}
            </p>

            {/* Display Headline */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl xl:text-[3.5rem] xl:leading-[1.06]">
              {t.hero.headlineLine1}{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
                {t.hero.headlineAccent}
              </span>
              <br />
              {t.hero.headlineLine2}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              {t.hero.subheadline}
            </p>

            {/* Primary CTA row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 font-mono text-xs font-bold tracking-wider text-slate-950 uppercase shadow-[0_0_24px_rgba(34,211,238,0.28)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_32px_rgba(34,211,238,0.42)]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-emerald-200 uppercase transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.hero.secondaryCta}</span>
              </a>

              <a
                href={certUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-3 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-cyan-200"
              >
                <ShieldCheck className="h-4 w-4 text-cyan-400" />
                <span>{t.hero.certCta}</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Interactive Live SolidWorks Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                {t.hero.viewportHint}
              </span>
              <span className="font-mono text-[10px] text-amber-300/90">
                REV 2026.A
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28 }}
              >
                <CadViewportFrame
                  filename={activeSlide.filename}
                  modeBadge={activeSlide.modeBadge}
                  imageSrc={activeSlide.imageSrc}
                  imageAlt={activeSlide.filename}
                  videoSrc={activeSlide.videoSrc}
                  hudRight={activeSlide.hudRight}
                  aspectClass="aspect-[16/10]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Interactive assembly tabs */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {HERO_SLIDES.map((slide) => {
                const isActive = slide.id === activeId;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveId(slide.id)}
                    className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono text-[11px] font-medium transition-all ${
                      isActive
                        ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.16)]"
                        : "border-slate-800 bg-[#0c131f] text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    }`}
                  >
                    {slide.videoSrc && (
                      <Play
                        className={`h-2.5 w-2.5 ${
                          isActive ? "fill-cyan-300 text-cyan-300" : "text-slate-500"
                        }`}
                      />
                    )}
                    <span className="truncate">
                      {t.hero.switcherLabels[slide.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {t.hero.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg border border-slate-800/90 bg-[#0c131f]/85 px-4 py-4 transition-colors hover:border-cyan-500/40"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-cyan-300 sm:text-3xl">
                {kpi.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-100">
                {kpi.label}
              </div>
              <div className="mt-0.5 font-mono text-[10px] tracking-wide text-slate-400 uppercase">
                {kpi.sub}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
