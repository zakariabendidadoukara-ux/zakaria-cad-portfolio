"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Box,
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
        <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase">
          Loading 3D viewport…
        </span>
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
        `Hello Zakaria, I reviewed your SolidWorks dossier "${project.title.en}" (${project.assemblyFile}) and would like to discuss a similar project.`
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
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/72 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
          >
            {/* Header Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 sm:px-6">
              <div className="min-w-0 pr-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
                  <span className="font-semibold text-[var(--stamp)]">
                    {project.code}
                  </span>
                  <span className="text-[var(--border)]">/</span>
                  <span className="text-[var(--muted)]">
                    {t.projects.modal.assemblyLabel}: {project.assemblyFile}
                  </span>
                </div>
                <h3 className="mt-1 truncate text-lg font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-xl">
                  {project.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--stamp)] hover:text-[var(--stamp)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6"
              data-lenis-prevent
            >
              {/* Main Media / Live 3D Viewer */}
              <div className="overflow-hidden border border-[var(--border)] bg-[var(--elevated)]">
                {show3D && project.modelKind ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                      <div className="flex flex-wrap items-center border border-[var(--border)] bg-[var(--bg)]">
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
                            className={`inline-flex cursor-pointer items-center gap-1 border-r border-[var(--border)] px-3 py-1 font-mono text-[10px] font-medium uppercase transition-colors last:border-r-0 ${
                              shaderMode === sh.id
                                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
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
                          <Sliders className="h-3 w-3 text-[var(--accent)]" />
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
                          <span className="w-9 text-right font-mono text-[10px] font-semibold text-[var(--stamp)] tabular-nums">
                            {Math.round(explode * 100)}%
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="relative h-[340px] w-full bg-[#0E1116] sm:h-[420px]">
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
                              className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                                hidden
                                  ? "border-[var(--border)] bg-transparent text-[var(--muted)]/55"
                                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)]"
                              }`}
                            >
                              {hidden ? (
                                <EyeOff className="h-3 w-3" />
                              ) : (
                                <Eye className="h-3 w-3 text-[var(--accent)]" />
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
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)]/92 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--ink)]">
                            <Maximize2 className="h-3 w-3 text-[var(--accent)]" />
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
                            className="absolute top-1/2 left-3 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--surface)]/92 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
                            className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--surface)]/92 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                      <span className="text-[12px] text-[var(--muted)]">
                        {activeMedia.caption[lang]}
                      </span>
                      <span className="shrink-0 border border-[var(--stamp)]/40 bg-[var(--stamp-soft)] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[var(--stamp)] uppercase">
                        {activeMedia.badge[lang]}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Media Switcher Tabs */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.modelKind && (
                  <button
                    type="button"
                    onClick={() => setShow3D(true)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-colors ${
                      show3D
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" />
                    <span>{t.workstation.viewModes.live3d}</span>
                  </button>
                )}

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
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] font-medium uppercase transition-colors ${
                        active
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {m.type === "video" && <Play className="h-3 w-3" />}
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
                    <h4 className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                      {t.projects.modal.challengeTitle}
                    </h4>
                    <p className="mt-2.5 text-[14px] leading-[1.7] text-[var(--muted)]">
                      {project.challenge[lang]}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                      {t.projects.modal.dfmTitle}
                    </h4>
                    <ul className="mt-3 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                      {project.dfmHighlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 py-2.5 text-[13.5px] leading-[1.55] text-[var(--ink)]"
                        >
                          <span className="mt-0.5 shrink-0 font-mono text-[11px] text-[var(--stamp)]">
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Specs Table + Deliverables */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="border border-[var(--border)] bg-[var(--surface)] p-4">
                    <h4 className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--ink)] uppercase">
                      {t.projects.modal.specsTitle}
                    </h4>
                    <dl className="mt-3 divide-y divide-[var(--border)]">
                      {project.specs.map((spec) => (
                        <div
                          key={spec.label.en}
                          className="flex items-center justify-between gap-3 py-2 text-[12px]"
                        >
                          <dt className="text-[var(--muted)]">
                            {spec.label[lang]}
                          </dt>
                          <dd className="text-right font-mono font-medium text-[var(--ink)]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="border border-[var(--border)] bg-[var(--surface)] p-4">
                    <h4 className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--stamp)] uppercase">
                      {t.projects.modal.deliverablesTitle}
                    </h4>
                    <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-[var(--muted)]">
                      {project.deliverables[lang].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[var(--accent)]">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    {project.drawingPdfUrl && (
                      <a
                        href={project.drawingPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 font-mono text-[10.5px] font-medium tracking-[0.1em] text-[var(--bg)] uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{t.projects.modal.openDrawing}</span>
                      </a>
                    )}
                    <a
                      href={`${CONTACT.whatsappHref}?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[10.5px] font-medium tracking-[0.1em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>{t.projects.modal.whatsappSimilar}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Image Zoom Lightbox */}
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
                  className="max-h-[92vh] max-w-[94vw] bg-[var(--elevated)] object-contain"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomed(false);
                  }}
                  aria-label="Close zoom"
                  className="fixed top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-black text-white"
                >
                  <X className="h-4 w-4" />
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
