"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export type HeroRenderMode = "metallic" | "wireframe";

interface HeroCadCanvasProps {
  scrollRef: React.MutableRefObject<{ progress: number }>;
  renderMode: HeroRenderMode;
  inView: boolean;
}

const EXPLODE_VECTORS: Record<string, [number, number, number]> = {
  Part_01_Base_Flange: [0, -0.35, 0],
  Part_02_Base_Fasteners: [0, -0.60, 0],
  Part_03_Base_Pedestal: [0, -0.10, 0],
  Part_04_Planetary_Ring_Gear: [0, 0.12, 0.35],
  Part_05_Planetary_Sun_Gear: [0, 0.28, 0],
  Part_06_Planetary_Planets: [0, 0.42, 0],
  Part_07_Planetary_Carrier: [0, 0.58, 0],
  Part_08_Waist_Turret: [0, 0.72, 0],
  Part_09_Shoulder_Stator_Copper: [0.48, 0.85, 0],
  Part_10_Shoulder_Housing: [-0.48, 0.85, 0],
  Part_11_Lower_Arm_Beam: [0, 1.05, 0.12],
  Part_12_Elbow_Drive_Drum: [-0.42, 1.25, 0.22],
  Part_13_Elbow_Copper_Collar: [0.44, 1.25, 0.22],
  Part_14_Forearm_Tube: [0, 1.18, 0.55],
  Part_15_Wrist_Yoke: [0, 1.10, 0.92],
  Part_16_Wrist_Flange_Copper: [0, 1.05, 1.18],
  Part_17_Gripper_Body: [0, 0.98, 1.42],
  Part_18_Gripper_Jaw_Left: [-0.32, 0.90, 1.65],
  Part_19_Gripper_Jaw_Right: [0.32, 0.90, 1.65],
};

const COPPER_PART_PREFIXES = [
  "Part_02_",
  "Part_05_",
  "Part_09_",
  "Part_13_",
  "Part_16_",
  "Part_06_",
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface PartEntry {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  origMat: THREE.Material | THREE.Material[];
  isAccent: boolean;
  name: string;
}

function RobotAssembly({
  scrollRef,
  renderMode,
}: {
  scrollRef: React.MutableRefObject<{ progress: number }>;
  renderMode: HeroRenderMode;
}) {
  const gltf = useGLTF("/models/hero-cad.glb", "/draco/");
  const rootRef = useRef<THREE.Group | null>(null);
  const { size, pointer } = useThree();
  const isMobile = size.width < 768;

  const smoothProgressRef = useRef(0);
  const smoothPointerRef = useRef({ x: 0, y: 0 });
  const simTimeRef = useRef(0);

  const wireMats = useMemo(() => {
    const structMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const accentMat = new THREE.MeshBasicMaterial({
      color: 0xd4824e,
      wireframe: true,
      transparent: true,
      opacity: 0.92,
    });
    return { structMat, accentMat };
  }, []);

  useEffect(() => {
    return () => {
      wireMats.structMat.dispose();
      wireMats.accentMat.dispose();
    };
  }, [wireMats]);

  const { clonedScene, partEntries, sunEntry, planetsEntry, baseScale, yOffset } = useMemo(() => {
    const sceneClone = gltf.scene.clone(true);
    sceneClone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(sceneClone);
    const dim = new THREE.Vector3();
    box.getSize(dim);
    const maxDim = Math.max(dim.x, dim.y, dim.z, 0.001);
    const scale = 2.6 / maxDim;
    const minY = box.min.y * scale;

    const entries: PartEntry[] = [];
    let sun: PartEntry | null = null;
    let planets: PartEntry | null = null;

    sceneClone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        // Refine cinema-grade PBR contrast on dark matte stage
        const orig = mesh.material as THREE.MeshStandardMaterial;
        if (orig && orig.isMeshStandardMaterial) {
          const tuned = orig.clone();
          const mName = tuned.name || "";
          const isCopper =
            mName.includes("Copper") ||
            /^Part_(02|05|09|13|16)_/.test(mesh.name);
          const isDarkAl =
            mName.includes("Dark_Anodized") ||
            /^Part_(01|04|07|10|12|15|17)_/.test(mesh.name);
          if (isDarkAl) {
            tuned.color.setHex(0x1b1e24);
            tuned.metalness = 0.72;
            tuned.roughness = 0.38;
            tuned.envMapIntensity = 0.85;
          } else if (isCopper) {
            tuned.color.setHex(0xdc7a3d);
            tuned.metalness = 0.96;
            tuned.roughness = 0.22;
            tuned.envMapIntensity = 1.45;
          } else {
            tuned.color.setHex(0xa8b1bd);
            tuned.metalness = 0.92;
            tuned.roughness = 0.25;
            tuned.envMapIntensity = 1.15;
          }
          mesh.material = tuned;
        }

        const key = Object.keys(EXPLODE_VECTORS).find((k) => mesh.name.startsWith(k));
        const vec = key ? EXPLODE_VECTORS[key] : [0, 0.2, 0];
        const isAccent = COPPER_PART_PREFIXES.some((p) => mesh.name.startsWith(p));

        const entry: PartEntry = {
          mesh,
          basePos: mesh.position.clone(),
          explodeVec: new THREE.Vector3(vec[0], vec[1], vec[2]),
          origMat: mesh.material,
          isAccent,
          name: mesh.name,
        };
        entries.push(entry);

        if (mesh.name.startsWith("Part_05_")) sun = entry;
        if (mesh.name.startsWith("Part_06_")) planets = entry;
      }
    });

    return {
      clonedScene: sceneClone,
      partEntries: entries,
      sunEntry: sun as PartEntry | null,
      planetsEntry: planets as PartEntry | null,
      baseScale: scale,
      yOffset: -minY,
    };
  }, [gltf.scene]);

  useEffect(() => {
    for (const entry of partEntries) {
      if (renderMode === "wireframe") {
        entry.mesh.material = entry.isAccent ? wireMats.accentMat : wireMats.structMat;
      } else {
        entry.mesh.material = entry.origMat;
      }
    }
  }, [renderMode, partEntries, wireMats]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    simTimeRef.current += dt;

    const targetP = scrollRef.current.progress;
    smoothProgressRef.current += (targetP - smoothProgressRef.current) * Math.min(1, dt * 6.5);
    const p = smoothProgressRef.current;

    smoothPointerRef.current.x += (pointer.x - smoothPointerRef.current.x) * Math.min(1, dt * 4);
    smoothPointerRef.current.y += (pointer.y - smoothPointerRef.current.y) * Math.min(1, dt * 4);

    const explodeFactor = smoothstep(0.12, 0.86, p);

    for (let i = 0; i < partEntries.length; i++) {
      const entry = partEntries[i];
      entry.mesh.position.set(
        entry.basePos.x + entry.explodeVec.x * explodeFactor * 0.62,
        entry.basePos.y + entry.explodeVec.y * explodeFactor * 0.62,
        entry.basePos.z + entry.explodeVec.z * explodeFactor * 0.62
      );
    }

    // Subtle real-time meshing motion on the planetary gear stage
    if (sunEntry) {
      sunEntry.mesh.rotation.y = simTimeRef.current * 0.45 + p * 2.4;
    }
    if (planetsEntry) {
      planetsEntry.mesh.rotation.y = -simTimeRef.current * 0.15 - p * 0.8;
    }

    const root = rootRef.current;
    if (root) {
      const baseRotY = -0.58;
      const idleBreath = Math.sin(simTimeRef.current * 0.42) * 0.045;
      root.rotation.y =
        baseRotY + p * Math.PI * 1.4 + smoothPointerRef.current.x * 0.16 + idleBreath;
      root.rotation.x = smoothPointerRef.current.y * -0.07;

      // Center visually: offset right on desktop; frame cleanly above mobile copy
      const targetX = isMobile ? 0 : 0.92;
      const targetY = isMobile ? 0.14 + explodeFactor * -0.14 : -1.16 + explodeFactor * -0.22;
      const targetScale = isMobile ? baseScale * 0.66 : baseScale * (1.06 - explodeFactor * 0.14);

      root.position.set(targetX, targetY + yOffset * (targetScale / baseScale), 0);
      root.scale.setScalar(targetScale);
    }
  });

  return (
    <group ref={rootRef}>
      <primitive object={clonedScene} />
    </group>
  );
}

