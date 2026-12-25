import React from "react";

export function BlueprintGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Crisp 1px Swiss hairline vertical grid dividers */}
      <div className="mx-auto flex h-full max-w-[1440px] justify-between px-4 sm:px-6 lg:px-8">
        <div className="h-full w-px bg-[#1A1D24]/55" />
        <div className="hidden h-full w-px bg-[#1A1D24]/45 md:block" />
        <div className="hidden h-full w-px bg-[#1A1D24]/45 lg:block" />
        <div className="h-full w-px bg-[#1A1D24]/55" />
      </div>
    </div>
  );
}
