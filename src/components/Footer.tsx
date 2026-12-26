"use client";

import React from "react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { setLang, t } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface)]/85 py-12 text-[var(--muted)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0D12] font-mono text-[11px] font-bold text-white">
              {CONTACT.shortMark}
            </span>
            <span className="font-display text-sm font-bold tracking-[-0.02em] text-[var(--ink)]">
              {CONTACT.fullName}
            </span>
          </div>
          <p className="mt-2.5 font-mono text-[11px] text-[var(--muted)] uppercase">
            {t.footer.tagline}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]/80">{t.footer.rights}</p>
        </div>

        <div className="flex flex-col items-start gap-2.5 md:items-end">
          <div className="flex items-center gap-3 font-mono text-[11px] font-semibold text-[var(--ink)] uppercase">
            <button
              type="button"
              onClick={() => setLang("en")}
              className="cursor-pointer transition-colors hover:text-[#FF4F17]"
            >
              English
            </button>
            <span className="text-[var(--border)]">/</span>
            <button
              type="button"
              onClick={() => setLang("fr")}
              className="cursor-pointer transition-colors hover:text-[#FF4F17]"
            >
              Français
            </button>
            <span className="text-[var(--border)]">/</span>
            <button
              type="button"
              onClick={() => setLang("de")}
              className="cursor-pointer transition-colors hover:text-[#FF4F17]"
            >
              Deutsch
            </button>
          </div>
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
            {t.footer.datum}
          </span>
        </div>
      </div>
    </footer>
  );
}
