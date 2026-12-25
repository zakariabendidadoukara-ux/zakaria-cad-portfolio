import React from "react";

export function BlueprintGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ambient matte vertical editorial guide rails */}
      <div className="mx-auto flex h-full max-w-[1440px] justify-between px-4 sm:px-6 lg:px-8">
        <div className="h-full w-px bg-white/[0.03]" />
        <div className="hidden h-full w-px bg-white/[0.025] md:block" />
        <div className="hidden h-full w-px bg-white/[0.025] lg:block" />
        <div className="h-full w-px bg-white/[0.03]" />
      </div>
      {/* Subtle warm top glow */}
      <div
        className="absolute -top-[28vh] left-1/2 h-[62vh] w-[90vw] -translate-x-1/2 rounded-full opacity-[0.06]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,130,78,1) 0%, rgba(8,8,8,0) 70%)",
        }}
      />
    </div>
  );
}
