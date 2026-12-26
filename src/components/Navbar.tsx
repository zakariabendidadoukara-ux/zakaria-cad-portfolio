"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { CONTACT, type Lang } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
];

const MOTION_LABEL: Record<Lang, string> = {
  en: "Motion",
  fr: "Motion",
  de: "Motion",
};

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#studio", label: t.workstation.nav.studio },
    { href: "#motion", label: MOTION_LABEL[lang] },
    { href: "#projects", label: t.nav.projects },
    { href: "#capabilities", label: t.nav.capabilities },
    { href: "#credentials", label: t.nav.credentials },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-2.5 shadow-[var(--shadow-card)] backdrop-blur-xl sm:h-[60px] sm:px-4">
        {/* Left: ZBD mark + animated 4-bar cadence waveform + Name */}
        <a
          href="#studio"
          className="group flex shrink-0 items-center gap-2.5 pl-0.5 text-[var(--ink)] transition-colors"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0D12] font-mono text-[11px] font-bold tracking-wider text-white transition-colors group-hover:bg-[#FF4F17]">
            {CONTACT.shortMark}
          </span>

          {/* Animated 4-bar live kinetic cadence waveform */}
          <span
            aria-hidden="true"
            className="hidden h-4 items-end gap-[2.5px] sm:flex"
          >
            <span className="eq-bar-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#FF4F17]" />
            <span className="eq-bar-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#FF4F17]" />
            <span className="eq-bar-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#FF4F17]" />
            <span className="eq-bar-4 h-full w-[2.5px] origin-bottom rounded-full bg-[#FF4F17]" />
          </span>

          <span className="hidden flex-col leading-none xl:flex">
            <span className="font-display text-sm font-bold tracking-[-0.02em] text-[var(--ink)]">
              Zakaria B. Doukara
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-[var(--muted)] uppercase">
              SolidWorks · CAD
            </span>
          </span>
        </a>

        {/* Center: Desktop Links */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase transition-colors hover:text-[#FF4F17]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Light / Dark Spring Pill Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="relative inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--elevated)] p-0.5 transition-colors hover:border-[#FF4F17]/50"
          >
            <span
              className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                theme === "light" ? "text-white" : "text-[var(--muted)]"
              }`}
            >
              {theme === "light" && (
                <motion.span
                  layoutId="themePill"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#FF4F17]"
                />
              )}
              <Sun className="h-3.5 w-3.5" />
            </span>
            <span
              className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                theme === "dark" ? "text-white" : "text-[var(--muted)]"
              }`}
            >
              {theme === "dark" && (
                <motion.span
                  layoutId="themePill"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#FF4F17]"
                />
              )}
              <Moon className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative flex h-8 items-center rounded-full border border-[var(--border)] bg-[var(--elevated)] p-0.5"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`relative z-10 cursor-pointer rounded-full px-2 py-1 font-mono text-[10px] font-semibold tracking-wider transition-colors sm:px-2.5 sm:text-[11px] ${
                    active
                      ? "text-white"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeLangPill"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#0B0D12]"
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Signal Orange CTA */}
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-2 rounded-full bg-[#FF4F17] px-4 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_8px_20px_-6px_rgba(255,79,23,0.65)] transition-all hover:scale-[1.03] hover:bg-[#E6420E] md:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{t.nav.cta}</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-3 shadow-[var(--shadow-card)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--border)]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-2 py-3 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[#FF4F17]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4F17] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_24px_-8px_rgba(255,79,23,0.6)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.nav.cta}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
