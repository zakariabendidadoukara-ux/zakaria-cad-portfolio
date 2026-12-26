"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Moon, Sun } from "lucide-react";
import type { Lang } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";

const COPY: Record<
  Lang,
  {
    orangeEyebrow: string;
    orangeTitle: string;
    orangeSub: string;
    cards: [
      { code: string; title: string; badge: string; desc: string },
      { code: string; title: string; badge: string; desc: string },
      { code: string; title: string; badge: string; desc: string },
    ];
    polarityEyebrow: string;
    polaritySub: string;
    lightSpec: { tag: string; title: string; lines: string[] };
    darkSpec: { tag: string; title: string; lines: string[] };
  }
> = {
  en: {
    orangeEyebrow: "CAD // KINETIC SYSTEM",
    orangeTitle: "More than blueprints.",
    orangeSub:
      "Every assembly moves, unfolds, and passes strict shop-floor verification before a single millimeter of steel is cut.",
    cards: [
      {
        code: "CAD-01",
        title: "Kinematics & Mates",
        badge: "360° CLASH-FREE",
        desc: "Angle-driven joint limits, 4-bar parallel linkage validation, and dynamic sweep clearance checks.",
      },
      {
        code: "CAD-02",
        title: "Sheet Metal DFM",
        badge: "1:1 LASER DXF",
        desc: "Master-skeleton architecture, locked K-factors (R=t), PEM hardware, and weld-ready flat patterns.",
      },
      {
        code: "CAD-03/04",
        title: "ISO 128 Verification",
        badge: "0.00 mm³ CLASH",
        desc: "First-Angle European projection packs, Section A-A cuts, GPS tolerances, and live BOM tables.",
      },
    ],
    polarityEyebrow: "INTERACTIVE // STUDIO POLARITY",
    polaritySub:
      "Click Light. or Dark. to morph the entire portfolio, mechanical blueprint grid, and live 3D robot canvas.",
    lightSpec: {
      tag: "DRAFTING VELLUM",
      title: "ISO 128 First-Angle",
      lines: ["UNITS: MMGS (mm · g · s)", "GAUGE: DC01 · K = 0.44", "OUTPUT: 1:1 DXF + PDF"],
    },
    darkSpec: {
      tag: "CNC OBSIDIAN",
      title: "KeyShot PBR Studio",
      lines: ["RIG: 19 NAMED PARTS", "WEBGL: 60 FPS DRACO", "AUDIT: 0.00 mm³ CLASH"],
    },
  },
  fr: {
    orangeEyebrow: "CAO // SYSTÈME CINÉTIQUE",
    orangeTitle: "Plus que des plans.",
    orangeSub:
      "Chaque assemblage bouge, se déplie et passe une validation atelier stricte avant la moindre découpe laser.",
    cards: [
      {
        code: "CAD-01",
        title: "Cinématique & Contraintes",
        badge: "360° SANS COLLISION",
        desc: "Courses pilotées par angles, validation de pince parallèle 4 barres et enveloppe dynamique.",
      },
      {
        code: "CAD-02",
        title: "DFM Tôlerie",
        badge: "DXF LASER 1:1",
        desc: "Squelette maître paramétrique, facteurs K verrouillés (R=t), inserts PEM et développés soudure.",
      },
      {
        code: "CAD-03/04",
        title: "Contrôle ISO 128",
        badge: "0,00 mm³ INTERF.",
        desc: "Projection européenne, coupes A-A normalisées, tolérances GPS et nomenclatures dynamiques.",
      },
    ],
    polarityEyebrow: "INTERACTIF // POLARITÉ STUDIO",
    polaritySub:
      "Cliquez sur Light. ou Dark. pour basculer tout le portfolio, la grille mécanique et la scène 3D en direct.",
    lightSpec: {
      tag: "PAPIER CALQUE",
      title: "ISO 128 Européen",
      lines: ["UNITÉS : MMGS (mm · g · s)", "TÔLE : DC01 · K = 0,44", "EXPORT : DXF 1:1 + PDF"],
    },
    darkSpec: {
      tag: "OBSIDIENNE CNC",
      title: "Studio KeyShot PBR",
      lines: ["RIG : 19 PIÈCES NOMMÉES", "WEBGL : 60 FPS DRACO", "AUDIT : 0,00 mm³ CLASH"],
    },
  },
  de: {
    orangeEyebrow: "CAD // KINETISCHES SYSTEM",
    orangeTitle: "Mehr als nur Pläne.",
    orangeSub:
      "Jede Baugruppe bewegt sich, entfaltet sich und besteht strenge Fertigungsprüfungen vor dem ersten Laserschnitt.",
    cards: [
      {
        code: "CAD-01",
        title: "Kinematik & Mates",
        badge: "360° KOLLISIONSFREI",
        desc: "Winkelgesteuerte Gelenkgrenzen, 4-Gelenk-Greifer-Validierung und dynamische Hüllkurvenprüfung.",
      },
      {
        code: "CAD-02",
        title: "Blech-DFM",
        badge: "1:1 LASER-DXF",
        desc: "Master-Skelett-Aufbau, kalibrierte K-Faktoren (R=t), PEM-Muttern und schweißfertige Abwicklungen.",
      },
      {
        code: "CAD-03/04",
        title: "ISO 128 Prüfung",
        badge: "0,00 mm³ KOLLISION",
        desc: "Projektionsmethode 1, Schnittansichten A-A, GPS-Toleranzen und dynamische Stücklisten.",
      },
    ],
    polarityEyebrow: "INTERAKTIV // STUDIO-POLARITÄT",
    polaritySub:
      "Klicken Sie auf Light. oder Dark., um das gesamte Portfolio, das technische Raster und die 3D-Szene live umzuschalten.",
    lightSpec: {
      tag: "ZEICHENPAPIER",
      title: "ISO 128 Methode 1",
      lines: ["EINHEITEN: MMGS (mm · g · s)", "BLECH: DC01 · K = 0,44", "EXPORT: 1:1 DXF + PDF"],
    },
    darkSpec: {
      tag: "CNC-OBSIDIAN",
      title: "KeyShot PBR Studio",
      lines: ["RIG: 19 BENANNTE TEILE", "WEBGL: 60 FPS DRACO", "PRÜFUNG: 0,00 mm³"],
    },
  },
};

