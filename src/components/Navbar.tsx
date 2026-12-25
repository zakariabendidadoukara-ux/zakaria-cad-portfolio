"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { CONTACT, type Lang } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
];

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#studio", label: t.workstation.nav.studio },
    { href: "#projects", label: t.nav.projects },
    { href: "#capabilities", label: t.nav.capabilities },
    { href: "#credentials", label: t.nav.credentials },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#080808]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram */}
        <a
          href="#studio"
          className="group flex items-center gap-3 text-[#F5F5F5] transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.14] bg-[#0E0E10] font-mono text-[11px] font-semibold tracking-wider text-[#F5F5F5] transition-all group-hover:border-[#D4824E] group-hover:text-[#D4824E]">
            {CONTACT.shortMark}
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-medium tracking-tight text-[#F5F5F5]">
              Zakaria B. Doukara
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-[#8E9099] uppercase">
              SolidWorks · CAD
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#8E9099] uppercase transition-colors hover:text-[#F5F5F5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative flex items-center rounded-full border border-white/[0.1] bg-[#0E0E10] p-0.5"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider transition-colors ${
                    active ? "text-[#080808]" : "text-[#8E9099] hover:text-[#F5F5F5]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeLangPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#F5F5F5]"
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Direct CTA */}
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-[#F5F5F5] px-4 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#080808] uppercase transition-colors hover:bg-[#D4824E] lg:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{t.nav.cta}</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-[#0E0E10] text-[#F5F5F5] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0A0A0C] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#A1A3AB] uppercase hover:bg-white/[0.04] hover:text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4824E] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#080808] uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.nav.cta}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
