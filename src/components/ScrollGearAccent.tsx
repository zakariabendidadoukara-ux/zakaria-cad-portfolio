"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function buildGearPath(teeth: number, outerR: number, rootR: number, innerR: number) {
  const step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.16;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.56;
    const a4 = a0 + step * 0.74;
    const p = (r: number, a: number) =>
      `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
    d += i === 0 ? `M ${p(rootR, a0)} ` : `L ${p(rootR, a0)} `;
    d += `L ${p(outerR, a1)} L ${p(outerR, a2)} L ${p(rootR, a3)} L ${p(rootR, a4)} `;
  }
  d += "Z ";
  // Inner bore hole
  d += `M ${innerR},0 A ${innerR},${innerR} 0 1,0 ${-innerR},0 A ${innerR},${innerR} 0 1,0 ${innerR},0 Z`;
  return d;
}

const GEAR_16 = buildGearPath(16, 48, 39, 14);
const GEAR_24 = buildGearPath(24, 68, 59, 20);
const GEAR_12 = buildGearPath(12, 38, 29, 10);

export function ScrollGearAccent() {
  const { scrollYProgress } = useScroll();
  // Exact meshing tooth-ratio rotations: Z=16 (+1), Z=24 (-16/24 = -0.667), Z=12 (+16/12 = +1.333)
  const r16 = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const r24 = useTransform(scrollYProgress, [0, 1], [7.5, 7.5 - 240]);
  const r12 = useTransform(scrollYProgress, [0, 1], [0, 480]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-10 right-[-50px] z-0 hidden h-[300px] w-[360px] opacity-[0.11] select-none lg:block"
    >
      <svg viewBox="0 0 280 220" className="h-full w-full overflow-visible">
        {/* Driven Z=24 */}
        <motion.g
          style={{ rotate: r24, transformOrigin: "152px 118px" }}
          fillRule="evenodd"
        >
          <path
            d={GEAR_24}
            transform="translate(152,118)"
            fill="#121318"
            stroke="#121318"
            strokeWidth="1"
          />
        </motion.g>
        {/* Driver Z=16 */}
        <motion.g
          style={{ rotate: r16, transformOrigin: "64px 74px" }}
          fillRule="evenodd"
        >
          <path
            d={GEAR_16}
            transform="translate(64,74)"
            fill="#ff5a1f"
            stroke="#ff5a1f"
            strokeWidth="1"
          />
        </motion.g>
        {/* Output Z=12 */}
        <motion.g
          style={{ rotate: r12, transformOrigin: "234px 168px" }}
          fillRule="evenodd"
        >
          <path
            d={GEAR_12}
            transform="translate(234,168)"
            fill="#2563eb"
            stroke="#2563eb"
            strokeWidth="1"
          />
        </motion.g>
      </svg>
    </div>
  );
}
