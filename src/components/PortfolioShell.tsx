"use client";

import React from "react";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { ShopFloorLab } from "./ShopFloorLab";

export function PortfolioShell() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <ShopFloorLab />
    </>
  );
}
