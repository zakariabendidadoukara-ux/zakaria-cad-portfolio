"use client";

import React from "react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { setLang, t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#080808] py-12 text-[#8E9099]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded border border-white/[0.14] bg-[#0E0E10] font-mono text-[10px] font-semibold text-[#F5F5F5]">
              {CONTACT.shortMark}
            </span>
            <span className="font-display text-sm font-medium text-[#F5F5F5]">
              {CONTACT.fullName}
            </span>
          </div>
          <p className="mt-2.5 font-mono text-[11px] text-[#8E9099]">
            {t.footer.tagline}
          </p>
          <p className="mt-1 text-xs text-[#8E9099]/70">{t.footer.rights}</p>
        </div>

        <div className="flex flex-col items-start gap-2.5 md:items-end">
          <div className="flex items-center gap-3 font-mono text-[11px] font-medium text-[#C8CED6]">
            <button
              type="button"
              onClick={() => setLang("en")}
              className="cursor-pointer transition-colors hover:text-[#D4824E]"
            >
              English
            </button>
            <span className="text-white/20">/</span>
            <button
              type="button"
              onClick={() => setLang("fr")}
              className="cursor-pointer transition-colors hover:text-[#D4824E]"
            >
              Français
            </button>
            <span className="text-white/20">/</span>
            <button
              type="button"
              onClick={() => setLang("de")}
              className="cursor-pointer transition-colors hover:text-[#D4824E]"
            >
              Deutsch
            </button>
          </div>
          <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#8E9099] uppercase">
            {t.footer.datum}
          </span>
        </div>
      </div>
    </footer>
  );
}
