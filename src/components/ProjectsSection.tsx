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
  "lg:col-span-5 lg:mt-20",
  "lg:col-span-5",
  "lg:col-span-7 lg:mt-20",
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

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rows = root.querySelectorAll<HTMLElement>("[data-project-row]");
    const headerItems = root.querySelectorAll<HTMLElement>("[data-projects-header-stagger]");

    if (prefersReduced) {
      gsap.set(headerItems, { opacity: 1, y: 0 });
      rows.forEach((row) => {
        gsap.set(row.querySelectorAll("[data-project-stagger]"), { opacity: 1, y: 0 });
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
            duration: 0.8,
            stagger: 0.075,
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
      className="relative border-b border-[#1A1D24] bg-[#08090C] py-28 sm:py-36"
    >
      <CursorPreview project={hovered} />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Section Header */}
        <div className="flex flex-col justify-between gap-10 border-b border-[#1A1D24] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p
              data-projects-header-stagger
              className="mb-4 font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase"
            >
              {t.projects.eyebrow}
            </p>
            <MaskedTextReveal
              as="h2"
              lines={[t.projects.title]}
              className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#F5F5F5]"
            />
            <p
              data-projects-header-stagger
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#8A8F9B] sm:text-[15px]"
            >
              {t.projects.subtitle}
            </p>
          </div>

          {/* Crisp 2px Architectural Filter Tabs */}
          <div data-projects-header-stagger className="flex flex-wrap gap-2">
            {filterOptions.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  className={`cursor-pointer rounded-[2px] border px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                    active
                      ? "border-[#F5F5F5] bg-[#F5F5F5] text-[#08090C]"
                      : "border-[#1A1D24] bg-transparent text-[#8A8F9B] hover:border-[#F5F5F5]/40 hover:text-[#F5F5F5]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Grid — GSAP Staggered Line Reveals */}
        <div className="mt-16 grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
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
              <article
                key={project.id}
                data-project-row
                onMouseEnter={() => setHovered(project)}
                onMouseLeave={() => setHovered(null)}
                className={`group flex flex-col ${spanClass}`}
              >
                {/* Clean Swiss Architectural Frame */}
                <div
                  data-project-stagger
                  className="overflow-hidden rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] transition-colors duration-300 group-hover:border-[#D4824E]/50"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[#1A1D24] px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase">
                    <span className="truncate text-[#F5F5F5]">
                      <span className="text-[#D4824E]">{project.code}</span>
                      <span className="mx-2 text-[#1A1D24]">/</span>
                      <span className="text-[#8A8F9B]">{project.assemblyFile}</span>
                    </span>
                    <span className="shrink-0 text-[#8A8F9B]">{project.year}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className={`relative block w-full cursor-pointer overflow-hidden bg-[#0D0F14] text-left ${aspectClass}`}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title[lang]}
                      className="h-full w-full object-cover opacity-92 transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                  </button>
                </div>

                {/* Editorial Metadata */}
                <h3
                  data-project-stagger
                  onClick={() => setSelected(project)}
                  className="mt-6 cursor-pointer font-display text-2xl font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F5F5] transition-colors group-hover:text-[#D4824E] sm:text-[1.85rem]"
                >
                  {project.title[lang]}
                </h3>

                <div data-project-stagger>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.06em] text-[#8A8F9B] uppercase">
                    {project.subtitle[lang]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#8A8F9B]">
                    {project.summary[lang]}
                  </p>
                </div>

                {/* Crisp 1px Hairline Spec Row */}
                <div
                  data-project-stagger
                  className="mt-6 grid grid-cols-3 divide-x divide-[#1A1D24] border-y border-[#1A1D24] py-4"
                >
                  <div className="pr-3">
                    <div className="font-mono text-[11px] tracking-[0.12em] text-[#8A8F9B] uppercase">
                      {t.projects.partsLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#F5F5F5]">
                      {project.partsCount}
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="font-mono text-[11px] tracking-[0.12em] text-[#8A8F9B] uppercase">
                      {t.projects.massLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#D4824E]">
                      {project.massOrSize}
                    </div>
                  </div>
                  <div className="pl-3">
                    <div className="font-mono text-[11px] tracking-[0.12em] text-[#8A8F9B] uppercase">
                      {t.projects.standardLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#F5F5F5]">
                      {project.standard}
                    </div>
                  </div>
                </div>

                {/* Crisp 2px Architectural Actions */}
                <div data-project-stagger className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#F5F5F5] bg-[#F5F5F5] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:border-[#D4824E] hover:bg-[#D4824E]"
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
                      className="inline-flex items-center gap-2 rounded-[2px] border border-[#1A1D24] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#C8CED6] uppercase transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#D4824E]" />
                      <span>{t.projects.drawingBtn}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Split Compare Slider: Assembled ↔ Exploded */}
        <CadCompareSlider />
      </div>

      {/* Inspection Modal with lazy Live 3D tab */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
