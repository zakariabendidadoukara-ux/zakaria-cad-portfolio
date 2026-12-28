"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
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
      // Clipboard fallback ignored
    }
  };

  const selectedType =
    t.contact.form.types[inquiryType] ?? t.contact.form.types[0];

  const composedBody = [
    selectedType,
    name ? `Name: ${name}` : "",
    org ? `Company: ${org}` : "",
    "",
    message || "(Please include your project details)",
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
      className="mx-auto max-w-[1440px] bg-transparent xl:px-7"
    >
      <div className="grid grid-cols-1 border-x border-[var(--border)] lg:grid-cols-12">
        {/* Left Column — Editorial Invitation & Clean Contact Ledger */}
        <div className="border-b border-[var(--border)] px-4 py-12 sm:px-6 sm:py-16 lg:col-span-5 lg:border-r lg:border-b-0 lg:px-8">
          <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,3.9vw,3.4rem)] font-normal leading-[1.03] tracking-[-0.02em] italic text-[var(--ink)]">
            {t.contact.invitation}
          </h2>
          <p className="mt-4 max-w-md text-[14px] leading-[1.68] text-[var(--muted)]">
            {t.contact.subtitle}
          </p>

          {/* Hairline Contact Table */}
          <dl className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
              <div className="min-w-0 flex-1">
                <dt className="font-mono text-[9px] tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.emailLabel}
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="block truncate font-mono text-[12px] font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[9.5px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">
                      {t.contact.copiedEmail}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>{t.contact.copyEmail}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 py-3.5">
              <div>
                <dt className="font-mono text-[9px] tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.whatsappLabel}
                </dt>
                <dd className="mt-0.5 font-mono text-[12px] font-medium text-[var(--ink)]">
                  {CONTACT.phoneDisplay}
                </dd>
              </div>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[var(--accent)] uppercase hover:underline"
              >
                <span>Open</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="flex items-center justify-between gap-2 py-3.5">
              <div className="min-w-0">
                <dt className="font-mono text-[9px] tracking-[0.14em] text-[var(--muted)] uppercase">
                  {t.contact.linkedinLabel}
                </dt>
                <dd className="mt-0.5 truncate font-mono text-[12px] font-medium text-[var(--ink)]">
                  in/zakaria-bendida-doukara
                </dd>
              </div>
              <a
                href={CONTACT.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-medium text-[var(--accent)] uppercase hover:underline"
              >
                <span>Profile</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="py-3.5">
              <dt className="font-mono text-[9px] tracking-[0.14em] text-[var(--muted)] uppercase">
                {t.contact.locationLabel}
              </dt>
              <dd className="mt-0.5 text-[13px] text-[var(--ink)]">
                {t.contact.locationValue}
              </dd>
            </div>

            <div className="py-3.5">
              <dt className="font-mono text-[9px] tracking-[0.14em] text-[var(--muted)] uppercase">
                {t.contact.availabilityLabel}
              </dt>
              <dd className="mt-0.5 text-[13px] text-[var(--ink)]">
                {t.contact.availabilityValue}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column — Minimal Requisition Sheet (Bottom-Bordered Inputs) */}
        <div className="bg-[var(--surface)] px-4 py-12 sm:px-6 sm:py-16 lg:col-span-7 lg:px-10">
          <div className="mb-8 flex items-baseline justify-between border-b border-[var(--border)] pb-4">
            <h3 className="text-lg font-medium tracking-[-0.015em] text-[var(--ink)]">
              {t.contact.form.title}
            </h3>
            <span className="font-mono text-[9.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
              Form · ISO A4
            </span>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[9.5px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase">
                {t.contact.form.nameLabel}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.form.namePlaceholder}
                className="mt-2 w-full border-0 border-b border-[var(--border)] bg-transparent pb-2 text-[14px] text-[var(--ink)] placeholder-[var(--muted)]/55 outline-none transition-colors focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block font-mono text-[9.5px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase">
                {t.contact.form.orgLabel}
              </label>
              <input
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder={t.contact.form.orgPlaceholder}
                className="mt-2 w-full border-0 border-b border-[var(--border)] bg-transparent pb-2 text-[14px] text-[var(--ink)] placeholder-[var(--muted)]/55 outline-none transition-colors focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div className="mt-8">
            <label className="mb-3 block font-mono text-[9.5px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase">
              {t.contact.form.typeLabel}
            </label>
            <div className="grid grid-cols-1 border border-[var(--border)] bg-[var(--bg)] sm:grid-cols-2">
              {t.contact.form.types.map((label, idx) => {
                const active = idx === inquiryType;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setInquiryType(idx)}
                    className={`cursor-pointer border-b border-[var(--border)] px-3.5 py-2.5 text-left font-mono text-[10.5px] transition-colors last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(2)]:border-b-0 ${
                      active
                        ? "bg-[var(--ink)] text-[var(--bg)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="mr-2 opacity-60">0{idx + 1}</span>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <label className="block font-mono text-[9.5px] font-medium tracking-[0.12em] text-[var(--muted)] uppercase">
              {t.contact.form.msgLabel}
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.form.msgPlaceholder}
              className="mt-2 w-full resize-none border-0 border-b border-[var(--border)] bg-transparent pb-2 text-[14px] leading-relaxed text-[var(--ink)] placeholder-[var(--muted)]/55 outline-none transition-colors focus:border-[var(--accent)]"
            />
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-5 py-3 font-mono text-[10.5px] font-medium tracking-[0.1em] text-[var(--bg)] uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <span>{t.contact.form.sendEmail}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={whatsappComposedHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--bg)] px-5 py-3 font-mono text-[10.5px] font-medium tracking-[0.1em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{t.contact.form.sendWhatsapp}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
