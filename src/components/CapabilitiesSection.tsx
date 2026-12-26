"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Box, Cpu, Layers, Ruler } from "lucide-react";
import type { CapabilityItem } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { MaskedTextReveal } from "./MaskedTextReveal";
import { InteractiveGearLab } from "./InteractiveGearLab";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ICON_MAP: Record<
  CapabilityItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  box: Box,
  layers: Layers,
  ruler: Ruler,
  cpu: Cpu,
};

export function CapabilitiesSection() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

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
    }, root);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="capabilities"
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
            {t.capabilities.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.capabilities.title]}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[var(--ink)]"
          />
          <p
            data-stagger-item
            className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]"
          >
            {t.capabilities.subtitle}
          </p>
        </div>

        {/* 4 Rounded-2xl Capability Cards */}
        <div
          data-stagger-group
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {t.capabilities.items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.code}
                data-stagger-item
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
                className="group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[var(--shadow-card)] backdrop-blur-sm transition-colors hover:border-[#FF4F17]/60"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF4F17] transition-colors group-hover:bg-[#FF4F17] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>

                <div className="mt-auto border-t border-[var(--border)] pt-4 font-mono text-[10px] tracking-[0.08em] text-[var(--muted)] uppercase">
                  {item.tags.join(" · ")}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4-Stage Pipeline + Live Gear Lab */}
        <div data-stagger-group className="mt-8 grid gap-6 lg:grid-cols-12">
          <div
            data-stagger-item
            className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-8 lg:col-span-8"
          >
            <div className="mb-7 flex flex-col justify-between gap-2 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase">
                  {t.capabilities.workflowEyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                  {t.capabilities.workflowTitle}
                </h3>
              </div>
              <span className="rounded-full bg-[var(--elevated)] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
                STAGE 01 → 04
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.capabilities.workflow.map((step, i) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/65 p-5 transition-colors hover:border-[#FF4F17]/50 hover:bg-[var(--surface)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF4F17] font-mono text-[11px] font-bold text-white">
                      {step.num}
                    </span>
                    {i < t.capabilities.workflow.length - 1 && (
                      <span className="font-mono text-[11px] text-[#FF4F17]">
                        ──→
                      </span>
                    )}
                  </div>
                  <h4 className="mt-4 font-display text-base font-bold tracking-[-0.02em] text-[var(--ink)]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-stagger-item className="lg:col-span-4">
            <InteractiveGearLab />
          </div>
        </div>
      </div>
    </section>
  );
}
