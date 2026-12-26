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
      <div className="flex h-full w-full items-center justify-center bg-[var(--elevated)]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[#FF4F17]" />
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
        setActiveIndex(
          (i) => (i - 1 + project.media.length) % project.media.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      smoothScroll.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, zoomed, show3D, smoothScroll]);

  const activeMedia = project
    ? project.media[activeIndex] ?? project.media[0]
    : null;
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-lg sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-[0_32px_100px_rgba(0,0,0,0.6)]"
          >
            {/* Header chrome */}
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--elevated)]/70 px-5 py-4 sm:px-6">
              <div className="min-w-0 pr-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FF4F17] uppercase">
                  <span>{project.code}</span>
                  <span className="text-[var(--border)]">/</span>
                  <span className="text-[var(--muted)]">
                    {t.projects.modal.assemblyLabel}: {project.assemblyFile}
                  </span>
                </div>
                <h3 className="mt-1 truncate font-display text-lg font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-xl">
                  {project.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[#FF4F17] hover:text-[#FF4F17]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div
              className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6"
              data-lenis-prevent
            >
              {/* Main Media / Live 3D Viewer */}
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]">
                {show3D ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {(
                          [
                            {
                              id: "metallic",
                              label: t.workstation.shaders.metallic,
                            },
                            {
                              id: "wireframe",
                              label: t.workstation.shaders.wireframe,
                            },
                            { id: "xray", label: t.workstation.shaders.xray },
                            { id: "fea", label: t.workstation.shaders.fea },
                          ] as { id: ShaderMode; label: string }[]
                        ).map((sh) => (
                          <button
                            key={sh.id}
                            type="button"
                            onClick={() => setShaderMode(sh.id)}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                              shaderMode === sh.id
                                ? "bg-[#FF4F17] text-white"
                                : "text-[var(--muted)] hover:text-[var(--ink)]"
                            }`}
                          >
                            {sh.id === "fea" && (
                              <Activity className="h-2.5 w-2.5" />
                            )}
                            <span>{sh.label}</span>
                          </button>
                        ))}
                      </div>

                      {project.modelKind !== "stl-mesh" && (
                        <div className="flex items-center gap-2.5">
                          <Sliders className="h-3 w-3 text-[#FF4F17]" />
                          <span className="font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
                            {t.workstation.controls.explode}
                          </span>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={Math.round(explode * 100)}
                            onChange={(e) =>
                              setExplode(Number(e.target.value) / 100)
                            }
                            className="cad-slider w-24 sm:w-32"
                          />
                          <span className="w-9 text-right font-mono text-[10px] font-bold text-[#FF4F17]">
                            {Math.round(explode * 100)}%
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="relative h-[340px] w-full bg-[#08090C] sm:h-[420px]">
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
                      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                        {project.components.map((comp) => {
                          const hidden = hiddenIds.includes(comp.id);
                          return (
                            <button
                              key={comp.id}
                              type="button"
                              onClick={() => togglePart(comp.id)}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                                hidden
                                  ? "border-[var(--border)] bg-transparent text-[var(--muted)]/50"
                                  : "border-[var(--border)] bg-[var(--elevated)] text-[var(--ink)] hover:border-[#FF4F17]/50"
                              }`}
                            >
                              {hidden ? (
                                <EyeOff className="h-3 w-3" />
                              ) : (
                                <Eye className="h-3 w-3 text-[#FF4F17]" />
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
                    <div className="relative aspect-[16/9] w-full bg-[var(--elevated)]">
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
                          className="h-full w-full bg-[var(--elevated)] object-contain"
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
                            className="h-full w-full bg-[var(--elevated)] object-contain"
                          />
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-1 font-mono text-[10px] font-semibold text-[var(--ink)] shadow-sm">
                            <Maximize2 className="h-3 w-3 text-[#FF4F17]" />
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
                                (i) =>
                                  (i - 1 + project.media.length) %
                                  project.media.length
                              )
                            }
                            className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--ink)] shadow-md transition-colors hover:border-[#FF4F17] hover:text-[#FF4F17]"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next media"
                            onClick={() =>
                              setActiveIndex(
                                (i) => (i + 1) % project.media.length
                              )
                            }
                            className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--ink)] shadow-md transition-colors hover:border-[#FF4F17] hover:text-[#FF4F17]"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                      <span className="text-xs text-[var(--muted)]">
                        {activeMedia.caption[lang]}
                      </span>
                      <span className="shrink-0 rounded-full bg-[#FF4F17]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#FF4F17] uppercase">
                        {activeMedia.badge[lang]}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Media Switcher Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShow3D(true)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    show3D
                      ? "border-[#FF4F17] bg-[#FF4F17] text-white"
                      : "border-[#FF4F17]/40 bg-[#FF4F17]/10 text-[#FF4F17] hover:bg-[#FF4F17]/20"
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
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
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase transition-colors ${
                        active
                          ? "border-[#0B0D12] bg-[#0B0D12] text-white"
                          : "border-[var(--border)] bg-[var(--elevated)] text-[var(--muted)] hover:border-[#FF4F17]/50 hover:text-[var(--ink)]"
                      }`}
                    >
                      {m.type === "video" && (
                        <Play
                          className={`h-3 w-3 ${
                            active
                              ? "fill-white text-white"
                              : "fill-[#FF4F17] text-[#FF4F17]"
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
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase">
                      {t.projects.modal.challengeTitle}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                      {project.challenge[lang]}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase">
                      {t.projects.modal.dfmTitle}
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.dfmHighlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spec Table + Deliverables */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/70 p-4">
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--ink)] uppercase">
                      {t.projects.modal.specsTitle}
                    </h4>
                    <dl className="mt-3 divide-y divide-[var(--border)]">
                      {project.specs.map((spec) => (
                        <div
                          key={spec.label.en}
                          className="flex items-center justify-between gap-3 py-2 text-xs"
                        >
                          <dt className="text-[var(--muted)]">
                            {spec.label[lang]}
                          </dt>
                          <dd className="text-right font-mono font-semibold text-[var(--ink)]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/70 p-4">
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF4F17] uppercase">
                      {t.projects.modal.deliverablesTitle}
                    </h4>
                    <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-[var(--muted)]">
                      {project.deliverables[lang].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4F17]" />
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
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0D12] px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all hover:scale-[1.02] hover:bg-[#FF4F17]"
                      >
                        <FileText className="h-4 w-4" />
                        <span>{t.projects.modal.openDrawing}</span>
                      </a>
                    )}
                    <a
                      href={`${CONTACT.whatsappHref}?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/12 px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-emerald-600 uppercase transition-colors hover:bg-emerald-500/20"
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
                className="fixed inset-0 z-[110] flex cursor-zoom-out items-center justify-center bg-black/92 p-4"
              >
                <img
                  src={activeMedia.src}
                  alt={activeMedia.caption[lang]}
                  className="max-h-[92vh] max-w-[94vw] rounded-2xl bg-[var(--elevated)] object-contain shadow-2xl"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomed(false);
                  }}
                  aria-label="Close zoom"
                  className="fixed top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0B0D12] text-white shadow-lg"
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
