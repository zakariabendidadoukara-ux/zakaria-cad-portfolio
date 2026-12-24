"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { useLanguage } from "./LanguageContext";

export function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [inquiryType, setInquiryType] = useState(0);
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const selectedType =
    t.contact.form.types[inquiryType] ?? t.contact.form.types[0];

  const composedBody = [
    `${selectedType}`,
    name ? `Name: ${name}` : "",
    org ? `Company: ${org}` : "",
    "",
    message || "(Please enter your project details)",
  ]
    .filter((line) => line !== "")
    .join("\n");

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `${t.contact.form.emailSubjectPrefix}: ${selectedType}${org ? ` — ${org}` : ""}`
  )}&body=${encodeURIComponent(composedBody)}`;

  const whatsappComposedHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(
    `Hello Zakaria,\n${composedBody}`
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#ff5a1f] uppercase">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121318] sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Direct contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-3 lg:col-span-5"
          >
            {/* Highlighted WhatsApp Card */}
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-emerald-600/30 bg-emerald-50 p-4 transition-all hover:-translate-y-0.5 hover:bg-emerald-100/75"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-widest text-emerald-700 uppercase">
                    {t.contact.whatsappLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-[#121318]">
                    {CONTACT.phoneDisplay}
                  </div>
                </div>
              </div>
              <Send className="h-4 w-4 text-emerald-700 transition-transform group-hover:translate-x-0.5" />
            </a>

            {/* Phone Card */}
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-3.5 rounded-xl border border-zinc-900/12 bg-white p-4 shadow-2xs transition-colors hover:border-[#ff5a1f]/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#ff5a1f]/25 bg-[#ff5a1f]/10 text-[#ff5a1f]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
                  {t.contact.phoneLabel}
                </div>
                <div className="mt-0.5 font-mono text-sm font-bold text-[#121318]">
                  {CONTACT.phoneDisplay}
                </div>
              </div>
            </a>

            {/* Email Card with Copy button */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-900/12 bg-white p-4 shadow-2xs">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2563eb]/25 bg-[#2563eb]/10 text-[#2563eb]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-0.5 block truncate font-mono text-xs font-bold text-[#121318] hover:text-[#2563eb] sm:text-sm"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-zinc-900/15 bg-[#f6f4ee] px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#121318] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">{t.contact.copiedEmail}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.contact.copyEmail}</span>
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={CONTACT.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-xl border border-zinc-900/12 bg-white p-4 shadow-2xs transition-colors hover:border-[#2563eb]/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2563eb]/25 bg-[#2563eb]/10 text-[#2563eb]">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
                  {t.contact.linkedinLabel}
                </div>
                <div className="mt-0.5 truncate font-mono text-xs font-bold text-[#121318] sm:text-sm">
                  linkedin.com/in/zakaria-bendida-doukara
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-3.5 rounded-xl border border-zinc-900/10 bg-[#faf9f5] p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
                  {t.contact.locationLabel}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#121318]">
                  {t.contact.locationValue}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Inquiry Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="cad-corner-ticks rounded-2xl border border-zinc-900/12 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(18,19,24,0.14)] lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-zinc-900/10 pb-3">
              <h3 className="font-display text-xl font-bold text-[#121318]">
                {t.contact.form.title}
              </h3>
              <span className="font-mono text-[10px] font-bold tracking-widest text-[#ff5a1f]">
                MSG // DIRECT
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase">
                  {t.contact.form.nameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.form.namePlaceholder}
                  className="w-full rounded-lg border border-zinc-900/15 bg-[#faf9f5] px-3.5 py-2.5 text-sm text-[#121318] placeholder-zinc-400 outline-none focus:border-[#ff5a1f] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase">
                  {t.contact.form.orgLabel}
                </label>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={t.contact.form.orgPlaceholder}
                  className="w-full rounded-lg border border-zinc-900/15 bg-[#faf9f5] px-3.5 py-2.5 text-sm text-[#121318] placeholder-zinc-400 outline-none focus:border-[#ff5a1f] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase">
                {t.contact.form.typeLabel}
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {t.contact.form.types.map((label, idx) => {
                  const active = idx === inquiryType;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setInquiryType(idx)}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-left font-mono text-[11px] font-semibold transition-colors ${
                        active
                          ? "border-[#ff5a1f] bg-[#ff5a1f] text-white shadow-sm"
                          : "border-zinc-900/10 bg-[#faf9f5] text-zinc-600 hover:border-zinc-900/25 hover:text-[#121318]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase">
                {t.contact.form.msgLabel}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.form.msgPlaceholder}
                className="w-full resize-none rounded-lg border border-zinc-900/15 bg-[#faf9f5] px-3.5 py-2.5 text-sm text-[#121318] placeholder-zinc-400 outline-none focus:border-[#ff5a1f] focus:bg-white"
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappComposedHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff5a1f] px-4 py-3 font-mono text-xs font-bold tracking-wider text-white uppercase shadow-[0_12px_26px_-10px_rgba(255,90,31,0.55)] transition-colors hover:bg-[#ea480f]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.form.sendWhatsapp}</span>
              </a>
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#121318] px-4 py-3 font-mono text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-zinc-800"
              >
                <Mail className="h-4 w-4" />
                <span>{t.contact.form.sendEmail}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
