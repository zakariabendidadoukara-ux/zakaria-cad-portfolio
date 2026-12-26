"use client";

import React from "react";
import { HeroSection3D } from "./HeroSection3D";
import { PromptMotionShowcase } from "./PromptMotionShowcase";
import { ProjectsSection } from "./ProjectsSection";

export function PortfolioShell() {
  return (
    <>
      <HeroSection3D />
      <PromptMotionShowcase />
      <ProjectsSection />
    </>
  );
}
