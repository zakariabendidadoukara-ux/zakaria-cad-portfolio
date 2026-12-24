"use client";

import React, { useState } from "react";
import { CAD_PROJECTS } from "@/data/projects";
import { CadWorkstationHero } from "./CadWorkstationHero";
import { KineticMarquee } from "./KineticMarquee";
import { ProjectsSection } from "./ProjectsSection";

export function PortfolioShell() {
  const [activeProjectId, setActiveProjectId] = useState<string>(CAD_PROJECTS[0].id);

  const handleLoadInStudio = (id: string) => {
    setActiveProjectId(id);
    const el = document.getElementById("studio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <CadWorkstationHero
        activeProjectId={activeProjectId}
        onSelectProjectId={setActiveProjectId}
      />
      <KineticMarquee />
      <ProjectsSection onLoadInStudio={handleLoadInStudio} />
    </>
  );
}
