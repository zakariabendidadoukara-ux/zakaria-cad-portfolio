"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Box, FileText } from "lucide-react";
import {
  CAD_PROJECTS,
  type CadProject,
  type ProjectCategory,
} from "@/data/projects";
import { useLanguage } from "./LanguageContext";
import { CadViewportFrame } from "./CadViewportFrame";
import { CadCompareSlider } from "./CadCompareSlider";
import { ProjectModal } from "./ProjectModal";

type FilterValue = "all" | ProjectCategory;

interface ProjectsSectionProps {
  onLoadInStudio?: (projectId: string) => void;
}

export function ProjectsSection({ onLoadInStudio }: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<CadProject | null>(null);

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
      className="relative border-b border-zinc-900/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#ff5a1f] uppercase">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121318] sm:text-4xl">
              {t.projects.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Vibrant Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  className={`relative cursor-pointer rounded-md border px-3.5 py-2 font-mono text-[11px] font-bold tracking-wide transition-all ${
                    active
                      ? "border-[#ff5a1f] bg-[#ff5a1f] text-white shadow-[0_8px_20px_-8px_rgba(255,90,31,0.55)]"
                      : "border-zinc-900/12 bg-white text-zinc-600 hover:border-zinc-900/30 hover:text-[#121318]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project cards grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-zinc-900/12 bg-white p-4 shadow-[0_20px_50px_-28px_rgba(18,19,24,0.16)] transition-colors hover:border-[#ff5a1f]/45 sm:p-5"
            >
              {/* CAD Viewport Media */}
              <CadViewportFrame
                filename={project.assemblyFile}
                modeBadge={project.displayMode}
                imageSrc={project.coverImage}
                imageAlt={project.title[lang]}
                videoSrc={project.coverVideo}
                hudRight={project.standard}
                aspectClass="aspect-[16/10]"
                onClick={() => setSelected(project)}
              />

              {/* Header */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold tracking-widest text-[#ff5a1f]">
                  {project.code} · {project.statusTag}
                </span>
                <span className="rounded-md border border-zinc-900/10 bg-[#f4f2ec] px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-600">
                  {project.year}
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#121318] sm:text-2xl">
                {project.title[lang]}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#2563eb]">
                {project.subtitle[lang]}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {project.summary[lang]}
              </p>

              {/* Telemetry metrics bar */}
              <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg border border-zinc-900/[0.08] bg-[#f4f2ec] p-3 sm:gap-2">
                <div>
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                    {t.projects.partsLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] font-bold leading-snug text-[#121318] sm:text-xs">
                    {project.partsCount}
                  </div>
                </div>
                <div className="border-x border-zinc-900/10 px-2">
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                    {t.projects.massLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] font-bold leading-snug text-[#ff5a1f] sm:text-xs">
                    {project.massOrSize}
                  </div>
                </div>
                <div className="pl-1">
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                    {t.projects.standardLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] font-bold leading-snug text-[#121318] sm:text-xs">
                    {project.standard}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-900/10 bg-[#faf9f5] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Card footer actions */}
              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#121318] px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#ff5a1f]"
                >
                  <span>{t.projects.inspectBtn}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>

                {onLoadInStudio && (
                  <button
                    type="button"
                    onClick={() => onLoadInStudio(project.id)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#ff5a1f]/40 bg-[#ff5a1f]/[0.08] px-3.5 py-2.5 font-mono text-xs font-bold text-[#d9410d] transition-colors hover:bg-[#ff5a1f]/15"
                  >
                    <Box className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.workstation.inspector.loadInStudio}</span>
                  </button>
                )}

                {project.drawingPdfUrl && (
                  <a
                    href={project.drawingPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-900/15 bg-white px-3.5 py-2.5 font-mono text-xs font-semibold text-[#121318] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0 text-[#2563eb]" />
                    <span>{t.projects.drawingBtn}</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive Split Compare Slider: Assembled ↔ Exploded */}
        <CadCompareSlider />
      </div>

      {/* Interactive Engineering Dossier Modal */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
