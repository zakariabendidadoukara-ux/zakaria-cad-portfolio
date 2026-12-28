"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, FileText } from "lucide-react";
import {
  CAD_PROJECTS,
  type CadProject,
  type ProjectCategory,
} from "@/data/projects";
import { useLanguage } from "./LanguageContext";
import { CadCompareSlider } from "./CadCompareSlider";
import { ProjectModal } from "./ProjectModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type FilterValue = "all" | ProjectCategory;

const EDITORIAL_SPANS = [
  "lg:col-span-12",
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<CadProject | null>(null);
  const [activePreviewId, setActivePreviewId] = useState<string>(
    CAD_PROJECTS[0].id
  );

  const filterOptions: { value: FilterValue; label: string }[] = [
    { value: "all", label: t.projects.filters.all },
    { value: "cnc", label: t.projects.filters.cnc },
    { value: "robotics", label: t.projects.filters.robotics },
    { value: "sheet-metal", label: t.projects.filters.sheetMetal },
    { value: "thermal", label: t.projects.filters.thermal },
  ];

  const visibleProjects =
    filter === "all"
      ? CAD_PROJECTS
      : CAD_PROJECTS.filter((p) => p.category === filter);

  const previewProject =
    visibleProjects.find((p) => p.id === activePreviewId) ??
    visibleProjects[0] ??
    CAD_PROJECTS[0];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>("[data-plate]").forEach((plate) => {
        gsap.fromTo(
          plate,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: plate,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, root);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [filter, lang]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-b border-[var(--border)] bg-transparent xl:px-7"
    >
      {/* Archive Header + Filter Strip */}
      <div className="flex flex-col justify-between gap-6 border-x border-b border-[var(--border)] px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-end lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase">
            {t.projects.eyebrow}
          </p>
          <h2 className="text-[clamp(2rem,3.8vw,3.3rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[var(--ink)]">
            {t.projects.title}
          </h2>
          <p className="mt-4 max-w-xl text-[14px] leading-[1.65] text-[var(--muted)] sm:text-[15px]">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Crisp Architectural Filter Tabs */}
        <div className="flex flex-wrap border border-[var(--border)] bg-[var(--surface)]">
          {filterOptions.map((opt) => {
            const active = filter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter(opt.value)}
                className={`cursor-pointer border-r border-[var(--border)] px-3.5 py-2 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-colors last:border-r-0 ${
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
      </div>

      {/* LAYER 1 — Interactive Architectural Index Ledger + Sticky Plate Preview */}
      <div className="grid grid-cols-1 border-x border-b border-[var(--border)] lg:grid-cols-12">
        {/* Ledger Table */}
        <div className="divide-y divide-[var(--border)] lg:col-span-7 lg:border-r">
          {/* Table Header */}
          <div className="hidden grid-cols-[46px_1fr_110px_84px] gap-4 bg-[var(--surface)] px-6 py-2.5 font-mono text-[9px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase sm:grid">
            <span>{t.projects.ledgerCols.no}</span>
            <span>{t.projects.ledgerCols.assembly}</span>
            <span>{t.projects.ledgerCols.parts}</span>
            <span className="text-right">{t.projects.ledgerCols.action}</span>
          </div>

          {visibleProjects.map((project, idx) => {
            const isActive = previewProject.id === project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setActivePreviewId(project.id)}
                onFocus={() => setActivePreviewId(project.id)}
                className={`group relative grid grid-cols-1 gap-3 px-4 py-5 transition-colors sm:grid-cols-[46px_1fr_110px_84px] sm:items-center sm:gap-4 sm:px-6 ${
                  isActive ? "bg-[var(--surface)]" : "hover:bg-[var(--surface)]/70"
                }`}
              >
                {/* Active cobalt left rule */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-[2px] transition-opacity ${
                    isActive
                      ? "bg-[var(--accent)] opacity-100"
                      : "bg-[var(--border)] opacity-0"
                  }`}
                />

                <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                  0{idx + 1}
                </span>

                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="cursor-pointer text-left text-[15px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]"
                  >
                    {project.title[lang]}
                  </button>
                  <p className="mt-1 truncate font-mono text-[10px] text-[var(--muted)]">
                    {project.assemblyFile} · {project.standard}
                  </p>
                </div>

                <div className="font-mono text-[11px] text-[var(--muted)] sm:text-[10px]">
                  <span className="text-[var(--ink)]">{project.partsCount}</span>
                  <span className="block text-[9.5px]">{project.massOrSize}</span>
                </div>

                <div className="flex items-center gap-3 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="ledger-link inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Framed Plate Preview */}
        <div className="hidden bg-[var(--elevated)]/65 p-6 lg:col-span-5 lg:block">
          <div className="sticky top-[76px] border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-3.5 py-2 font-mono text-[9.5px] tracking-[0.1em] text-[var(--muted)] uppercase">
              <span>{t.projects.previewLabel}</span>
              <span className="text-[var(--ink)]">{previewProject.code}</span>
            </div>

            <button
              type="button"
              onClick={() => setSelected(previewProject)}
              className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[var(--elevated)]"
            >
              {previewProject.coverVideo ? (
                <video
                  key={previewProject.coverVideo}
                  src={previewProject.coverVideo}
                  poster={previewProject.coverImage}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  key={previewProject.coverImage}
                  src={previewProject.coverImage}
                  alt={previewProject.title[lang]}
                  className="h-full w-full object-cover"
                />
              )}
            </button>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] px-3.5 py-2.5">
              <span className="truncate font-mono text-[10px] text-[var(--muted)]">
                {previewProject.assemblyFile}
              </span>
              <button
                type="button"
                onClick={() => setSelected(previewProject)}
                className="shrink-0 cursor-pointer font-mono text-[10px] font-medium text-[var(--accent)] uppercase hover:underline"
              >
                {t.projects.inspectBtn} →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LAYER 2 — Asymmetric Large-Format Editorial Plates */}
      <div className="grid grid-cols-1 border-x border-[var(--border)] lg:grid-cols-12">
        {visibleProjects.map((project, idx) => {
          const spanClass =
            filter === "all"
              ? EDITORIAL_SPANS[idx % EDITORIAL_SPANS.length]
              : "lg:col-span-6";
          const isFeatured = filter === "all" && idx === 0;
          const isLeftCol =
            filter === "all" ? idx === 1 || idx === 3 : idx % 2 === 0;
          const aspectClass = isFeatured
            ? "aspect-[16/10]"
            : filter === "all" && (idx === 1 || idx === 4)
              ? "aspect-[16/10]"
              : "aspect-[4/3]";

          return (
            <article
              key={project.id}
              data-plate
              className={`group flex flex-col justify-between border-b border-[var(--border)] bg-[var(--bg)] p-4 sm:p-6 lg:p-8 ${
                isLeftCol ? "lg:border-r" : ""
              } ${spanClass}`}
            >
              {isFeatured ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div className="lg:col-span-7">
                    <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.08em] text-[var(--muted)] uppercase">
                      <span className="truncate">
                        <span className="font-semibold text-[var(--stamp)]">
                          {project.code}
                        </span>
                        <span className="mx-2 text-[var(--border)]">/</span>
                        <span className="text-[var(--ink)]">{project.assemblyFile}</span>
                      </span>
                      <span className="shrink-0">{project.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className={`relative block w-full cursor-pointer overflow-hidden border border-[var(--border)] bg-[#dedede] ${aspectClass}`}
                    >
                      <img
                        src={project.coverImage}
                        alt={project.title[lang]}
                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <span className="inline-block border border-[var(--stamp)]/40 bg-[var(--stamp-soft)] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.12em] text-[var(--stamp)] uppercase">
                        {project.statusTag}
                      </span>
                      <h3
                        onClick={() => setSelected(project)}
                        className="mt-4 cursor-pointer text-[1.65rem] font-medium leading-[1.12] tracking-[-0.025em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-[2.1rem]"
                      >
                        {project.title[lang]}
                      </h3>
                      <p className="mt-2 font-mono text-[11px] text-[var(--muted)]">
                        {project.subtitle[lang]}
                      </p>
                      <p className="mt-4 text-[14px] leading-[1.68] text-[var(--muted)]">
                        {project.summary[lang]}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="grid grid-cols-3 divide-x divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
                        <div className="px-3 py-2.5">
                          <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                            {t.projects.partsLabel}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] font-medium text-[var(--ink)]">
                            {project.partsCount}
                          </div>
                        </div>
                        <div className="px-3 py-2.5">
                          <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                            {t.projects.massLabel}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                            {project.massOrSize}
                          </div>
                        </div>
                        <div className="px-3 py-2.5">
                          <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                            {t.projects.standardLabel}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[11px] font-medium text-[var(--ink)]">
                            {project.standard}
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--bg)] uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                        >
                          <span>{t.projects.inspectBtn}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    {/* Top plate caption rule */}
                    <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.08em] text-[var(--muted)] uppercase">
                      <span className="truncate">
                        <span className="font-semibold text-[var(--stamp)]">
                          {project.code}
                        </span>
                        <span className="mx-2 text-[var(--border)]">/</span>
                        <span className="text-[var(--ink)]">{project.assemblyFile}</span>
                      </span>
                      <span className="shrink-0">{project.year}</span>
                    </div>

                    {/* Hairline Image Frame */}
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className={`relative block w-full cursor-pointer overflow-hidden border border-[var(--border)] bg-[var(--elevated)] ${aspectClass}`}
                    >
                      <img
                        src={project.coverImage}
                        alt={project.title[lang]}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Title & Summary */}
                    <h3
                      onClick={() => setSelected(project)}
                      className="mt-5 cursor-pointer text-[1.45rem] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-[1.7rem]"
                    >
                      {project.title[lang]}
                    </h3>
                    <p className="mt-1.5 font-mono text-[10.5px] text-[var(--muted)]">
                      {project.subtitle[lang]}
                    </p>
                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--muted)]">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <div className="mt-6">
                    {/* 3-Cell Hairline Spec Strip */}
                    <div className="grid grid-cols-3 divide-x divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
                      <div className="px-3 py-2.5">
                        <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                          {t.projects.partsLabel}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] font-medium text-[var(--ink)]">
                          {project.partsCount}
                        </div>
                      </div>
                      <div className="px-3 py-2.5">
                        <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                          {t.projects.massLabel}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                          {project.massOrSize}
                        </div>
                      </div>
                      <div className="px-3 py-2.5">
                        <div className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                          {t.projects.standardLabel}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[11px] font-medium text-[var(--ink)]">
                          {project.standard}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--bg)] uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                      >
                        <span>{t.projects.inspectBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.drawingPdfUrl && (
                        <a
                          href={project.drawingPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <FileText className="h-3.5 w-3.5 text-[var(--stamp)]" />
                          <span>{t.projects.drawingBtn}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>

      {/* Interactive Split Compare Plate */}
      <CadCompareSlider />

      {/* Full Engineering Dossier & Live 3D Modal */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
