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

export function CredentialsSection() {
  const { lang, t } = useLanguage();
  const certUrl = CONTACT.certificateByLang[lang];

  return (
    <section
      id="credentials"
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
            {t.credentials.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121318] sm:text-4xl">
            {t.credentials.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {t.credentials.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="cad-corner-ticks rounded-2xl border border-zinc-900/12 bg-white p-6 shadow-[0_18px_45px_-24px_rgba(18,19,24,0.14)] lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#2563eb]/25 bg-[#2563eb]/10 text-[#2563eb]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="rounded-md bg-[#121318] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white">
                {t.credentials.education.label}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-[#121318]">
              {t.credentials.education.degree}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#ff5a1f]">
              {t.credentials.education.field}
            </p>
            <p className="mt-2 text-sm text-zinc-700">
              {t.credentials.education.institution}
            </p>
            <p className="mt-0.5 font-mono text-xs text-zinc-500">
              {t.credentials.education.location} · {t.credentials.education.year}
            </p>

            <ul className="mt-5 space-y-2 border-t border-zinc-900/10 pt-4">
              {t.credentials.education.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* VIBRANT SIGNAL-ORANGE FEATURED CERTIFICATE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="relative flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-[#ff5a1f] via-[#ff6a2c] to-[#ea480f] p-6 text-white shadow-[0_24px_60px_-15px_rgba(255,90,31,0.45)] lg:col-span-4"
          >
            {/* Subtle decorative ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full border-2 border-white/20"
            />
            <div className="relative flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-xs">
                <Award className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-white/85 uppercase">
                {t.credentials.certificates.label}
              </span>
            </div>

            <h3 className="relative mt-4 font-display text-xl font-bold text-white">
              {t.credentials.certificates.title}
            </h3>
            <p className="relative mt-2 text-sm leading-relaxed text-white/90">
              {t.credentials.certificates.description}
            </p>

            <div className="relative mt-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-white/20 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span>{t.credentials.certificates.badge}</span>
            </div>

            <div className="relative mt-auto flex flex-col gap-2.5 pt-6">
              <a
                href={certUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-[#121318] uppercase shadow-md transition-colors hover:bg-[#faf9f5]"
              >
                <span>{t.credentials.certificates.primaryBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT.certificatesFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-white/20"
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
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.14 }}
            className="rounded-2xl border border-zinc-900/12 bg-white p-6 shadow-[0_18px_45px_-24px_rgba(18,19,24,0.14)] lg:col-span-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-900/12 bg-[#f6f4ee] text-[#121318]">
                <Globe className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                {t.credentials.languages.label}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-[#121318]">
              {t.credentials.languages.title}
            </h3>

            <div className="mt-5 space-y-4">
              {t.credentials.languages.items.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#121318]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-zinc-500">
                      {item.level}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#ece9e0]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percent}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-[#ff5a1f] to-[#f59e0b]"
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
