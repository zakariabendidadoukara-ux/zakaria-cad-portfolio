"use client";

import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Lang } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface HeroCopy {
  eyebrow: string;
  headlineBefore: string;
  headlineAccent: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  specs: [string, string, string];
}

const HERO_COPY: Record<Lang, HeroCopy> = {
  en: {
    eyebrow: "SOLIDWORKS CAD • 3D ASSEMBLIES • MANUFACTURING DRAWINGS",
    headlineBefore: "Precision Mechanical Design Ready for ",
    headlineAccent: "Production.",
    subheadline:
      "I help engineering teams and manufacturers turn concepts into validated 3D CAD models, ISO-compliant 2D manufacturing drawings, and motion-tested mechanical assemblies.",
    primaryCta: "Explore CAD Projects",
    secondaryCta: "Request a CAD Quote",
    specs: [
      "ISO 128 & GD&T Standards",
      "DFM & 3D Print Ready",
      "Motion & Structural Simulation",
    ],
  },
  fr: {
    eyebrow: "CAO SOLIDWORKS • ASSEMBLAGES 3D • PLANS DE FABRICATION",
    headlineBefore: "Conception mécanique de précision prête pour la ",
    headlineAccent: "Production.",
    subheadline:
      "J’accompagne les bureaux d’études et fabricants pour transformer leurs concepts en modèles CAO 3D validés, plans de fabrication ISO 2D et assemblages testés en cinématique.",
    primaryCta: "Explorer les projets CAO",
    secondaryCta: "Demander un devis CAO",
    specs: [
      "Normes ISO 128 & GPS",
      "Prêt DFM & Impression 3D",
      "Simulation cinématique & FEA",
    ],
  },
  de: {
    eyebrow: "SOLIDWORKS CAD • 3D-BAUGRUPPEN • FERTIGUNGSZEICHNUNGEN",
    headlineBefore: "Präzise Maschinenbau-Konstruktion bereit für die ",
    headlineAccent: "Produktion.",
    subheadline:
      "Ich unterstütze Ingenieurteams und Fertigungsbetriebe dabei, Konzepte in geprüfte 3D-CAD-Modelle, ISO-konforme 2D-Fertigungszeichnungen und bewegungsgeprüfte Baugruppen zu überführen.",
    primaryCta: "CAD-Projekte entdecken",
    secondaryCta: "CAD-Angebot anfragen",
    specs: [
      "ISO 128 & GD&T-Normen",
      "DFM- & 3D-Druck-gerecht",
      "Bewegungs- & Struktursimulation",
    ],
  },
};

export function HeroSection() {
  const { lang } = useLanguage();
  const smoothScroll = useSmoothScroll();
  const copy = HERO_COPY[lang];

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - 52;
    smoothScroll.scrollTo(top, 0);
  };

  return (
    <section
      id="studio"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-[rgba(212,175,55,0.25)] bg-[#0a0a0a]"
    >
      {/* Right/Center Visual Centerpiece (widescreen-safe, never stretched) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-full overflow-hidden lg:w-[72%]">
        <img
          src="/images/hero-bg.jpg"
          alt="Mechanical engineering workstation showing a 3D gearbox CAD assembly, precision gears, blueprints, caliper, and safety helmet"
          className="hero-ambient-motion h-full w-full object-cover object-[58%_center] brightness-[1.15] contrast-[1.06]"
        />
      </div>

      {/* Left edge fade (Desktop): solid under left copy, 0% over laptop/gears */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, #0a0a0a 0%, #0a0a0a 25%, rgba(10,10,10,0.78) 36%, rgba(10,10,10,0.2) 46%, rgba(10,10,10,0) 55%)",
        }}
      />

      {/* Mobile readability overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/45 via-[#0a0a0a]/55 to-[#0a0a0a]/90 lg:hidden"
      />

      {/* Bottom edge fade into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, #0a0a0a 0%, rgba(10,10,10,0.35) 12%, rgba(10,10,10,0) 26%)",
        }}
      />

      {/* Left-Aligned Content Column */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:py-24 xl:px-10">
        <div className="w-full max-w-xl lg:max-w-[520px] xl:max-w-[580px]">
          {/* Top Eyebrow Tag */}
          <p className="mb-6 flex items-center gap-3 font-mono text-[11px] font-medium tracking-widest text-[#D4AF37] uppercase sm:text-xs">
            <span
              aria-hidden="true"
              className="hidden h-px w-8 shrink-0 bg-[#D4AF37]/70 sm:inline-block"
            />
            <span>{copy.eyebrow}</span>
          </p>

          {/* Headline (H1) */}
          <h1 className="text-[clamp(2.35rem,5vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            {copy.headlineBefore}
            <span className="text-[#D4AF37]">{copy.headlineAccent}</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#A1A1AA] sm:text-[17px]">
            {copy.subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#projects"
              onClick={(e) => handleAnchorClick(e, "projects")}
              className="inline-flex items-center justify-center gap-2.5 bg-[#D4AF37] px-6 py-3.5 text-[13px] font-bold tracking-[0.02em] text-[#0a0a0a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e1be4c]"
            >
              <span>{copy.primaryCta}</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, "contact")}
              className="inline-flex items-center justify-center gap-2.5 border border-[rgba(212,175,55,0.45)] bg-transparent px-6 py-3.5 text-[13px] font-medium tracking-[0.02em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              <span>{copy.secondaryCta}</span>
              <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
            </a>
          </div>

          {/* Bottom Technical Strip */}
          <div className="mt-12 border-t border-[rgba(212,175,55,0.25)] pt-6">
            <div className="flex flex-col gap-3 font-mono text-[11px] tracking-[0.06em] text-[#A1A1AA] sm:flex-row sm:flex-wrap sm:items-center sm:gap-0">
              {copy.specs.map((spec, idx) => (
                <React.Fragment key={spec}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-4 hidden h-3.5 w-px bg-[rgba(212,175,55,0.3)] sm:inline-block"
                    />
                  )}
                  <span className="flex items-center gap-2 text-white/90">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-[#D4AF37]"
                    />
                    <span>{spec}</span>
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
