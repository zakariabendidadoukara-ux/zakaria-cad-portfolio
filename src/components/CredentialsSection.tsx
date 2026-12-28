"use client";

import React from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";

export function CredentialsSection() {
  const { lang, t } = useLanguage();
  const certUrl = CONTACT.certificateByLang[lang];

  return (
    <section
      id="credentials"
      className="mx-auto max-w-[1440px] border-b border-[var(--border)] bg-transparent xl:px-7"
    >
      {/* Header */}
      <div className="border-x border-b border-[var(--border)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase">
          {t.credentials.eyebrow}
        </p>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[var(--ink)] lg:col-span-7">
            {t.credentials.title}
          </h2>
          <p className="max-w-lg text-[14px] leading-[1.65] text-[var(--muted)] lg:col-span-5">
            {t.credentials.subtitle}
          </p>
        </div>
      </div>

      {/* 3-Column Hairline Architectural Ledger */}
      <div className="grid grid-cols-1 divide-y divide-[var(--border)] border-x border-[var(--border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Column 1 — Education */}
        <div className="bg-[var(--bg)] p-6 sm:p-8 lg:col-span-5">
          <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
            {t.credentials.education.label}
          </p>

          <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
            {t.credentials.education.degree}
          </h3>
          <p className="mt-1.5 font-serif text-lg italic text-[var(--accent)]">
            {t.credentials.education.field}
          </p>
          <p className="mt-4 text-[13.5px] font-medium text-[var(--ink)]">
            {t.credentials.education.institution}
          </p>
          <p className="mt-1 font-mono text-[10.5px] text-[var(--muted)]">
            {t.credentials.education.location} · {t.credentials.education.year}
          </p>

          <ul className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {t.credentials.education.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2.5 py-2.5 text-[13px] leading-[1.55] text-[var(--muted)]"
              >
                <span className="font-mono text-[var(--stamp)]">—</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 — Verified Certificate Archival Slip */}
        <div className="flex flex-col justify-between bg-[var(--surface)] p-6 sm:p-8 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                {t.credentials.certificates.label}
              </p>
              <span className="border border-[var(--stamp)] bg-[var(--stamp-soft)] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] text-[var(--stamp)] uppercase">
                {t.credentials.certificates.stamp}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
              {t.credentials.certificates.title}
            </h3>
            <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--muted)]">
              {t.credentials.certificates.description}
            </p>
            <p className="mt-4 font-mono text-[10px] tracking-[0.08em] text-[var(--accent)] uppercase">
              {t.credentials.certificates.badge}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-2">
            <a
              href={certUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 font-mono text-[10.5px] font-medium tracking-[0.08em] text-[var(--bg)] uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <span>{t.credentials.certificates.primaryBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT.certificatesFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{t.credentials.certificates.folderBtn}</span>
              <FolderOpen className="h-3.5 w-3.5 text-[var(--muted)]" />
            </a>
          </div>
        </div>

        {/* Column 3 — Clean Typographic Language Table (ZERO Progress Bars) */}
        <div className="bg-[var(--bg)] p-6 sm:p-8 lg:col-span-3">
          <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
            {t.credentials.languages.label}
          </p>

          <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
            {t.credentials.languages.title}
          </h3>

          <dl className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {t.credentials.languages.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-0.5 py-3.5"
              >
                <dt className="text-[14px] font-medium text-[var(--ink)]">
                  {item.name}
                </dt>
                <dd className="font-mono text-[10.5px] text-[var(--muted)]">
                  {item.level}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
