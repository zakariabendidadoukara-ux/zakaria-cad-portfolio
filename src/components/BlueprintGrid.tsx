"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function BlueprintGrid() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Vibrant Signal-Orange to Cobalt scroll progress line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#ff5a1f] via-[#f59e0b] to-[#2563eb]"
      />

      {/* Bright editorial drafting grid + warm ambient sunlight halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f6f4ee]"
      >
        <div className="cad-grid-bg absolute inset-0" />
        <div
          className="absolute -top-44 right-[-6%] h-[580px] w-[780px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,90,31,0.16) 0%, rgba(245,158,11,0.08) 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute top-[28%] left-[-10%] h-[520px] w-[660px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.09) 0%, rgba(246,244,238,0) 70%)",
          }}
        />
        <div
          className="absolute right-[12%] bottom-[-8%] h-[420px] w-[620px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,90,31,0.11) 0%, rgba(246,244,238,0) 70%)",
          }}
        />
      </div>
    </>
  );
}
