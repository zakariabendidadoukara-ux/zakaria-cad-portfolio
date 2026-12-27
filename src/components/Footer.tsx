"use client";

import React from "react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { setLang, t } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 border-x border-[var(--border)] px-4 py-7 text-[var(--muted)] sm:px-6 md:flex-row md:items-center xl:mx-auto xl:px-10">
        <div className="space-y-1">
          <div className="text-[13px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            {CONTACT.fullName}
          </div>
          <p className="font-mono text-[10px] tracking-[0.06em] uppercase">
            {t.footer.tagline}
          </p>
          <p className="text-[11.5px] text-[var(--muted)]/85">
            {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 md:items-end">
          <div className="flex items-center gap-3 font-mono text-[10.5px] font-medium text-[var(--ink)] uppercase">
            <button
              type="button"
              onClick={() => setLang("en")}
              className="ledger-link cursor-pointer hover:text-[var(--accent)]"
            >
              English
            </button>
            <span className="text-[var(--border)]">/</span>
            <button
              type="button"
              onClick={() => setLang("fr")}
              className="ledger-link cursor-pointer hover:text-[var(--accent)]"
            >
              Français
            </button>
            <span className="text-[var(--border)]">/</span>
            <button
              type="button"
              onClick={() => setLang("de")}
              className="ledger-link cursor-pointer hover:text-[var(--accent)]"
            >
              Deutsch
            </button>
          </div>
          <span className="font-mono text-[9.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
            {t.footer.datum}
          </span>
        </div>
      </div>
    </footer>
  );
}
