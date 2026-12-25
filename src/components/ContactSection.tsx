"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
import { MaskedTextReveal } from "./MaskedTextReveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ContactSection() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [inquiryType, setInquiryType] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const groups = root.querySelectorAll<HTMLElement>("[data-stagger-group]");
    if (prefersReduced) {
      groups.forEach((g) => {
        gsap.set(g.querySelectorAll("[data-stagger-item]"), { opacity: 1, y: 0 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [lang]);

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
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#08090C] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div data-stagger-group className="max-w-3xl border-b border-[#1A1D24] pb-12">
          <p
            data-stagger-item
            className="mb-4 font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase"
          >
            {t.contact.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.contact.title]}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#F5F5F5]"
          />
          <p
            data-stagger-item
            className="mt-6 max-w-2xl text-sm leading-relaxed text-[#8A8F9B] sm:text-[15px]"
          >
            {t.contact.subtitle}
          </p>
        </div>

        <div data-stagger-group className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Direct contact cells */}
          <div data-stagger-item className="space-y-3 lg:col-span-5">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-[2px] border border-emerald-500/35 bg-emerald-500/[0.06] p-4 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/[0.1]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] bg-emerald-500/20 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-emerald-400 uppercase">
                    {t.contact.whatsappLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-medium text-[#F5F5F5]">
                    {CONTACT.phoneDisplay}
                  </div>
                </div>
              </div>
              <Send className="h-4 w-4 text-emerald-400 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-3.5 rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-4 transition-colors hover:border-[#D4824E]/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#D4824E]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                  {t.contact.phoneLabel}
                </div>
                <div className="mt-0.5 font-mono text-sm font-medium text-[#F5F5F5]">
                  {CONTACT.phoneDisplay}
                </div>
              </div>
            </a>

            <div className="flex items-center justify-between gap-2 rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-4">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#C8CED6]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-0.5 block truncate font-mono text-xs font-medium text-[#F5F5F5] hover:text-[#D4824E] sm:text-sm"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#1A1D24] bg-[#08090C] px-3 py-1.5 font-mono text-[11px] font-medium text-[#C8CED6] uppercase transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">{t.contact.copiedEmail}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.contact.copyEmail}</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={CONTACT.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-4 transition-colors hover:border-[#D4824E]/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#C8CED6]">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                  {t.contact.linkedinLabel}
                </div>
                <div className="mt-0.5 truncate font-mono text-xs font-medium text-[#F5F5F5] sm:text-sm">
                  linkedin.com/in/zakaria-bendida-doukara
                </div>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-[2px] border border-[#1A1D24] bg-[#0A0C10] p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#D4824E]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                  {t.contact.locationLabel}
                </div>
                <div className="mt-0.5 text-sm text-[#F5F5F5]">
                  {t.contact.locationValue}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Composer */}
          <div
            data-stagger-item
            className="cad-corner-ticks rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#1A1D24] pb-4">
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#F5F5F5]">
                {t.contact.form.title}
              </h3>
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4824E] uppercase">
                MSG // DIRECT
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                  {t.contact.form.nameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.form.namePlaceholder}
                  className="w-full rounded-[2px] border border-[#1A1D24] bg-[#08090C] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#8A8F9B]/50 outline-none transition-colors focus:border-[#D4824E]"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                  {t.contact.form.orgLabel}
                </label>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={t.contact.form.orgPlaceholder}
                  className="w-full rounded-[2px] border border-[#1A1D24] bg-[#08090C] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#8A8F9B]/50 outline-none transition-colors focus:border-[#D4824E]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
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
                      className={`cursor-pointer rounded-[2px] border px-3.5 py-2.5 text-left font-mono text-[11px] font-medium uppercase transition-colors ${
                        active
                          ? "border-[#D4824E] bg-[#D4824E] text-[#08090C]"
                          : "border-[#1A1D24] bg-[#08090C] text-[#8A8F9B] hover:border-[#F5F5F5]/30 hover:text-[#F5F5F5]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A8F9B] uppercase">
                {t.contact.form.msgLabel}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.form.msgPlaceholder}
                className="w-full resize-none rounded-[2px] border border-[#1A1D24] bg-[#08090C] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#8A8F9B]/50 outline-none transition-colors focus:border-[#D4824E]"
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappComposedHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#D4824E] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:bg-[#E5935F]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.form.sendWhatsapp}</span>
              </a>
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#F5F5F5] bg-[#F5F5F5] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:bg-white"
              >
                <Mail className="h-4 w-4" />
                <span>{t.contact.form.sendEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
