"use client";

import React from "react";
import { motion } from "framer-motion";
import { Box, Cpu, Layers, Ruler } from "lucide-react";
import type { CapabilityItem } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { InteractiveGearLab } from "./InteractiveGearLab";

const ICON_MAP: Record<CapabilityItem["icon"], React.ComponentType<{ className?: string }>> = {
  box: Box,
  layers: Layers,
  ruler: Ruler,
  cpu: Cpu,
};

export function CapabilitiesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="capabilities"
      className="relative border-b border-zinc-900/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#ff5a1f] uppercase">
            {t.capabilities.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121318] sm:text-4xl">
            {t.capabilities.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {t.capabilities.subtitle}
          </p>
        </motion.div>

        {/* 4 Capability Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.capabilities.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const isOrange = idx % 2 === 0;
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="cad-corner-ticks flex flex-col rounded-2xl border border-zinc-900/12 bg-white p-5 shadow-[0_14px_38px_-24px_rgba(18,19,24,0.16)]"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                      isOrange
                        ? "border-[#ff5a1f]/30 bg-[#ff5a1f]/10 text-[#ff5a1f]"
                        : "border-[#2563eb]/30 bg-[#2563eb]/10 text-[#2563eb]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-400">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#121318]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-900/10 bg-[#f6f4ee] px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4-Stage Workflow + Interactive Gear-Ratio Mini-Lab */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl border border-[#ff5a1f]/25 bg-gradient-to-br from-[#fff5f0] via-white to-[#f4f2ec] p-6 sm:p-8 lg:col-span-8"
          >
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ff5a1f] uppercase">
                  {t.capabilities.workflowEyebrow}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#121318] sm:text-2xl">
                  {t.capabilities.workflowTitle}
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-400">
                STAGE 01 → 04
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.capabilities.workflow.map((step, i) => (
                <div
                  key={step.num}
                  className="relative rounded-xl border border-zinc-900/10 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#121318] font-mono text-[11px] font-bold text-white">
                      {step.num}
                    </span>
                    {i < t.capabilities.workflow.length - 1 && (
                      <span className="font-mono text-xs font-bold text-[#ff5a1f]">
                        ──→
                      </span>
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-[#121318]">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Interactive Gear Ratio Lab */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-4"
          >
            <InteractiveGearLab />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
