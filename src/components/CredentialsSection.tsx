"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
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

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const groups = root.querySelectorAll<HTMLElement>("[data-stagger-group]");
    if (prefersReduced) {
      groups.forEach((g) => {
        gsap.set(g.querySelectorAll("[data-stagger-item]"), {
          opacity: 1,
          y: 0,
        });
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
            duration: 0.75,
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
      className="relative bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div
          data-stagger-group
          className="max-w-3xl border-b border-[var(--border)] pb-10"
        >
          <p
            data-stagger-item
            className="mb-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase"
          >
            {t.credentials.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.credentials.title]}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[var(--ink)]"
          />
          <p
            data-stagger-item
            className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]"
          >
            {t.credentials.subtitle}
          </p>
        </div>

        <div data-stagger-group className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            data-stagger-item
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 340, damping: 24 }}
            className="cad-corner-ticks rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-7 shadow-[var(--shadow-card)] backdrop-blur-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--elevated)] text-[var(--ink)]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
                {t.credentials.education.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[var(--ink)]">
              {t.credentials.education.degree}
            </h3>
            <p className="mt-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#FF4F17] uppercase">
              {t.credentials.education.field}
            </p>
            <p className="mt-3 text-sm font-medium text-[var(--ink)]">
              {t.credentials.education.institution}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--muted)] uppercase">
              {t.credentials.education.location} · {t.credentials.education.year}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5">
              {t.credentials.education.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Featured Official Certificate Card */}
          <motion.div
            data-stagger-item
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 340, damping: 24 }}
            className="flex flex-col rounded-3xl border-2 border-[#FF4F17]/45 bg-[var(--surface)]/95 p-7 shadow-[var(--shadow-card)] backdrop-blur-sm lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF4F17]/12 text-[#FF4F17]">
                <Award className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-[#FF4F17]/12 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#FF4F17] uppercase">
                {t.credentials.certificates.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[var(--ink)]">
              {t.credentials.certificates.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {t.credentials.certificates.description}
            </p>

            <p className="mt-5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#FF4F17] uppercase">
              ● {t.credentials.certificates.badge}
            </p>

            <div className="mt-auto flex flex-col gap-2.5 pt-8">
              <a
                href={certUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF4F17] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_10px_24px_-8px_rgba(255,79,23,0.65)] transition-all hover:scale-[1.02] hover:bg-[#E6420E]"
              >
                <span>{t.credentials.certificates.primaryBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT.certificatesFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase transition-colors hover:border-[#FF4F17] hover:text-[#FF4F17]"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>{t.credentials.certificates.folderBtn}</span>
              </a>
            </div>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            data-stagger-item
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 340, damping: 24 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-7 shadow-[var(--shadow-card)] backdrop-blur-sm lg:col-span-3"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--elevated)] text-[var(--ink)]">
                <Globe className="h-5 w-5" />
              </div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
                {t.credentials.languages.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[var(--ink)]">
              {t.credentials.languages.title}
            </h3>

            <div className="mt-6 space-y-5">
              {t.credentials.languages.items.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--ink)]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[var(--muted)] uppercase">
                      {item.level}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--elevated)]">
                    <div
                      data-lang-bar
                      data-pct={item.percent}
                      className="h-full w-full origin-left rounded-full bg-[#FF4F17]"
                      style={{ transform: `scaleX(${item.percent / 100})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
