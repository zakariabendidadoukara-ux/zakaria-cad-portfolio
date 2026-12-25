"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FolderOpen,
  Globe,
  GraduationCap,
} from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { MaskedTextReveal } from "./MaskedTextReveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function CredentialsSection() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const certUrl = CONTACT.certificateByLang[lang];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const groups = root.querySelectorAll<HTMLElement>("[data-stagger-group]");
    if (prefersReduced) {
      groups.forEach((g) => {
        gsap.set(g.querySelectorAll("[data-stagger-item]"), { opacity: 1, y: 0 });
      });
      root.querySelectorAll<HTMLElement>("[data-lang-bar]").forEach((bar) => {
        bar.style.transform = `scaleX(${Number(bar.dataset.pct ?? 0) / 100})`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      const bars = root.querySelectorAll<HTMLElement>("[data-lang-bar]");
      bars.forEach((bar) => {
        const target = Math.max(0.05, Number(bar.dataset.pct ?? 0) / 100);
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: target,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="credentials"
      ref={sectionRef}
      className="relative border-b border-[#1A1D24] bg-[#08090C] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div data-stagger-group className="max-w-3xl border-b border-[#1A1D24] pb-12">
          <p
            data-stagger-item
            className="mb-4 font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase"
          >
            {t.credentials.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.credentials.title]}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#F5F5F5]"
          />
          <p
            data-stagger-item
            className="mt-6 max-w-2xl text-sm leading-relaxed text-[#8A8F9B] sm:text-[15px]"
          >
            {t.credentials.subtitle}
          </p>
        </div>

        <div data-stagger-group className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <div
            data-stagger-item
            className="cad-corner-ticks rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[#1A1D24] pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#C8CED6]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#F5F5F5] uppercase">
                {t.credentials.education.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#F5F5F5]">
              {t.credentials.education.degree}
            </h3>
            <p className="mt-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[#D4824E] uppercase">
              {t.credentials.education.field}
            </p>
            <p className="mt-3 text-sm text-[#C8CED6]">
              {t.credentials.education.institution}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#8A8F9B] uppercase">
              {t.credentials.education.location} · {t.credentials.education.year}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-[#1A1D24] pt-5">
              {t.credentials.education.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#8A8F9B] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Official Certificate Card */}
          <div
            data-stagger-item
            className="flex flex-col rounded-[2px] border border-[#D4824E]/45 bg-[#12100E] p-7 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-[#D4824E]/25 pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D4824E]/40 bg-[#D4824E]/10 text-[#D4824E]">
                <Award className="h-5 w-5" />
              </div>
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4824E] uppercase">
                {t.credentials.certificates.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#F5F5F5]">
              {t.credentials.certificates.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#C8CED6]/85">
              {t.credentials.certificates.description}
            </p>

            <p className="mt-5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#D4824E] uppercase">
              ■ {t.credentials.certificates.badge}
            </p>

            <div className="mt-auto flex flex-col gap-2.5 pt-8">
              <a
                href={certUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#D4824E] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:bg-[#E5935F]"
              >
                <span>{t.credentials.certificates.primaryBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT.certificatesFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#1A1D24] bg-[#08090C] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#F5F5F5] uppercase transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>{t.credentials.certificates.folderBtn}</span>
              </a>
            </div>
          </div>

          {/* Languages Card */}
          <div
            data-stagger-item
            className="rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-7 lg:col-span-3"
          >
            <div className="flex items-center justify-between border-b border-[#1A1D24] pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#C8CED6]">
                <Globe className="h-5 w-5" />
              </div>
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8A8F9B] uppercase">
                {t.credentials.languages.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#F5F5F5]">
              {t.credentials.languages.title}
            </h3>

            <div className="mt-6 space-y-5">
              {t.credentials.languages.items.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F5F5F5]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-[#8A8F9B] uppercase">
                      {item.level}
                    </span>
                  </div>
                  <div className="mt-2 h-px w-full overflow-hidden bg-[#1A1D24]">
                    <div
                      data-lang-bar
                      data-pct={item.percent}
                      className="h-full w-full origin-left bg-[#D4824E]"
                      style={{ transform: `scaleX(${item.percent / 100})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
