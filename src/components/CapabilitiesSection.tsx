"use client";

import React from "react";
import { motion } from "framer-motion";
import { Box, Cpu, Layers, Ruler } from "lucide-react";
import type { CapabilityItem } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { MaskedTextReveal } from "./MaskedTextReveal";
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
      className="relative border-b border-white/[0.08] bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.24em] text-[#D4824E] uppercase">
            {t.capabilities.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.capabilities.title]}
            className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F5F5F5]"
          />
          <p className="mt-5 text-sm leading-relaxed text-[#8E9099] sm:text-[15px]">
            {t.capabilities.subtitle}
          </p>
        </div>

        {/* 4 Dark Matte Capability Cards */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {t.capabilities.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex flex-col bg-[#0E0E10] p-6 transition-colors duration-300 hover:bg-[#131316]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#080808] text-[#D4824E] transition-colors group-hover:border-[#D4824E]/40">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#8E9099]">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-medium leading-snug text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8E9099]">
                  {item.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-[#080808] px-2.5 py-0.5 font-mono text-[10px] text-[#A1A3AB]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4-Stage Pipeline + Zero-Re-Render Gear Lab */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E0E10] p-6 sm:p-8 lg:col-span-8"
          >
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] font-medium tracking-[0.24em] text-[#D4824E] uppercase">
                  {t.capabilities.workflowEyebrow}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
                  {t.capabilities.workflowTitle}
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#8E9099]">
                STAGE 01 → 04
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.capabilities.workflow.map((step, i) => (
                <div
                  key={step.num}
                  className="rounded-xl border border-white/[0.08] bg-[#080808] p-5 transition-colors hover:border-[#D4824E]/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#D4824E]/35 bg-[#D4824E]/10 font-mono text-[11px] font-semibold text-[#D4824E]">
                      {step.num}
                    </span>
                    {i < t.capabilities.workflow.length - 1 && (
                      <span className="font-mono text-xs text-white/25">──→</span>
                    )}
                  </div>
                  <h4 className="mt-4 font-display text-base font-medium text-[#F5F5F5]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8E9099]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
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
