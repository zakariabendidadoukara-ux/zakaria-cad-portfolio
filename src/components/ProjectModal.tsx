"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  MessageCircle,
  Play,
  X,
} from "lucide-react";
import { CONTACT } from "@/data/i18n";
import type { CadProject } from "@/data/projects";
import { useLanguage } from "./LanguageContext";

interface ProjectModalProps {
  project: CadProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setZoomed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      } else if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % project.media.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + project.media.length) % project.media.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, zoomed]);

  const activeMedia = project ? project.media[activeIndex] ?? project.media[0] : null;
  const waMessage = project
    ? encodeURIComponent(
        `Hello Zakaria, I reviewed your SolidWorks project "${project.title.en}" (${project.assemblyFile}) and would like to discuss a similar opportunity.`
      )
    : "";

  return (
    <AnimatePresence>
      {project && activeMedia && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/55 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-900/15 bg-white shadow-[0_32px_90px_rgba(18,19,24,0.3)]"
          >
            {/* Header chrome */}
            <div className="flex shrink-0 items-center justify-between border-b border-zinc-900/10 bg-[#faf9f5] px-4 py-3.5 sm:px-6">
              <div className="min-w-0 pr-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold tracking-widest text-[#ff5a1f] uppercase">
                  <span>{project.code}</span>
                  <span className="text-zinc-400">/</span>
                  <span className="text-zinc-600">
                    {t.projects.modal.assemblyLabel}: {project.assemblyFile}
                  </span>
                </div>
                <h3 className="mt-1 truncate font-display text-lg font-bold text-[#121318] sm:text-xl">
                  {project.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-900/15 bg-white text-zinc-700 transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
              {/* Main Media Viewer */}
              <div className="overflow-hidden rounded-xl border border-zinc-900/12 bg-[#e6eaf0]">
                <div className="relative aspect-[16/9] w-full">
                  {activeMedia.type === "video" ? (
                    <video
                      key={activeMedia.src}
                      src={activeMedia.src}
                      poster={activeMedia.poster}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full bg-[#e6eaf0] object-contain"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setZoomed(true)}
                      className="group relative h-full w-full cursor-zoom-in"
                    >
                      <img
                        src={activeMedia.src}
                        alt={activeMedia.caption[lang]}
                        className="h-full w-full bg-[#e6eaf0] object-contain"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-zinc-900/15 bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#121318] shadow-xs">
                        <Maximize2 className="h-3 w-3 text-[#ff5a1f]" />
                        {t.projects.modal.zoomHint}
                      </span>
                    </button>
                  )}

                  {/* Prev / Next arrows */}
                  {project.media.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous media"
                        onClick={() =>
                          setActiveIndex(
                            (i) => (i - 1 + project.media.length) % project.media.length
                          )
                        }
                        className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-zinc-900/15 bg-white/90 text-[#121318] shadow-md backdrop-blur-sm transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next media"
                        onClick={() =>
                          setActiveIndex((i) => (i + 1) % project.media.length)
                        }
                        className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-zinc-900/15 bg-white/90 text-[#121318] shadow-md backdrop-blur-sm transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-900/10 bg-[#faf9f5] px-3.5 py-2.5">
                  <span className="text-xs text-zinc-700">
                    {activeMedia.caption[lang]}
                  </span>
                  <span className="shrink-0 rounded-md border border-[#ff5a1f]/30 bg-[#ff5a1f]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#d9410d]">
                    {activeMedia.badge[lang]}
                  </span>
                </div>
              </div>

              {/* Media Switcher Pills */}
              <div className="mt-3 flex flex-wrap gap-2">
                {project.media.map((m, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={`${m.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        active
                          ? "border-[#ff5a1f] bg-[#ff5a1f] text-white"
                          : "border-zinc-900/12 bg-[#faf9f5] text-zinc-700 hover:border-zinc-900/30"
                      }`}
                    >
                      {m.type === "video" && (
                        <Play className={`h-3 w-3 ${active ? "fill-white text-white" : "fill-[#ff5a1f] text-[#ff5a1f]"}`} />
                      )}
                      <span>
                        {m.type === "video"
                          ? t.projects.modal.mediaTabVideo
                          : m.badge[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Engineering Dossier Details */}
              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <div>
                    <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#ff5a1f] uppercase">
                      {t.projects.modal.challengeTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                      {project.challenge[lang]}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#ff5a1f] uppercase">
                      {t.projects.modal.dfmTitle}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {project.dfmHighlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-800"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spec Table + Deliverables */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-xl border border-zinc-900/10 bg-[#faf9f5] p-4">
                    <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#2563eb] uppercase">
                      {t.projects.modal.specsTitle}
                    </h4>
                    <dl className="mt-3 divide-y divide-zinc-900/10">
                      {project.specs.map((spec) => (
                        <div
                          key={spec.label.en}
                          className="flex items-center justify-between gap-3 py-2 text-xs"
                        >
                          <dt className="text-zinc-600">{spec.label[lang]}</dt>
                          <dd className="text-right font-mono font-bold text-[#121318]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="rounded-xl border border-zinc-900/10 bg-[#faf9f5] p-4">
                    <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#ff5a1f] uppercase">
                      {t.projects.modal.deliverablesTitle}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 font-mono text-[11px] text-zinc-700">
                      {project.deliverables[lang].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5a1f]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2.5">
                    {project.drawingPdfUrl && (
                      <a
                        href={project.drawingPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#121318] px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#ff5a1f]"
                      >
                        <FileText className="h-4 w-4" />
                        <span>{t.projects.modal.openDrawing}</span>
                      </a>
                    )}
                    <a
                      href={`${CONTACT.whatsappHref}?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{t.projects.modal.whatsappSimilar}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Fullscreen image zoom lightbox */}
          <AnimatePresence>
            {zoomed && activeMedia.type === "image" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed(false);
                }}
                className="fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-zinc-950/90 p-4"
              >
                <img
                  src={activeMedia.src}
                  alt={activeMedia.caption[lang]}
                  className="max-h-[92vh] max-w-[94vw] rounded-lg bg-[#e6eaf0] object-contain shadow-2xl"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomed(false);
                  }}
                  aria-label="Close zoom"
                  className="fixed top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#121318] shadow-lg"
                >
                  <X className="h-5 w-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
