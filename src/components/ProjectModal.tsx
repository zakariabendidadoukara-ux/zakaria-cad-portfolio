"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Maximize2,
  MessageCircle,
  Play,
  Sliders,
  X,
} from "lucide-react";
import { CONTACT } from "@/data/i18n";
import type { CadProject } from "@/data/projects";
import { useLanguage } from "./LanguageContext";
import { useSmoothScroll } from "./SmoothScrollProvider";
import type { ShaderMode } from "./CadThreeViewport";

const CadThreeViewport = dynamic(
  () => import("./CadThreeViewport").then((mod) => mod.CadThreeViewport),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#08090C]">
        <div className="h-8 w-8 animate-spin rounded-[2px] border border-[#1A1D24] border-t-[#D4824E]" />
      </div>
    ),
  }
);

interface ProjectModalProps {
  project: CadProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();
  const smoothScroll = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const [show3D, setShow3D] = useState(false);
  const [shaderMode, setShaderMode] = useState<ShaderMode>("metallic");
  const [explode, setExplode] = useState(0);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [zoomed, setZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    setShow3D(false);
    setShaderMode("metallic");
    setExplode(0);
    setHiddenIds([]);
    setZoomed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    smoothScroll.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      } else if (!show3D && e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % project.media.length);
      } else if (!show3D && e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + project.media.length) % project.media.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      smoothScroll.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, zoomed, show3D, smoothScroll]);

  const activeMedia = project ? project.media[activeIndex] ?? project.media[0] : null;
  const waMessage = project
    ? encodeURIComponent(
        `Hello Zakaria, I reviewed your SolidWorks project "${project.title.en}" (${project.assemblyFile}) and would like to discuss a similar opportunity.`
      )
    : "";

  const togglePart = (id: string) => {
    setHiddenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && activeMedia && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-lg sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2px] border border-[#1A1D24] bg-[#08090C] shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
          >
            {/* Header chrome */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#1A1D24] bg-[#0D0F14] px-4 py-4 sm:px-6">
              <div className="min-w-0 pr-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4824E] uppercase">
                  <span>{project.code}</span>
                  <span className="text-[#1A1D24]">/</span>
                  <span className="text-[#8A8F9B]">
                    {t.projects.modal.assemblyLabel}: {project.assemblyFile}
                  </span>
                </div>
                <h3 className="mt-1 truncate font-display text-lg font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-xl">
                  {project.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C] text-[#C8CED6] transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-4 py-5 sm:px-6 sm:py-6" data-lenis-prevent>
              {/* Main Media / Live 3D Viewer */}
              <div className="overflow-hidden rounded-[2px] border border-[#1A1D24] bg-[#0D0F14]">
                {show3D ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1D24] bg-[#08090C] px-3 py-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {(
                          [
                            { id: "metallic", label: t.workstation.shaders.metallic },
                            { id: "wireframe", label: t.workstation.shaders.wireframe },
                            { id: "xray", label: t.workstation.shaders.xray },
                            { id: "fea", label: t.workstation.shaders.fea },
                          ] as { id: ShaderMode; label: string }[]
                        ).map((sh) => (
                          <button
                            key={sh.id}
                            type="button"
                            onClick={() => setShaderMode(sh.id)}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-[2px] px-2.5 py-1 font-mono text-[11px] font-medium uppercase transition-colors ${
                              shaderMode === sh.id
                                ? "bg-[#D4824E] text-[#08090C]"
                                : "text-[#8A8F9B] hover:text-[#F5F5F5]"
                            }`}
                          >
                            {sh.id === "fea" && <Activity className="h-2.5 w-2.5" />}
                            <span>{sh.label}</span>
                          </button>
                        ))}
                      </div>

                      {project.modelKind !== "stl-mesh" && (
                        <div className="flex items-center gap-2.5">
                          <Sliders className="h-3 w-3 text-[#D4824E]" />
                          <span className="font-mono text-[11px] tracking-wider text-[#8A8F9B] uppercase">
                            {t.workstation.controls.explode}
                          </span>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={Math.round(explode * 100)}
                            onChange={(e) => setExplode(Number(e.target.value) / 100)}
                            className="cad-slider w-24 sm:w-32"
                          />
                          <span className="w-9 text-right font-mono text-[11px] text-[#D4824E]">
                            {Math.round(explode * 100)}%
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="relative h-[340px] w-full sm:h-[420px]">
                      <CadThreeViewport
                        modelKind={project.modelKind}
                        stlUrl={project.stlUrl}
                        shaderMode={shaderMode}
                        playing
                        explode={explode}
                        hiddenIds={hiddenIds}
                        hoveredPartId={null}
                        cameraPreset="iso"
                        resetSignal={0}
                        fallbackImage={project.coverImage}
                        fallbackVideo={project.coverVideo}
                        loadingLabel={t.workstation.controls.loadingMesh}
                        orbitHint={t.workstation.controls.orbitHint}
                      />
                    </div>

                    {project.modelKind !== "stl-mesh" && (
                      <div className="flex flex-wrap items-center gap-1.5 border-t border-[#1A1D24] bg-[#08090C] px-3 py-2.5">
                        {project.components.map((comp) => {
                          const hidden = hiddenIds.includes(comp.id);
                          return (
                            <button
                              key={comp.id}
                              type="button"
                              onClick={() => togglePart(comp.id)}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                hidden
                                  ? "border-[#1A1D24] bg-transparent text-[#8A8F9B]/45"
                                  : "border-[#1A1D24] bg-[#0D0F14] text-[#F5F5F5] hover:border-[#D4824E]/50"
                              }`}
                            >
                              {hidden ? (
                                <EyeOff className="h-3 w-3" />
                              ) : (
                                <Eye className="h-3 w-3 text-[#D4824E]" />
                              )}
                              <span>{comp.name[lang]}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="relative aspect-[16/9] w-full bg-[#0D0F14]">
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
                          className="h-full w-full bg-[#0D0F14] object-contain"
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
                            className="h-full w-full bg-[#0D0F14] object-contain"
                          />
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[2px] border border-[#1A1D24] bg-[#08090C]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#F5F5F5]">
                            <Maximize2 className="h-3 w-3 text-[#D4824E]" />
                            {t.projects.modal.zoomHint}
                          </span>
                        </button>
                      )}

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
                            className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C]/90 text-[#F5F5F5] transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next media"
                            onClick={() =>
                              setActiveIndex((i) => (i + 1) % project.media.length)
                            }
                            className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#08090C]/90 text-[#F5F5F5] transition-colors hover:border-[#D4824E] hover:text-[#D4824E]"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1A1D24] bg-[#08090C] px-4 py-2.5">
                      <span className="text-xs text-[#8A8F9B]">
                        {activeMedia.caption[lang]}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.14em] text-[#D4824E] uppercase">
                        {activeMedia.badge[lang]}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Media Switcher Tabs */}
              <div className="mt-3.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShow3D(true)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    show3D
                      ? "border-[#D4824E] bg-[#D4824E] text-[#08090C]"
                      : "border-[#D4824E]/50 bg-[#D4824E]/10 text-[#D4824E] hover:bg-[#D4824E]/20"
                  }`}
                >
                  <Box className="h-3 w-3" />
                  <span>{t.workstation.viewModes.live3d}</span>
                </button>

                {project.media.map((m, idx) => {
                  const active = !show3D && idx === activeIndex;
                  return (
                    <button
                      key={`${m.src}-${idx}`}
                      type="button"
                      onClick={() => {
                        setShow3D(false);
                        setActiveIndex(idx);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-3 py-1.5 font-mono text-[11px] font-medium uppercase transition-colors ${
                        active
                          ? "border-[#F5F5F5] bg-[#F5F5F5] text-[#08090C]"
                          : "border-[#1A1D24] bg-[#0D0F14] text-[#8A8F9B] hover:border-[#F5F5F5]/30 hover:text-[#F5F5F5]"
                      }`}
                    >
                      {m.type === "video" && (
                        <Play
                          className={`h-3 w-3 ${
                            active
                              ? "fill-[#08090C] text-[#08090C]"
                              : "fill-[#D4824E] text-[#D4824E]"
                          }`}
                        />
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
              <div className="mt-8 grid gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase">
                      {t.projects.modal.challengeTitle}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C8CED6]">
                      {project.challenge[lang]}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase">
                      {t.projects.modal.dfmTitle}
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.dfmHighlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#C8CED6]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spec Table + Deliverables */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-4">
                    <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#C8CED6] uppercase">
                      {t.projects.modal.specsTitle}
                    </h4>
                    <dl className="mt-3 divide-y divide-[#1A1D24]">
                      {project.specs.map((spec) => (
                        <div
                          key={spec.label.en}
                          className="flex items-center justify-between gap-3 py-2 text-xs"
                        >
                          <dt className="text-[#8A8F9B]">{spec.label[lang]}</dt>
                          <dd className="text-right font-mono font-medium text-[#F5F5F5]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] p-4">
                    <h4 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D4824E] uppercase">
                      {t.projects.modal.deliverablesTitle}
                    </h4>
                    <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-[#8A8F9B]">
                      {project.deliverables[lang].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1 w-1 shrink-0 bg-[#D4824E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {project.drawingPdfUrl && (
                      <a
                        href={project.drawingPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#F5F5F5] bg-[#F5F5F5] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:border-[#D4824E] hover:bg-[#D4824E]"
                      >
                        <FileText className="h-4 w-4" />
                        <span>{t.projects.modal.openDrawing}</span>
                      </a>
                    )}
                    <a
                      href={`${CONTACT.whatsappHref}?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-emerald-400 uppercase transition-colors hover:bg-emerald-500/20"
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
            {zoomed && !show3D && activeMedia.type === "image" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed(false);
                }}
                className="fixed inset-0 z-[110] flex cursor-zoom-out items-center justify-center bg-black/95 p-4"
              >
                <img
                  src={activeMedia.src}
                  alt={activeMedia.caption[lang]}
                  className="max-h-[92vh] max-w-[94vw] rounded-[2px] bg-[#0D0F14] object-contain shadow-2xl"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomed(false);
                  }}
                  aria-label="Close zoom"
                  className="fixed top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-[#1A1D24] bg-[#0D0F14] text-[#F5F5F5] shadow-lg"
                >
                  <X className="h-5 w-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
