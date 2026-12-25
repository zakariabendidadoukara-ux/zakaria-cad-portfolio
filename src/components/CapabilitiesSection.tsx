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
      className="relative border-b border-[#1A1D24] bg-[#08090C] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl border-b border-[#1A1D24] pb-12">
          <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase">
            {t.capabilities.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.capabilities.title]}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#F5F5F5]"
          />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#8A8F9B] sm:text-[15px]">
            {t.capabilities.subtitle}
          </p>
        </div>

        {/* 4 Swiss 1px Hairline Capability Cells */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2px] border border-[#1A1D24] bg-[#1A1D24] sm:grid-cols-2 lg:grid-cols-4">
          {t.capabilities.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex flex-col bg-[#0D0F14] p-7 transition-colors duration-300 hover:bg-[#11141B]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#D4824E] transition-colors group-hover:border-[#D4824E]/50">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8A8F9B] uppercase">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8A8F9B]">
                  {item.description}
                </p>

                <div className="mt-auto border-t border-[#1A1D24] pt-5 font-mono text-[11px] tracking-[0.08em] text-[#8A8F9B] uppercase">
                  {item.tags.join(" · ")}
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
            className="flex flex-col justify-between rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-6 sm:p-8 lg:col-span-8"
          >
            <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#1A1D24] pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase">
                  {t.capabilities.workflowEyebrow}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
                  {t.capabilities.workflowTitle}
                </h3>
              </div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#8A8F9B] uppercase">
                STAGE 01 → 04
              </span>
            </div>

            <div className="grid gap-px overflow-hidden border border-[#1A1D24] bg-[#1A1D24] sm:grid-cols-2">
              {t.capabilities.workflow.map((step, i) => (
                <div
                  key={step.num}
                  className="bg-[#08090C] p-6 transition-colors hover:bg-[#0D0F14]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#D4824E]/40 bg-[#D4824E]/10 font-mono text-[11px] font-semibold text-[#D4824E]">
                      {step.num}
                    </span>
                    {i < t.capabilities.workflow.length - 1 && (
                      <span className="font-mono text-[11px] text-[#8A8F9B]">──→</span>
                    )}
                  </div>
                  <h4 className="mt-4 font-display text-base font-bold tracking-[-0.02em] text-[#F5F5F5]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8A8F9B]">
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
