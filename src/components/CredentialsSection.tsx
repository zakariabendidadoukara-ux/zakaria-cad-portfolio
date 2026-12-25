"use client";

import React from "react";
import { motion } from "framer-motion";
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

export function CredentialsSection() {
  const { lang, t } = useLanguage();
  const certUrl = CONTACT.certificateByLang[lang];

  return (
    <section
      id="credentials"
      className="relative border-b border-white/[0.08] bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.24em] text-[#D4824E] uppercase">
            {t.credentials.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.credentials.title]}
            className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F5F5F5]"
          />
          <p className="mt-5 text-sm leading-relaxed text-[#8E9099] sm:text-[15px]">
            {t.credentials.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="cad-corner-ticks rounded-2xl border border-white/[0.08] bg-[#0E0E10] p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#080808] text-[#C8CED6]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-white/[0.12] bg-[#080808] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#F5F5F5]">
                {t.credentials.education.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
              {t.credentials.education.degree}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#D4824E]">
              {t.credentials.education.field}
            </p>
            <p className="mt-3 text-sm text-[#C8CED6]">
              {t.credentials.education.institution}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#8E9099]">
              {t.credentials.education.location} · {t.credentials.education.year}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
              {t.credentials.education.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A3AB] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Featured Official Certificate Card (Brushed Copper Matte) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="relative flex flex-col overflow-hidden rounded-2xl border border-[#D4824E]/45 bg-gradient-to-br from-[#231610] via-[#14100E] to-[#0E0E10] p-7 lg:col-span-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full border border-[#D4824E]/20"
            />
            <div className="relative flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4824E]/40 bg-[#D4824E]/15 text-[#D4824E]">
                <Award className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#D4824E] uppercase">
                {t.credentials.certificates.label}
              </span>
            </div>

            <h3 className="relative mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
              {t.credentials.certificates.title}
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed text-[#C8CED6]/85">
              {t.credentials.certificates.description}
            </p>

            <div className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#D4824E]/35 bg-[#D4824E]/10 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#D4824E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4824E]" />
              <span>{t.credentials.certificates.badge}</span>
            </div>

            <div className="relative mt-auto flex flex-col gap-2.5 pt-8">
              <a
                href={certUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4824E] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#080808] uppercase transition-colors hover:bg-[#E5935F]"
              >
                <span>{t.credentials.certificates.primaryBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT.certificatesFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.15] bg-transparent px-4 py-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[#F5F5F5] uppercase transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>{t.credentials.certificates.folderBtn}</span>
              </a>
            </div>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="rounded-2xl border border-white/[0.08] bg-[#0E0E10] p-7 lg:col-span-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#080808] text-[#C8CED6]">
                <Globe className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#8E9099] uppercase">
                {t.credentials.languages.label}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
              {t.credentials.languages.title}
            </h3>

            <div className="mt-6 space-y-5">
              {t.credentials.languages.items.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F5F5F5]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] text-[#8E9099]">
                      {item.level}
                    </span>
                  </div>
                  <div className="mt-2 h-px w-full overflow-hidden bg-white/[0.1]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percent}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.85, ease: "easeOut" }}
                      className="h-full bg-[#D4824E]"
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