export function PromptMotionShowcase() {
  const { lang } = useLanguage();
  const { theme, setTheme } = useTheme();
  const c = COPY[lang];
  const isLight = theme === "light";

  return (
    <section
      id="motion"
      className="relative mx-auto max-w-[1440px] space-y-8 px-4 py-12 sm:space-y-10 sm:px-6 sm:py-16 lg:px-8"
    >
      {/* PANEL A — Signal Orange Kinetic Engineering Bento Stage */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="orange-drafting-grid relative overflow-hidden rounded-[2rem] bg-[#FF4F17] p-6 text-white shadow-[0_30px_80px_-28px_rgba(255,79,23,0.6)] sm:p-10 lg:p-14"
      >
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm">
              {c.orangeEyebrow}
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.35rem,5.4vw,4.8rem)] font-bold leading-[0.9] tracking-[-0.045em] text-white">
              {c.orangeTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/90 sm:text-[15px]">
            {c.orangeSub}
          </p>
        </div>

        {/* 3 Floating Pure-White Spring-Animated Engineering Cards */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6">
          {/* Card 1: Kinematics & Mates (Live Sweeping 2-Link Robotic Arm) */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
            whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="flex flex-col rounded-2xl bg-white p-5 text-[#0B0D12] shadow-[0_24px_55px_-20px_rgba(11,13,18,0.42)] sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#585E6E] uppercase">
                {c.cards[0].code}
              </span>
              <span className="rounded-full bg-[#FF4F17]/12 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.1em] text-[#FF4F17] uppercase">
                {c.cards[0].badge}
              </span>
            </div>

            <div className="my-4 overflow-hidden rounded-xl border border-[#E5E5DF] bg-[#F7F7F4] p-2">
              <svg viewBox="0 0 260 140" className="h-32 w-full">
                {/* Base datum + protractor */}
                <line x1="20" y1="118" x2="240" y2="118" stroke="#D1D5DB" strokeWidth="1.5" />
                <path
                  d="M 106 118 A 56 56 0 0 1 162 62"
                  fill="none"
                  stroke="#FF4F17"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  opacity="0.65"
                />
                <circle cx="106" cy="118" r="68" fill="none" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="2 4" />
                {/* Animated sweeping 2-link arm */}
                <g transform="translate(106,118)">
                  <motion.g
                    animate={{ rotate: [-58, -18, -58] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <line x1="0" y1="0" x2="62" y2="0" stroke="#0B0D12" strokeWidth="8" strokeLinecap="round" />
                    <line x1="0" y1="0" x2="62" y2="0" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
                    <g transform="translate(62,0)">
                      <motion.g
                        animate={{ rotate: [-42, 32, -42] }}
                        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <line x1="0" y1="0" x2="54" y2="0" stroke="#FF4F17" strokeWidth="6" strokeLinecap="round" />
                        <circle cx="54" cy="0" r="6" fill="#0B0D12" />
                        <circle cx="54" cy="0" r="2.2" fill="#FFFFFF" />
                      </motion.g>
                      <circle cx="0" cy="0" r="5" fill="#FFFFFF" stroke="#0B0D12" strokeWidth="2.5" />
                    </g>
                    <circle cx="0" cy="0" r="7" fill="#FF4F17" />
                    <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
                  </motion.g>
                </g>
                <text x="16" y="24" fill="#585E6E" fontSize="9" fontFamily="monospace">
                  θ = 15° ↔ 135°
                </text>
              </svg>
            </div>

            <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0B0D12]">
              {c.cards[0].title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#585E6E]">
              {c.cards[0].desc}
            </p>
          </motion.div>

          {/* Card 2: Sheet Metal DFM (Animated Laser-Trace Flat Pattern DXF) */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ type: "spring", stiffness: 280, damping: 22, delay: 0.06 }}
            className="flex flex-col rounded-2xl bg-white p-5 text-[#0B0D12] shadow-[0_24px_55px_-20px_rgba(11,13,18,0.42)] sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#585E6E] uppercase">
                {c.cards[1].code}
              </span>
              <span className="rounded-full bg-[#0B0D12] px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.1em] text-white uppercase">
                {c.cards[1].badge}
              </span>
            </div>

            <div className="my-4 overflow-hidden rounded-xl border border-[#E5E5DF] bg-[#F7F7F4] p-2">
              <svg viewBox="0 0 260 140" className="h-32 w-full">
                {/* Base ghost outline */}
                <path
                  d="M 88 22 H 172 V 44 H 214 V 96 H 172 V 118 H 88 V 96 H 46 V 44 H 88 Z"
                  fill="#FFFFFF"
                  stroke="#D1D5DB"
                  strokeWidth="1.5"
                />
                {/* Animated Laser Cut Trace */}
                <path
                  className="laser-trace"
                  d="M 88 22 H 172 V 44 H 214 V 96 H 172 V 118 H 88 V 96 H 46 V 44 H 88 Z"
                  fill="none"
                  stroke="#FF4F17"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                {/* Bend fold lines */}
                <line x1="88" y1="44" x2="172" y2="44" stroke="#0B0D12" strokeWidth="1.2" strokeDasharray="4 3" />
                <line x1="88" y1="96" x2="172" y2="96" stroke="#0B0D12" strokeWidth="1.2" strokeDasharray="4 3" />
                <line x1="88" y1="44" x2="88" y2="96" stroke="#0B0D12" strokeWidth="1.2" strokeDasharray="4 3" />
                <line x1="172" y1="44" x2="172" y2="96" stroke="#0B0D12" strokeWidth="1.2" strokeDasharray="4 3" />
                {/* PEM holes */}
                <circle cx="102" cy="58" r="3" fill="#0B0D12" />
                <circle cx="158" cy="58" r="3" fill="#0B0D12" />
                <circle cx="102" cy="82" r="3" fill="#0B0D12" />
                <circle cx="158" cy="82" r="3" fill="#0B0D12" />
                <text x="14" y="132" fill="#585E6E" fontSize="9" fontFamily="monospace">
                  K = 0.44 · R = t · 90° UP
                </text>
              </svg>
            </div>

            <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0B0D12]">
              {c.cards[1].title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#585E6E]">
              {c.cards[1].desc}
            </p>
          </motion.div>

          {/* Card 3: ISO 128 Verification (Animated Section A-A Hatching & Datum) */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
            whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ type: "spring", stiffness: 280, damping: 22, delay: 0.12 }}
            className="flex flex-col rounded-2xl bg-white p-5 text-[#0B0D12] shadow-[0_24px_55px_-20px_rgba(11,13,18,0.42)] sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#585E6E] uppercase">
                {c.cards[2].code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.1em] text-emerald-700 uppercase">
                <CheckCircle2 className="h-2.5 w-2.5" />
                {c.cards[2].badge}
              </span>
            </div>

            <div className="my-4 overflow-hidden rounded-xl border border-[#E5E5DF] bg-[#F7F7F4] p-2">
              <svg viewBox="0 0 260 140" className="h-32 w-full">
                {/* Centerline */}
                <line
                  x1="28"
                  y1="70"
                  x2="232"
                  y2="70"
                  stroke="#FF4F17"
                  strokeWidth="1"
                  strokeDasharray="10 4 2 4"
                />
                {/* Cross-section walls */}
                <rect x="64" y="34" width="132" height="16" fill="#E5E7EB" stroke="#0B0D12" strokeWidth="1.6" />
                <rect x="64" y="90" width="132" height="16" fill="#E5E7EB" stroke="#0B0D12" strokeWidth="1.6" />
                {/* Diagonal ISO hatching */}
                {Array.from({ length: 11 }).map((_, idx) => {
                  const x = 70 + idx * 12;
                  return (
                    <g key={idx}>
                      <line x1={x} y1="50" x2={x + 8} y2="34" stroke="#585E6E" strokeWidth="1" />
                      <line x1={x} y1="106" x2={x + 8} y2="90" stroke="#585E6E" strokeWidth="1" />
                    </g>
                  );
                })}
                {/* Dimension callout */}
                <line x1="64" y1="22" x2="196" y2="22" stroke="#0B0D12" strokeWidth="1.1" />
                <line x1="64" y1="17" x2="64" y2="30" stroke="#0B0D12" strokeWidth="1" />
                <line x1="196" y1="17" x2="196" y2="30" stroke="#0B0D12" strokeWidth="1" />
                <text x="130" y="18" textAnchor="middle" fill="#0B0D12" fontSize="9" fontFamily="monospace" fontWeight="bold">
                  Ø82.0 ±0.02
                </text>
                {/* Animated scanning tolerance line */}
                <motion.line
                  x1="0"
                  x2="0"
                  y1="30"
                  y2="112"
                  initial={{ x: 64 }}
                  animate={{ x: [64, 196, 64] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                  stroke="#FF4F17"
                  strokeWidth="1.8"
                  opacity="0.85"
                />
                <text x="130" y="128" textAnchor="middle" fill="#585E6E" fontSize="9" fontFamily="monospace">
                  SECTION A–A · ISO 128-20
                </text>
              </svg>
            </div>

            <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0B0D12]">
              {c.cards[2].title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#585E6E]">
              {c.cards[2].desc}
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* PANEL B — Interactive "Light." ↔ "Dark." Polarity Morph Stage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/92 p-7 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-10 lg:p-14"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#FF4F17] uppercase">
            {c.polarityEyebrow}
          </span>
          <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
            {c.polaritySub}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          {/* Light. Trigger */}
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`group cursor-pointer text-center font-display text-[clamp(3rem,6.5vw,5.6rem)] font-bold leading-none tracking-[-0.05em] transition-all lg:text-right ${
              isLight
                ? "scale-105 text-[var(--ink)]"
                : "text-[var(--muted)]/35 hover:text-[var(--ink)]/70"
            }`}
          >
            Light<span className="text-[#FF4F17]">.</span>
          </button>

          {/* Center Floating Morphing CAD Spec Card */}
          <motion.button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className={`mx-auto flex w-full max-w-[300px] cursor-pointer flex-col rounded-2xl border p-6 text-left transition-colors duration-500 ${
              isLight
                ? "border-[#DFDFD8] bg-white text-[#0B0D12] shadow-[0_24px_55px_-20px_rgba(11,13,18,0.2)]"
                : "border-[#252A38] bg-[#0B0D12] text-white shadow-[0_28px_65px_-20px_rgba(0,0,0,0.8)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#FF4F17] px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.12em] text-white uppercase">
                {isLight ? c.lightSpec.tag : c.darkSpec.tag}
              </span>
              {isLight ? (
                <Sun className="h-4 w-4 text-[#FF4F17]" />
              ) : (
                <Moon className="h-4 w-4 text-[#FF4F17]" />
              )}
            </div>

            <div className="mt-4 font-display text-xl font-bold tracking-[-0.03em]">
              {isLight ? c.lightSpec.title : c.darkSpec.title}
            </div>

            <div
              className={`mt-4 space-y-1.5 border-t pt-4 font-mono text-[10px] tracking-[0.08em] uppercase ${
                isLight
                  ? "border-[#E5E5DF] text-[#585E6E]"
                  : "border-white/10 text-[#9AA2B2]"
              }`}
            >
              {(isLight ? c.lightSpec.lines : c.darkSpec.lines).map((line) => (
                <div key={line} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF4F17]" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </motion.button>

          {/* Dark. Trigger */}
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`group cursor-pointer text-center font-display text-[clamp(3rem,6.5vw,5.6rem)] font-bold leading-none tracking-[-0.05em] transition-all lg:text-left ${
              !isLight
                ? "scale-105 text-[var(--ink)]"
                : "text-[var(--muted)]/35 hover:text-[var(--ink)]/70"
            }`}
          >
            Dark<span className="text-[#FF4F17]">.</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
