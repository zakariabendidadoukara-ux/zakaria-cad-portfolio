"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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

  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.08] bg-[#080808] py-24 sm:py-32"
    >
      <CursorPreview project={hovered} />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.24em] text-[#D4824E] uppercase">
              {t.projects.eyebrow}
            </p>
            <MaskedTextReveal
              as="h2"
              lines={[t.projects.title]}
              className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F5F5F5]"
            />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#8E9099] sm:text-[15px]">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Minimal Hairline Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-all ${
                    active
                      ? "border-[#F5F5F5] bg-[#F5F5F5] text-[#080808]"
                      : "border-white/[0.1] bg-transparent text-[#8E9099] hover:border-white/30 hover:text-[#F5F5F5]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Grid */}
        <div className="mt-16 grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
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
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: "easeOut" }}
                onMouseEnter={() => setHovered(project)}
                onMouseLeave={() => setHovered(null)}
                className={`group flex flex-col ${spanClass}`}
              >
                {/* Clean Dark Matte Image Frame */}
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className={`relative block w-full cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#0E0E10] text-left transition-colors duration-500 group-hover:border-[#D4824E]/40 ${aspectClass}`}
                >
                  <img
                    src={project.coverImage}
                    alt={project.title[lang]}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-[#080808]/10 to-transparent" />

                  {/* Minimal corner telemetry */}
                  <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/[0.12] bg-[#080808]/75 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#F5F5F5]/90 backdrop-blur-md">
                      {project.assemblyFile}
                    </span>
                    <span className="rounded-full border border-[#D4824E]/35 bg-[#080808]/75 px-2.5 py-1 font-mono text-[9px] font-medium tracking-[0.14em] text-[#D4824E] uppercase backdrop-blur-md">
                      {project.displayMode}
                    </span>
                  </div>

                  {/* Subtle inspect arrow bottom-right */}
                  <div className="pointer-events-none absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#080808]/80 text-[#F5F5F5] backdrop-blur-md transition-all duration-300 group-hover:border-[#D4824E] group-hover:bg-[#D4824E] group-hover:text-[#080808]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>

                {/* Editorial Metadata */}
                <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#D4824E]">
                      {project.code}
                    </span>
                    <span className="h-px w-5 bg-white/15" />
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#8E9099] uppercase">
                      {project.statusTag}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#8E9099]">
                    {project.year}
                  </span>
                </div>

                <h3
                  onClick={() => setSelected(project)}
                  className="mt-4 cursor-pointer font-display text-2xl font-medium tracking-[-0.025em] text-[#F5F5F5] transition-colors group-hover:text-[#D4824E] sm:text-[1.7rem]"
                >
                  {project.title[lang]}
                </h3>

                <p className="mt-1.5 font-mono text-[11px] tracking-[0.06em] text-[#C8CED6]/75">
                  {project.subtitle[lang]}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#8E9099]">
                  {project.summary[lang]}
                </p>

                {/* Hairline Spec Row */}
                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-white/[0.08] py-3.5">
                  <div>
                    <div className="font-mono text-[9px] tracking-[0.18em] text-[#8E9099] uppercase">
                      {t.projects.partsLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#F5F5F5]">
                      {project.partsCount}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] tracking-[0.18em] text-[#8E9099] uppercase">
                      {t.projects.massLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#D4824E]">
                      {project.massOrSize}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] tracking-[0.18em] text-[#8E9099] uppercase">
                      {t.projects.standardLabel}
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#F5F5F5]">
                      {project.standard}
                    </div>
                  </div>
                </div>

                {/* Understated Action Row */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#080808] uppercase transition-colors hover:bg-[#D4824E]"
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-4 py-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[#C8CED6] uppercase transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#D4824E]" />
                      <span>{t.projects.drawingBtn}</span>
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Split Compare Slider: Assembled ↔ Exploded */}
        <CadCompareSlider />
      </div>

      {/* Clean Dark Matte Inspection Modal with lazy Live 3D tab */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
