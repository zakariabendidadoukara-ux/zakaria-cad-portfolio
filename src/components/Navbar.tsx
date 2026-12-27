"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { Lang } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
];

function formatOranTime(): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Algiers",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return `Oran · ${formatter.format(new Date())} CET`;
  } catch {
    return "Oran · CET";
  }
}

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clockText, setClockText] = useState("");

  useEffect(() => {
    setClockText(formatOranTime());
    const id = window.setInterval(() => {
      setClockText(formatOranTime());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  const navItems = [
    { href: "#studio", num: "01", label: t.nav.bench },
    { href: "#projects", num: "02", label: t.nav.archive },
    { href: "#lab", num: "03", label: t.nav.lab },
    { href: "#capabilities", num: "04", label: t.nav.practice },
    { href: "#contact", num: "05", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/94 backdrop-blur-md">
      <div className="mx-auto flex h-[52px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 xl:px-10">
        {/* Left: Designer name + live Oran CET clock */}
        <a
          href="#studio"
          className="flex min-w-0 shrink-0 items-center gap-3 text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <span className="truncate font-sans text-[13px] font-semibold tracking-[-0.01em]">
            Zakaria B. Doukara
          </span>
          <span className="hidden h-3 w-px bg-[var(--border)] sm:inline-block" />
          <span className="hidden font-mono text-[10px] tracking-[0.06em] text-[var(--muted)] tabular-nums md:inline">
            {clockText || "Oran · CET"}
          </span>
        </a>

        {/* Center: Numbered archival index links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ledger-link group flex items-baseline gap-1.5 py-0.5 font-mono text-[11px] tracking-[0.06em] text-[var(--muted)] uppercase hover:text-[var(--ink)]"
            >
              <span className="text-[9px] text-[var(--accent)] opacity-80">
                {item.num}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right: Sharp architectural Vellum/Dark toggle + Language selector */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="cursor-pointer border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light vellum theme"}
          >
            {theme === "light" ? t.nav.themeDark : t.nav.themeLight}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center border border-[var(--border)] bg-[var(--surface)]"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`cursor-pointer border-r border-[var(--border)] px-2 py-1 font-mono text-[10px] font-medium tracking-[0.08em] transition-colors last:border-r-0 ${
                    active
                      ? "bg-[var(--ink)] text-[var(--bg)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Flush Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] lg:hidden"
          >
            <div className="divide-y divide-[var(--border)] px-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 font-mono text-[11px] tracking-[0.1em] text-[var(--ink)] uppercase"
                >
                  <span>{item.label}</span>
                  <span className="text-[var(--accent)]">{item.num}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
