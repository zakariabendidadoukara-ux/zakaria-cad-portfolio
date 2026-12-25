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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#1A1D24] bg-[#08090C]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram */}
        <a
          href="#studio"
          className="group flex items-center gap-3 text-[#F5F5F5] transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] font-mono text-[11px] font-semibold tracking-wider text-[#F5F5F5] transition-colors group-hover:border-[#D4824E] group-hover:text-[#D4824E]">
            {CONTACT.shortMark}
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-bold tracking-[-0.02em] text-[#F5F5F5]">
              Zakaria B. Doukara
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.18em] text-[#8A8F9B] uppercase">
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
              className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase transition-colors hover:text-[#F5F5F5]"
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
            className="relative flex items-center rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-0.5"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`relative z-10 cursor-pointer rounded-[1px] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider transition-colors ${
                    active ? "text-[#08090C]" : "text-[#8A8F9B] hover:text-[#F5F5F5]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeLangPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-[1px] bg-[#F5F5F5]"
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
            className="hidden items-center gap-2 rounded-[2px] border border-[#F5F5F5] bg-[#F5F5F5] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:border-[#D4824E] hover:bg-[#D4824E] lg:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{t.nav.cta}</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] text-[#F5F5F5] md:hidden"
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
            className="overflow-hidden border-t border-[#1A1D24] bg-[#08090C] md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#1A1D24] px-4 py-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#8A8F9B] uppercase hover:text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 pb-2">
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#D4824E] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#08090C] uppercase"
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