function CameraRig() {
  const { camera, size } = useThree();
  useEffect(() => {
    const isMobile = size.width < 768;
    if (isMobile) {
      camera.position.set(0.0, 1.05, 5.8);
    } else {
      camera.position.set(0.15, 0.85, 5.15);
    }
    camera.lookAt(isMobile ? 0 : 0.45, isMobile ? 0.05 : 0.12, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width]);
  return null;
}

function FallbackRing() {
  const meshRef = useRef<THREE.Mesh | null>(null);
  useFrame((_, dt) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += dt * 1.6;
    }
  });
  return (
    <mesh ref={meshRef} position={[0.85, 0.1, 0]}>
      <torusGeometry args={[0.42, 0.012, 16, 64, Math.PI * 1.35]} />
      <meshBasicMaterial color="#D4824E" transparent opacity={0.65} />
    </mesh>
  );
}

export function HeroCadCanvas({ scrollRef, renderMode, inView }: HeroCadCanvasProps) {
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div className="h-full w-full">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={isNarrow ? [1, 1.5] : [1, 2]}
        camera={{ fov: 36, near: 0.1, far: 100, position: [0.15, 0.85, 5.15] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.96,
        }}
      >
        <color attach="background" args={["#080808"]} />
        <CameraRig />

        {/* Dramatic Cinema Softbox Strips (dark interior for deep metallic contrast) */}
        <Environment resolution={256} frames={1}>
          {/* Narrow overhead specular strip */}
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#e8edf5"
            scale={[7, 1.4, 1]}
            position={[0, 6, 1.5]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Focused right-front cool key strip */}
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#f1f5f9"
            scale={[2.2, 6, 1]}
            position={[5.5, 2.2, 4.5]}
            target={[0, 0, 0]}
          />
          {/* Strong left-rear warm copper rim strip */}
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#ff914d"
            scale={[2.4, 6.5, 1]}
            position={[-5.2, 2.4, -3.2]}
            target={[0, 0, 0]}
          />
          {/* Soft low cool accent */}
          <Lightformer
            form="rect"
            intensity={0.45}
            color="#64748b"
            scale={[6, 2, 1]}
            position={[0, -4, 3]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        {/* Focused cinema key & copper rim directional lights */}
        <ambientLight intensity={0.14} color="#f5f5f5" />
        <directionalLight position={[4.5, 6.5, 5]} intensity={1.55} color="#f8fafc" />
        <directionalLight position={[-4.5, 3, -3.8]} intensity={1.9} color="#e5894f" />

        <Suspense fallback={<FallbackRing />}>
          <RobotAssembly scrollRef={scrollRef} renderMode={renderMode} />
        </Suspense>

        <ContactShadows
          position={[isNarrow ? 0 : 0.92, -1.24, 0]}
          opacity={0.45}
          scale={7}
          blur={2.4}
          far={4}
          frames={1}
          color="#000000"
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/hero-cad.glb", "/draco/");
