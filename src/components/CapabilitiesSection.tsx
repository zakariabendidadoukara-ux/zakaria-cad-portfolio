"use client";

import React from "react";
import { useLanguage } from "./LanguageContext";

export function CapabilitiesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-[1440px] border-b border-[var(--border)] bg-transparent xl:px-7"
    >
      <div className="grid grid-cols-1 border-x border-[var(--border)] lg:grid-cols-12">
        {/* Left: Sticky Editorial Monograph Header & Deliverables List */}
        <div className="border-b border-[var(--border)] px-4 py-12 sm:px-6 sm:py-16 lg:col-span-4 lg:border-r lg:border-b-0 lg:px-8">
          <div className="lg:sticky lg:top-[84px]">
            <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase">
              {t.capabilities.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] font-normal leading-[1.02] tracking-[-0.02em] italic text-[var(--ink)]">
              {t.capabilities.title}
            </h2>
            <p className="mt-5 text-[14px] leading-[1.68] text-[var(--muted)]">
              {t.capabilities.subtitle}
            </p>

            <div className="mt-8 border-t border-[var(--border)] pt-6">
              <p className="font-mono text-[9.5px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                {t.capabilities.deliverablesLabel}
              </p>
              <ul className="mt-3 space-y-2 text-[13px] leading-[1.55] text-[var(--ink)]">
                {t.capabilities.deliverablesSummary.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] text-[var(--stamp)]">
                      —
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: 4 Hairline-Divided Engineering Chapters + Desk Sequence */}
        <div className="lg:col-span-8">
          <div className="divide-y divide-[var(--border)]">
            {t.capabilities.items.map((item) => (
              <div
                key={item.code}
                className="group relative grid grid-cols-1 gap-4 px-4 py-8 transition-colors hover:bg-[var(--surface)] sm:grid-cols-[56px_1fr] sm:px-6 lg:px-10 lg:py-10"
              >
                {/* Vermilion left-rule indicator on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[2px] bg-[var(--stamp)] opacity-0 transition-opacity group-hover:opacity-100"
                />

                <span className="font-mono text-[12px] font-medium text-[var(--accent)]">
                  {item.code}
                </span>

                <div>
                  <h3 className="text-[1.25rem] font-medium leading-snug tracking-[-0.015em] text-[var(--ink)] sm:text-[1.35rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-[14px] leading-[1.68] text-[var(--muted)]">
                    {item.description}
                  </p>
                  <p className="mt-4 font-mono text-[10px] tracking-[0.08em] text-[var(--muted)] uppercase">
                    {item.tags.join("  ·  ")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Compact 4-Stage Desk Sequence Row */}
          <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-8 sm:px-6 lg:px-10">
            <p className="mb-5 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
              {t.capabilities.workflowTitle}
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.capabilities.workflow.map((step) => (
                <div key={step.num} className="border-t border-[var(--border)] pt-3">
                  <span className="font-mono text-[10px] font-semibold text-[var(--stamp)]">
                    {step.num}
                  </span>
                  <h4 className="mt-1.5 text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-[var(--muted)]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
