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

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const groups = root.querySelectorAll<HTMLElement>("[data-stagger-group]");
    if (prefersReduced) {
      groups.forEach((g) => {
        gsap.set(g.querySelectorAll("[data-stagger-item]"), {
          opacity: 1,
          y: 0,
        });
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
            duration: 0.75,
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
      className="relative bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div
          data-stagger-group
          className="max-w-3xl border-b border-[var(--border)] pb-10"
        >
          <p
            data-stagger-item
            className="mb-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase"
          >
            {t.contact.eyebrow}
          </p>
          <MaskedTextReveal
            as="h2"
            lines={[t.contact.title]}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[var(--ink)]"
          />
          <p
            data-stagger-item
            className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]"
          >
            {t.contact.subtitle}
          </p>
        </div>

        <div data-stagger-group className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Direct contact tiles */}
          <div data-stagger-item className="min-w-0 space-y-3 lg:col-span-5">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-emerald-500/35 bg-emerald-500/[0.08] p-4 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/60"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-600 uppercase">
                    {t.contact.whatsappLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink)]">
                    {CONTACT.phoneDisplay}
                  </div>
                </div>
              </div>
              <Send className="h-4 w-4 text-emerald-500 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#FF4F17]/60"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF4F17]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.phoneLabel}
                </div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink)]">
                  {CONTACT.phoneDisplay}
                </div>
              </div>
            </a>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-sm backdrop-blur-sm sm:flex-nowrap">
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--elevated)] text-[var(--ink)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-0.5 block truncate font-mono text-[11px] font-semibold text-[var(--ink)] hover:text-[#FF4F17] sm:text-sm"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--elevated)] px-3 py-1.5 font-mono text-[10px] font-semibold text-[var(--ink)] uppercase transition-colors hover:border-[#FF4F17] hover:text-[#FF4F17]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-500">
                      {t.contact.copiedEmail}
                    </span>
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
              className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#FF4F17]/60"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--elevated)] text-[var(--ink)]">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.linkedinLabel}
                </div>
                <div className="mt-0.5 truncate font-mono text-xs font-semibold text-[var(--ink)] sm:text-sm">
                  linkedin.com/in/zakaria-bendida-doukara
                </div>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/80 p-4 backdrop-blur-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF4F17]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.locationLabel}
                </div>
                <div className="mt-0.5 text-sm font-medium text-[var(--ink)]">
                  {t.contact.locationValue}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Composer */}
          <div
            data-stagger-item
            className="cad-corner-ticks min-w-0 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-4">
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                {t.contact.form.title}
              </h3>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#FF4F17] uppercase">
                MSG // DIRECT
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.form.nameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.form.namePlaceholder}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)]/60 outline-none transition-colors focus:border-[#FF4F17]"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.form.orgLabel}
                </label>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={t.contact.form.orgPlaceholder}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)]/60 outline-none transition-colors focus:border-[#FF4F17]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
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
                      className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left font-mono text-[11px] font-semibold uppercase transition-all ${
                        active
                          ? "border-[#FF4F17] bg-[#FF4F17] text-white shadow-sm"
                          : "border-[var(--border)] bg-[var(--elevated)] text-[var(--muted)] hover:border-[#FF4F17]/50 hover:text-[var(--ink)]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                {t.contact.form.msgLabel}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.form.msgPlaceholder}
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)]/60 outline-none transition-colors focus:border-[#FF4F17]"
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappComposedHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF4F17] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_10px_24px_-8px_rgba(255,79,23,0.65)] transition-all hover:scale-[1.02] hover:bg-[#E6420E]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.form.sendWhatsapp}</span>
              </a>
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0D12] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all hover:scale-[1.02] hover:opacity-90"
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
