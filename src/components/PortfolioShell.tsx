"use client";

import React from "react";
import { HeroSection3D } from "./HeroSection3D";
import { KineticMarquee } from "./KineticMarquee";
import { ProjectsSection } from "./ProjectsSection";

export function PortfolioShell() {
  return (
    <>
      <HeroSection3D />
      <KineticMarquee />
      <ProjectsSection />
    </>
  );
}
