"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Box,
  Cpu,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  GraduationCap,
  Layers,
  Mail,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import { CONTACT } from "@/data/i18n";
import { CAD_PROJECTS, type CadProject } from "@/data/projects";
import { useLanguage } from "./LanguageContext";
import { CadThreeViewport, type ShaderMode } from "./CadThreeViewport";
import { WireframeStrip, type CameraPreset } from "./WireframeStrip";
import { ProjectModal } from "./ProjectModal";
import { ScrollGearAccent } from "./ScrollGearAccent";

type ViewMode = "3d" | "video" | "renders";

interface CadWorkstationHeroProps {
  activeProjectId: string;
  onSelectProjectId: (id: string) => void;
}

export function CadWorkstationHero({
  activeProjectId,
  onSelectProjectId,
}: CadWorkstationHeroProps) {
  const { lang, t } = useLanguage();

  const activeProject: CadProject =
    CAD_PROJECTS.find((p) => p.id === activeProjectId) ?? CAD_PROJECTS[0];

  const [viewMode, setViewMode] = useState<ViewMode>("3d");
  const [shaderMode, setShaderMode] = useState<ShaderMode>("metallic");
  const [playing, setPlaying] = useState(true);
  const [explode, setExplode] = useState(0);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("iso");
  const [resetSignal, setResetSignal] = useState(0);
  const [renderIdx, setRenderIdx] = useState(0);
  const [dossierProject, setDossierProject] = useState<CadProject | null>(null);
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((i) => (i + 1) % t.hero.kineticWords.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [t.hero.kineticWords.length]);

  useEffect(() => {
    setHiddenIds([]);
    setExplode(0);
    setHoveredPartId(null);
    setRenderIdx(0);
    setCameraPreset("iso");
    setResetSignal((n) => n + 1);
  }, [activeProjectId]);

  const togglePart = (id: string) => {
    setHiddenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const imageMedia = activeProject.media.filter((m) => m.type === "image");
  const currentRender = imageMedia[renderIdx] ?? imageMedia[0];
  const certUrl = CONTACT.certificateByLang[lang];
  const currentWord =
    t.hero.kineticWords[wordIdx % t.hero.kineticWords.length] ?? "SolidWorks CAD";

  const railLinks = [
    { href: "#studio", label: t.workstation.nav.studio, icon: Box, active: true },
    { href: "#projects", label: t.workstation.nav.projects, icon: FolderKanban, active: false },
    { href: "#capabilities", label: t.workstation.nav.capabilities, icon: Layers, active: false },
    { href: "#credentials", label: t.workstation.nav.credentials, icon: GraduationCap, active: false },
    { href: "#contact", label: t.workstation.nav.contact, icon: Mail, active: false },
  ];

  return (
    <section
      id="studio"
      className="relative overflow-hidden pt-7 pb-14 sm:pt-10 sm:pb-16"
    >
      {/* Scroll-meshing decorative spur gear train */}
      <ScrollGearAccent />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Vibrant Kinetic Executive Identity Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[#121318] sm:text-5xl lg:leading-[1.08]">
              {CONTACT.fullName}
              <span className="mt-2 flex flex-wrap items-center gap-3 text-2xl sm:text-4xl">
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase sm:text-sm">
                  //
                </span>
                <span className="relative inline-flex min-h-[1.3em] items-center overflow-hidden rounded-lg bg-[#ff5a1f] px-3.5 py-1 text-white shadow-[0_12px_28px_-10px_rgba(255,90,31,0.55)]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={`${lang}-${currentWord}`}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="inline-block whitespace-nowrap"
                    >
                      {currentWord}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              {t.hero.subheadline}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff5a1f] px-5 py-3 font-mono text-xs font-bold tracking-wider text-white uppercase shadow-[0_12px_28px_-8px_rgba(255,90,31,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#ea480f]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.hero.secondaryCta}</span>
            </a>
            <a
              href={certUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-900/15 bg-white px-4 py-3 font-mono text-xs font-semibold text-[#121318] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
            >
              <ShieldCheck className="h-4 w-4 text-[#ff5a1f]" />
              <span>{t.hero.certCta}</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>
        </motion.div>

        {/* BRIGHT ARCHITECTURAL 3-COLUMN CAD WORKSTATION */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="overflow-hidden rounded-2xl border border-zinc-900/12 bg-white shadow-[0_32px_90px_-24px_rgba(18,19,24,0.16)]"
        >
          {/* Workstation Top Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-900/10 bg-[#f2efe8] px-4 py-2.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5a1f]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
              </div>
              <span className="font-mono text-[11px] font-bold text-[#121318]">
                {t.workstation.brandTitle}
              </span>
              <span className="hidden text-zinc-400 sm:inline">/</span>
              <span className="hidden font-mono text-[10px] font-semibold tracking-[0.16em] text-zinc-500 sm:inline">
                {t.workstation.brandSub}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#ff5a1f]/30 bg-[#ff5a1f]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#d9410d]">
                <Cpu className="h-3 w-3" />
                {activeProject.modelKind === "stl-mesh"
                  ? t.workstation.controls.realStlBadge
                  : t.workstation.controls.liveRigBadge}
              </span>
              <span className="hidden rounded-md border border-zinc-900/10 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600 md:inline">
                {activeProject.assemblyFile}
              </span>
            </div>
          </div>

          {/* 3-Column Workstation Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT RAIL: Navigation + Assemblies */}
            <aside className="min-w-0 border-b border-zinc-900/10 bg-[#faf9f5] p-3 lg:col-span-2 lg:border-r lg:border-b-0">
              <div className="hidden space-y-0.5 pb-4 lg:block">
                {railLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 font-mono text-[11px] transition-colors ${
                        item.active
                          ? "bg-[#121318] font-bold text-white shadow-xs"
                          : "font-medium text-zinc-600 hover:bg-zinc-900/5 hover:text-[#121318]"
                      }`}
                    >
                      <Icon
                        className={`h-3.5 w-3.5 ${
                          item.active ? "text-[#ff5a1f]" : "text-zinc-400"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </a>
                  );
                })}
              </div>

              <div className="border-zinc-900/10 lg:border-t lg:pt-4">
                <p className="mb-2 px-1 font-mono text-[9px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
                  {t.workstation.assembliesLabel}
                </p>
                <div className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                  {CAD_PROJECTS.map((proj) => {
                    const active = proj.id === activeProject.id;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProjectId(proj.id)}
                        className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-all lg:w-full ${
                          active
                            ? "border-[#ff5a1f] bg-[#ff5a1f]/[0.09] text-[#121318] shadow-xs"
                            : "border-zinc-900/[0.06] bg-white text-zinc-600 hover:border-zinc-900/20 hover:text-[#121318]"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            active ? "bg-[#ff5a1f]" : "bg-zinc-300"
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="truncate font-mono text-[10px] font-bold">
                            {proj.code}
                          </div>
                          <div className="truncate text-[10px] text-zinc-500">
                            {proj.title[lang].split(" ").slice(0, 2).join(" ")}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* CENTER STAGE: Bright Daylight 3D Viewport + Controls + Light Blueprints */}
            <div className="flex min-w-0 flex-col bg-white lg:col-span-7">
              {/* Control Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-900/10 bg-[#faf9f5] px-3 py-2">
                {/* View Mode Tabs */}
                <div className="flex items-center gap-1 rounded-md border border-zinc-900/10 bg-[#ece9e0] p-0.5">
                  {(
                    [
                      { id: "3d", label: t.workstation.viewModes.live3d },
                      {
                        id: "video",
                        label: t.workstation.viewModes.video,
                        disabled: !activeProject.coverVideo,
                      },
                      { id: "renders", label: t.workstation.viewModes.renders },
                    ] as { id: ViewMode; label: string; disabled?: boolean }[]
                  )
                    .filter((tab) => !tab.disabled)
                    .map((tab) => {
                      const active = viewMode === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setViewMode(tab.id)}
                          className={`relative cursor-pointer rounded px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                            active ? "text-white" : "text-zinc-600 hover:text-[#121318]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="activeViewTab"
                              transition={{ type: "spring", stiffness: 450, damping: 34 }}
                              className="absolute inset-0 -z-0 rounded bg-[#121318]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                </div>

                {/* Shaders + Motion */}
                {viewMode === "3d" && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="flex items-center gap-0.5 rounded-md border border-zinc-900/10 bg-[#ece9e0] p-0.5">
                      {(
                        [
                          { id: "metallic", label: t.workstation.shaders.metallic },
                          { id: "wireframe", label: t.workstation.shaders.wireframe },
                          { id: "xray", label: t.workstation.shaders.xray },
                          { id: "fea", label: t.workstation.shaders.fea },
                        ] as { id: ShaderMode; label: string }[]
                      ).map((sh) => {
                        const isActive = shaderMode === sh.id;
                        return (
                          <button
                            key={sh.id}
                            type="button"
                            onClick={() => setShaderMode(sh.id)}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                              isActive
                                ? sh.id === "fea"
                                  ? "bg-[#2563eb] text-white shadow-xs"
                                  : "bg-[#ff5a1f] text-white shadow-xs"
                                : "text-zinc-600 hover:text-[#121318]"
                            }`}
                          >
                            {sh.id === "fea" && <Activity className="h-2.5 w-2.5" />}
                            <span>{sh.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-zinc-900/12 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#121318] transition-colors hover:border-[#ff5a1f]"
                    >
                      {playing ? (
                        <>
                          <Pause className="h-3 w-3 text-[#ff5a1f]" />
                          <span>{t.workstation.controls.motionPause}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 text-emerald-600" />
                          <span>{t.workstation.controls.motionPlay}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCameraPreset("iso");
                        setResetSignal((n) => n + 1);
                      }}
                      title={t.workstation.controls.reset}
                      className="inline-flex cursor-pointer items-center rounded-md border border-zinc-900/12 bg-white p-1.5 text-zinc-700 transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                    >
                      <RotateCcw className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>

              {/* Explode Slider Bar */}
              {viewMode === "3d" && activeProject.modelKind !== "stl-mesh" && (
                <div className="flex items-center gap-3 border-b border-zinc-900/[0.07] bg-white px-4 py-1.5">
                  <Sliders className="h-3 w-3 shrink-0 text-[#ff5a1f]" />
                  <span className="font-mono text-[10px] font-bold tracking-wider text-zinc-600 uppercase">
                    {t.workstation.controls.explode}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(explode * 100)}
                    onChange={(e) => setExplode(Number(e.target.value) / 100)}
                    className="cad-slider flex-1"
                    aria-label={t.workstation.controls.explode}
                  />
                  <span className="w-9 text-right font-mono text-[10px] font-bold text-[#ff5a1f]">
                    {Math.round(explode * 100)}%
                  </span>
                </div>
              )}

              {/* MAIN STAGE */}
              <div className="relative h-[320px] w-full sm:h-[400px] lg:h-[430px]">
                <AnimatePresence mode="wait">
                  {viewMode === "3d" ? (
                    <motion.div
                      key={`3d-${activeProject.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="h-full w-full"
                    >
                      <CadThreeViewport
                        modelKind={activeProject.modelKind}
                        stlUrl={activeProject.stlUrl}
                        shaderMode={shaderMode}
                        playing={playing}
                        explode={explode}
                        hiddenIds={hiddenIds}
                        hoveredPartId={hoveredPartId}
                        cameraPreset={cameraPreset}
                        resetSignal={resetSignal}
                        fallbackImage={activeProject.coverImage}
                        fallbackVideo={activeProject.coverVideo}
                        loadingLabel={t.workstation.controls.loadingMesh}
                        orbitHint={t.workstation.controls.orbitHint}
                      />
                    </motion.div>
                  ) : viewMode === "video" && activeProject.coverVideo ? (
                    <motion.div
                      key={`vid-${activeProject.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full w-full bg-[#e6eaf0]"
                    >
                      <video
                        src={activeProject.coverVideo}
                        poster={activeProject.coverImage}
                        controls
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`img-${activeProject.id}-${renderIdx}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex h-full w-full flex-col bg-[#e6eaf0]"
                    >
                      <div className="relative flex-1 overflow-hidden">
                        {currentRender && (
                          <img
                            src={currentRender.src}
                            alt={currentRender.caption[lang]}
                            className="h-full w-full object-contain"
                          />
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-zinc-900/10 bg-[#faf9f5] px-3 py-2">
                        {imageMedia.map((m, idx) => (
                          <button
                            key={m.src}
                            type="button"
                            onClick={() => setRenderIdx(idx)}
                            className={`shrink-0 cursor-pointer rounded border px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                              idx === renderIdx
                                ? "border-[#ff5a1f] bg-[#ff5a1f] text-white"
                                : "border-zinc-900/12 bg-white text-zinc-600 hover:text-[#121318]"
                            }`}
                          >
                            {m.badge[lang]}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom 4 Light Wireframe Blueprint Camera Presets */}
              <div className="border-t border-zinc-900/10 bg-[#f6f4ee] p-2.5">
                <WireframeStrip
                  activePreset={cameraPreset}
                  onSelectPreset={(preset) => {
                    setViewMode("3d");
                    setCameraPreset(preset);
                    setResetSignal((n) => n + 1);
                  }}
                />
              </div>
            </div>

            {/* RIGHT RAIL: Light Components Tree + Telemetry */}
            <aside className="flex min-w-0 flex-col border-t border-zinc-900/10 bg-[#faf9f5] p-4 lg:col-span-3 lg:border-t-0 lg:border-l">
              <div className="flex items-center justify-between border-b border-zinc-900/10 pb-2.5">
                <span className="font-mono text-xs font-bold tracking-wide text-[#121318]">
                  {t.workstation.inspector.componentsTitle}
                </span>
                {hiddenIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setHiddenIds([])}
                    className="cursor-pointer font-mono text-[10px] font-bold text-[#ff5a1f] hover:underline"
                  >
                    {t.workstation.controls.showAll}
                  </button>
                )}
              </div>

              <div className="mt-2.5 space-y-1">
                {activeProject.components.map((comp) => {
                  const hidden = hiddenIds.includes(comp.id);
                  const isProcedural = activeProject.modelKind !== "stl-mesh";
                  return (
                    <div
                      key={comp.id}
                      onMouseEnter={() => isProcedural && setHoveredPartId(comp.id)}
                      onMouseLeave={() => setHoveredPartId(null)}
                      onClick={() => isProcedural && togglePart(comp.id)}
                      className={`group flex items-center justify-between rounded-md border px-2.5 py-2 transition-all ${
                        isProcedural ? "cursor-pointer" : ""
                      } ${
                        hidden
                          ? "border-transparent bg-zinc-100 opacity-45"
                          : hoveredPartId === comp.id
                          ? "border-[#ff5a1f]/60 bg-[#ff5a1f]/[0.08]"
                          : "border-zinc-900/[0.06] bg-white hover:border-zinc-900/20"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="font-mono text-[9px] font-bold text-zinc-400">
                          {comp.partNo}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-[#121318]">
                            {comp.name[lang]}
                          </div>
                          <div className="truncate font-mono text-[9px] text-zinc-500">
                            {comp.material}
                          </div>
                        </div>
                      </div>
                      {isProcedural ? (
                        hidden ? (
                          <EyeOff className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        ) : (
                          <Eye className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-[#ff5a1f]" />
                        )
                      ) : (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5a1f]" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Verified Telemetry Box */}
              <div className="mt-auto pt-4">
                <div className="rounded-lg border border-zinc-900/10 bg-white p-3 shadow-2xs">
                  <div className="mb-2 font-mono text-[9px] font-bold tracking-[0.2em] text-[#ff5a1f] uppercase">
                    {t.workstation.inspector.telemetryTitle}
                  </div>
                  <div className="space-y-1.5 font-mono text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">{t.projects.partsLabel}</span>
                      <span className="font-semibold text-[#121318]">{activeProject.partsCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">{t.projects.massLabel}</span>
                      <span className="font-semibold text-[#121318]">{activeProject.massOrSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">{t.workstation.inspector.interference}</span>
                      <span className="font-bold text-emerald-600">0.00 mm³</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">{t.projects.standardLabel}</span>
                      <span className="font-semibold text-[#2563eb]">{activeProject.standard}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setDossierProject(activeProject)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#121318] px-3 py-2.5 font-mono text-[11px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#ff5a1f]"
                  >
                    <span>{t.workstation.inspector.openDossier}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  {activeProject.drawingPdfUrl && (
                    <a
                      href={activeProject.drawingPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-900/15 bg-white px-3 py-2 font-mono text-[11px] font-semibold text-[#121318] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#2563eb]" />
                      <span>{t.workstation.inspector.openPdf}</span>
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </motion.div>

        {/* 4 Vibrant Animated KPI Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {t.hero.kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="relative overflow-hidden rounded-xl border border-zinc-900/10 bg-white px-4 py-4 shadow-[0_12px_32px_-20px_rgba(18,19,24,0.14)]"
            >
              <div
                className={`absolute inset-x-0 top-0 h-[3px] ${
                  idx % 2 === 0 ? "bg-[#ff5a1f]" : "bg-[#2563eb]"
                }`}
              />
              <div className="font-display text-2xl font-bold tracking-tight text-[#121318] sm:text-3xl">
                {kpi.value}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-zinc-700">
                {kpi.label}
              </div>
              <div className="mt-0.5 font-mono text-[10px] tracking-wide text-zinc-500 uppercase">
                {kpi.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={dossierProject}
        onClose={() => setDossierProject(null)}
      />
    </section>
  );
}
