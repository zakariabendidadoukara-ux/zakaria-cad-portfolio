"use client";

import React from "react";
import { HeroSection3D } from "./HeroSection3D";
import { ProjectsSection } from "./ProjectsSection";
import { ShopFloorLab } from "./ShopFloorLab";

export function PortfolioShell() {
  return (
    <>
      <HeroSection3D />
      <ProjectsSection />
      <ShopFloorLab />
    </>
  );
}
