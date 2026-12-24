"use client";

import React from "react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { setLang, t } = useLanguage();

  return (
    <footer className="border-t border-zinc-900/10 bg-[#eae6dc] py-10 text-zinc-800">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded bg-[#121318] font-mono text-[10px] font-bold text-white">
              {CONTACT.shortMark}
            </span>
            <span className="font-display text-sm font-bold text-[#121318]">
              {CONTACT.fullName}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] font-medium text-zinc-600">
            {t.footer.tagline}
          </p>
          <p className="mt-1 text-xs text-zinc-500">{t.footer.rights}</p>
        </div>

        <div className="flex flex-col items-start gap-2 md:items-end">
          <div className="flex items-center gap-3 font-mono text-[11px] font-semibold text-zinc-700">
            <button
              type="button"
              onClick={() => setLang("en")}
              className="cursor-pointer transition-colors hover:text-[#ff5a1f]"
            >
              English
            </button>
            <span className="text-zinc-400">/</span>
            <button
              type="button"
              onClick={() => setLang("fr")}
              className="cursor-pointer transition-colors hover:text-[#ff5a1f]"
            >
              Français
            </button>
            <span className="text-zinc-400">/</span>
            <button
              type="button"
              onClick={() => setLang("de")}
              className="cursor-pointer transition-colors hover:text-[#ff5a1f]"
            >
              Deutsch
            </button>
          </div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
            {t.footer.datum}
          </span>
        </div>
      </div>
    </footer>
  );
}
