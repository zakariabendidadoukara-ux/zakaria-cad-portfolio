"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, FileText } from "lucide-react";
import {
  CAD_PROJECTS,
  type CadProject,
  type ProjectCategory,
} from "@/data/projects";
import { useLanguage } from "./LanguageContext";
import { MaskedTextReveal } from "./MaskedTextReveal";
import { CursorPreview } from "./CursorPreview";
import { CadCompareSlider } from "./CadCompareSlider";
import { ProjectModal } from "./ProjectModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type FilterValue = "all" | ProjectCategory;

interface ProjectsSectionProps {
  onLoadInStudio?: (projectId: string) => void;
}

const EDITORIAL_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-16",
  "lg:col-span-5",
  "lg:col-span-7 lg:mt-16",
];

export function ProjectsSection({ onLoadInStudio }: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<CadProject | null>(null);
  const [hovered, setHovered] = useState<CadProject | null>(null);

  const filterOptions: { value: FilterValue; label: string }[] = [
    { value: "all", label: t.projects.filters.all },
    { value: "robotics", label: t.projects.filters.robotics },
    { value: "sheet-metal", label: t.projects.filters.sheetMetal },
    { value: "thermal", label: t.projects.filters.thermal },
  ];

  const visibleProjects =
    filter === "all"
      ? CAD_PROJECTS
      : CAD_PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const rows = root.querySelectorAll<HTMLElement>("[data-project-row]");
    const headerItems = root.querySelectorAll<HTMLElement>(
      "[data-projects-header-stagger]"
    );

    if (prefersReduced) {
      gsap.set(headerItems, { opacity: 1, y: 0 });
      rows.forEach((row) => {
        gsap.set(row.querySelectorAll("[data-project-stagger]"), {
          opacity: 1,
          y: 0,
        });
      });
      return;
    }

    const ctx = gsap.context(() => {
      if (headerItems.length > 0) {
        gsap.fromTo(
          headerItems,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: root,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      rows.forEach((row) => {
        const items = row.querySelectorAll<HTMLElement>("[data-project-stagger]");
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: row,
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
      className="relative bg-transparent py-24 sm:py-32"
    >
      <CursorPreview project={hovered} />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p
              data-projects-header-stagger
              className="mb-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase"
            >
              {t.projects.eyebrow}
            </p>
            <MaskedTextReveal
              as="h2"
              lines={[t.projects.title]}
              className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[var(--ink)]"
            />
            <p
              data-projects-header-stagger
              className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]"
            >
              {t.projects.subtitle}
            </p>
          </div>

          {/* Animated Framer Motion Filter Pill Bar */}
          <div
            data-projects-header-stagger
            className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 p-1 shadow-sm backdrop-blur-md"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  className={`relative z-10 cursor-pointer rounded-full px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    active
                      ? "text-white"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 430, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#FF4F17]"
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Card Grid */}
        <div className="mt-14 grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-9 lg:gap-y-16">
          {visibleProjects.map((project, idx) => {
            const spanClass =
              filter === "all"
                ? EDITORIAL_SPANS[idx % EDITORIAL_SPANS.length]
                : "lg:col-span-6";
            const aspectClass =
              filter === "all" && (idx === 0 || idx === 3)
                ? "aspect-[16/10]"
                : "aspect-[4/3]";

            return (
              <motion.article
                key={project.id}
                data-project-row
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                onMouseEnter={() => setHovered(project)}
                onMouseLeave={() => setHovered(null)}
                className={`group flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm transition-colors hover:border-[#FF4F17]/50 sm:p-6 ${spanClass}`}
              >
                {/* Frame */}
                <div
                  data-project-stagger
                  className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)]/70 px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] uppercase">
                    <span className="truncate text-[var(--ink)]">
                      <span className="font-bold text-[#FF4F17]">{project.code}</span>
                      <span className="mx-2 text-[var(--border)]">/</span>
                      <span className="text-[var(--muted)]">{project.assemblyFile}</span>
                    </span>
                    <span className="shrink-0 text-[var(--muted)]">{project.year}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className={`relative block w-full cursor-pointer overflow-hidden bg-[var(--elevated)] text-left ${aspectClass}`}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title[lang]}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                </div>

                {/* Metadata */}
                <h3
                  data-project-stagger
                  onClick={() => setSelected(project)}
                  className="mt-6 cursor-pointer font-display text-2xl font-bold leading-[1.02] tracking-[-0.03em] text-[var(--ink)] transition-colors group-hover:text-[#FF4F17] sm:text-[1.8rem]"
                >
                  {project.title[lang]}
                </h3>

                <div data-project-stagger>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.06em] text-[var(--muted)] uppercase">
                    {project.subtitle[lang]}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--muted)]">
                    {project.summary[lang]}
                  </p>
                </div>

                {/* Spec Strip */}
                <div
                  data-project-stagger
                  className="mt-6 grid grid-cols-3 divide-x divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/65 py-3.5"
                >
                  <div className="px-3.5">
                    <div className="font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase">
                      {t.projects.partsLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[var(--ink)]">
                      {project.partsCount}
                    </div>
                  </div>
                  <div className="px-3.5">
                    <div className="font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase">
                      {t.projects.massLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[#FF4F17]">
                      {project.massOrSize}
                    </div>
                  </div>
                  <div className="px-3.5">
                    <div className="font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase">
                      {t.projects.standardLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[var(--ink)]">
                      {project.standard}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div data-project-stagger className="mt-6 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B0D12] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all hover:scale-[1.03] hover:bg-[#FF4F17]"
                  >
                    <span>{t.projects.inspectBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {onLoadInStudio && (
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="sr-only"
                    >
                      Open
                    </button>
                  )}

                  {project.drawingPdfUrl && (
                    <a
                      href={project.drawingPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase transition-colors hover:border-[#FF4F17] hover:text-[#FF4F17]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#FF4F17]" />
                      <span>{t.projects.drawingBtn}</span>
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Split Compare Slider */}
        <CadCompareSlider />
      </div>

      {/* Inspection Modal with lazy Live 3D tab */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
