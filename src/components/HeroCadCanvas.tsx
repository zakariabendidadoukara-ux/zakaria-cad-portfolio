"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { PortfolioTheme } from "./ThemeContext";

export type HeroRenderMode = "metallic" | "wireframe";

export interface HeroScrollState {
  progress: number;
  cameraAzDeg: number;
  cameraDist: number;
  explodePct: number;
  activeStage: 0 | 1 | 2;
}

interface HeroCadCanvasProps {
  scrollRef: React.MutableRefObject<HeroScrollState>;
  manualExplode: number | null;
  renderMode: HeroRenderMode;
  inView: boolean;
  theme: PortfolioTheme;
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

// Role-based physical materials across the 19 parts
const COPPER_PARTS = /^Part_(02|05|09|13|16)_/;
const DARK_ANODIZED_PARTS = /^Part_(01|04|07|10|11|12|15|17)_/;

function createBrushedMetalTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "rgb(218, 218, 218)";
  ctx.fillRect(0, 0, size, size);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < size; y++) {
    const shade = Math.round(188 + rand() * 58);
    const alpha = (0.14 + rand() * 0.22).toFixed(3);
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;
    ctx.fillRect(0, y, size, 1);
  }
  for (let i = 0; i < 420; i++) {
    const y = Math.floor(rand() * size);
    const x = Math.floor(rand() * size);
    const w = 18 + Math.floor(rand() * 88);
    const bright = rand() > 0.5 ? 250 : 145;
    ctx.fillStyle = `rgba(${bright}, ${bright}, ${bright}, ${(0.06 + rand() * 0.1).toFixed(3)})`;
    ctx.fillRect(x, y, w, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function sampleCameraChoreography(p: number) {
  const clamped = Math.max(0, Math.min(1, p));
  if (clamped <= 0.3) {
    const t = easeInOutCubic(clamped / 0.3);
    return {
      azimuth: lerp(-0.55, 0.25, t),
      polar: lerp(1.24, 1.16, t),
      distance: lerp(5.15, 4.55, t),
      targetY: lerp(1.02, 0.94, t),
      explode: 0.0,
      stage: 0 as const,
    };
  }
  if (clamped <= 0.65) {
    const t = easeInOutCubic((clamped - 0.3) / 0.35);
    return {
      azimuth: lerp(0.25, 1.65, t),
      polar: lerp(1.16, 1.06, t),
      distance: lerp(4.55, 3.25, t),
      targetY: lerp(0.94, 0.88, t),
      explode: lerp(0.0, 0.45, t),
      stage: 1 as const,
    };
  }
  const t = easeInOutCubic((clamped - 0.65) / 0.35);
  return {
    azimuth: lerp(1.65, 3.45, t),
    polar: lerp(1.06, 0.96, t),
    distance: lerp(3.25, 7.1, t),
    targetY: lerp(0.88, 1.46, t),
    explode: lerp(0.45, 1.0, t),
    stage: 2 as const,
  };
}

interface PartEntry {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  origMat: THREE.Material | THREE.Material[];
  isAccent: boolean;
}

function ChoreographedRig({
  scrollRef,
  manualExplode,
  renderMode,
  theme,
}: {
  scrollRef: React.MutableRefObject<HeroScrollState>;
  manualExplode: number | null;
  renderMode: HeroRenderMode;
  theme: PortfolioTheme;
}) {
  const gltf = useGLTF("/models/hero-cad.glb", "/draco/");
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, size } = useThree();
  const isCompact = size.width < 640;

  const isDraggingRef = useRef(false);
  const userOverrideRef = useRef(false);
  const lastScrollPRef = useRef(scrollRef.current.progress);
  const smoothExplodeRef = useRef(0);
  const simTimeRef = useRef(0);

  const desiredTargetRef = useRef(new THREE.Vector3(0, 1.02, 0));
  const desiredPosRef = useRef(new THREE.Vector3());
  const sphericalRef = useRef(new THREE.Spherical());

  const brushedTex = useMemo(() => createBrushedMetalTexture(), []);

  // Prussian Cobalt structural wireframe + Vermilion copper/planetary highlights
  const wireMats = useMemo(() => {
    const structLight = new THREE.MeshBasicMaterial({
      color: 0x163c6b,
      wireframe: true,
      transparent: true,
      opacity: 0.56,
    });
    const accentLight = new THREE.MeshBasicMaterial({
      color: 0xc43b27,
      wireframe: true,
      transparent: true,
      opacity: 0.92,
    });
    const structDark = new THREE.MeshBasicMaterial({
      color: 0x6aa6eb,
      wireframe: true,
      transparent: true,
      opacity: 0.68,
    });
    const accentDark = new THREE.MeshBasicMaterial({
      color: 0xdf5540,
      wireframe: true,
      transparent: true,
      opacity: 0.94,
    });
    return { structLight, accentLight, structDark, accentDark };
  }, []);

  const {
    clonedScene,
    partEntries,
    sunEntry,
    planetsEntry,
    baseScale,
    yOffset,
    createdMats,
  } = useMemo(() => {
    const sceneClone = gltf.scene.clone(true);
    sceneClone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(sceneClone);
    const dim = new THREE.Vector3();
    box.getSize(dim);
    const maxDim = Math.max(dim.x, dim.y, dim.z, 0.001);
    const scale = 2.4 / maxDim;
    const minY = box.min.y * scale;

    const entries: PartEntry[] = [];
    const matPool: THREE.Material[] = [];
    let sun: PartEntry | null = null;
    let planets: PartEntry | null = null;

    sceneClone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const isCopper = COPPER_PARTS.test(mesh.name);
        const isDarkAl = DARK_ANODIZED_PARTS.test(mesh.name);

        let pbrMat: THREE.MeshStandardMaterial;
        if (isDarkAl) {
          pbrMat = new THREE.MeshStandardMaterial({
            name: "Machined_DarkAnodizedAl",
            color: 0x262c36,
            metalness: 0.84,
            roughness: 0.36,
            envMapIntensity: 1.15,
            roughnessMap: brushedTex ?? undefined,
          });
        } else if (isCopper) {
          pbrMat = new THREE.MeshStandardMaterial({
            name: "Machined_PhosphorBronze",
            color: 0xc97b4b,
            metalness: 0.9,
            roughness: 0.25,
            envMapIntensity: 1.35,
            roughnessMap: brushedTex ?? undefined,
          });
        } else {
          pbrMat = new THREE.MeshStandardMaterial({
            name: "Machined_BrushedSteel",
            color: 0xcfd4dc,
            metalness: 0.94,
            roughness: 0.22,
            envMapIntensity: 1.35,
            roughnessMap: brushedTex ?? undefined,
            bumpMap: brushedTex ?? undefined,
            bumpScale: 0.0022,
          });
        }
        mesh.material = pbrMat;
        matPool.push(pbrMat);

        const key = Object.keys(EXPLODE_VECTORS).find((k) =>
          mesh.name.startsWith(k)
        );
        const vec = key ? EXPLODE_VECTORS[key] : [0, 0.2, 0];
        const isAccent = isCopper || mesh.name.startsWith("Part_06_");

        const entry: PartEntry = {
          mesh,
          basePos: mesh.position.clone(),
          explodeVec: new THREE.Vector3(vec[0], vec[1], vec[2]),
          origMat: pbrMat,
          isAccent,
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
      createdMats: matPool,
    };
  }, [gltf.scene, brushedTex]);

  useEffect(() => {
    return () => {
      createdMats.forEach((m) => m.dispose());
      wireMats.structLight.dispose();
      wireMats.accentLight.dispose();
      wireMats.structDark.dispose();
      wireMats.accentDark.dispose();
      brushedTex?.dispose();
    };
  }, [createdMats, wireMats, brushedTex]);

  useEffect(() => {
    const structMat =
      theme === "light" ? wireMats.structLight : wireMats.structDark;
    const accentMat =
      theme === "light" ? wireMats.accentLight : wireMats.accentDark;

    for (const entry of partEntries) {
      if (renderMode === "wireframe") {
        entry.mesh.material = entry.isAccent ? accentMat : structMat;
      } else {
        entry.mesh.material = entry.origMat;
      }
    }
  }, [renderMode, theme, partEntries, wireMats]);

  useEffect(() => {
    const start = sampleCameraChoreography(scrollRef.current.progress);
    const dist = start.distance + (isCompact ? 1.25 : 0);
    const tgtY = start.targetY + (isCompact ? 0.08 : 0);
    sphericalRef.current.set(dist, start.polar, start.azimuth);
    desiredTargetRef.current.set(0, tgtY, 0);
    camera.position
      .setFromSpherical(sphericalRef.current)
      .add(desiredTargetRef.current);
    camera.lookAt(desiredTargetRef.current);
    if (controlsRef.current) {
      controlsRef.current.target.copy(desiredTargetRef.current);
      controlsRef.current.update();
    }
  }, [camera, isCompact, scrollRef]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    simTimeRef.current += dt;

    const p = scrollRef.current.progress;
    const scrollChanged = Math.abs(p - lastScrollPRef.current) > 0.0005;
    if (scrollChanged) {
      lastScrollPRef.current = p;
      userOverrideRef.current = false;
    }

    const pose = sampleCameraChoreography(p);
    const targetExplode = manualExplode !== null ? manualExplode : pose.explode;
    smoothExplodeRef.current +=
      (targetExplode - smoothExplodeRef.current) * Math.min(1, dt * 7.5);
    const ef = smoothExplodeRef.current;

    for (let i = 0; i < partEntries.length; i++) {
      const entry = partEntries[i];
      entry.mesh.position.set(
        entry.basePos.x + entry.explodeVec.x * ef * 0.62,
        entry.basePos.y + entry.explodeVec.y * ef * 0.45,
        entry.basePos.z + entry.explodeVec.z * ef * 0.62
      );
    }

    if (sunEntry) {
      sunEntry.mesh.rotation.y = simTimeRef.current * 0.42 + p * 3.0;
    }
    if (planetsEntry) {
      planetsEntry.mesh.rotation.y = -simTimeRef.current * 0.14 - p * 1.0;
    }

    const controls = controlsRef.current;
    if (controls) {
      if (!userOverrideRef.current && !isDraggingRef.current) {
        const effectiveDist =
          manualExplode !== null
            ? lerp(4.85, 6.85, manualExplode)
            : pose.distance;
        const effectiveY =
          manualExplode !== null
            ? lerp(1.0, 1.42, manualExplode)
            : pose.targetY;
        const dist = effectiveDist + (isCompact ? 1.25 : 0);
        const tgtY = effectiveY + (isCompact ? 0.08 : 0);
        sphericalRef.current.set(dist, pose.polar, pose.azimuth);
        desiredTargetRef.current.set(0, tgtY, 0);
        desiredPosRef.current
          .setFromSpherical(sphericalRef.current)
          .add(desiredTargetRef.current);

        const alpha = Math.min(1, dt * 4.5);
        camera.position.lerp(desiredPosRef.current, alpha);
        controls.target.lerp(desiredTargetRef.current, alpha);
      }
      controls.update();
    }
  });

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.05}
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI * 0.16}
        maxPolarAngle={Math.PI * 0.54}
        onStart={() => {
          isDraggingRef.current = true;
          userOverrideRef.current = true;
        }}
        onEnd={() => {
          isDraggingRef.current = false;
        }}
      />

      <group position={[0, yOffset, 0]} scale={baseScale}>
        <primitive object={clonedScene} />
      </group>
    </>
  );
}

function SoftContactDisc({ isLight }: { isLight: boolean }) {
  const shadowTex = useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.clearRect(0, 0, size, size);
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    if (isLight) {
      grad.addColorStop(0.0, "rgba(42, 38, 32, 0.24)");
      grad.addColorStop(0.32, "rgba(42, 38, 32, 0.12)");
      grad.addColorStop(0.62, "rgba(42, 38, 32, 0.03)");
      grad.addColorStop(1.0, "rgba(42, 38, 32, 0.0)");
    } else {
      grad.addColorStop(0.0, "rgba(0, 0, 0, 0.52)");
      grad.addColorStop(0.35, "rgba(0, 0, 0, 0.26)");
      grad.addColorStop(0.68, "rgba(0, 0, 0, 0.06)");
      grad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [isLight]);

  useEffect(() => {
    return () => {
      shadowTex?.dispose();
    };
  }, [shadowTex]);

  if (!shadowTex) return null;

  return (
    <mesh position={[0, -0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-1}>
      <planeGeometry args={[4.4, 4.4]} />
      <meshBasicMaterial
        map={shadowTex}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function FallbackFrame() {
  const meshRef = useRef<THREE.Mesh | null>(null);
  useFrame((_, dt) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += dt * 1.4;
    }
  });
  return (
    <mesh ref={meshRef} position={[0, 1.0, 0]}>
      <torusGeometry args={[0.38, 0.01, 16, 64, Math.PI * 1.35]} />
      <meshBasicMaterial color="#163C6B" transparent opacity={0.65} />
    </mesh>
  );
}

export function HeroCadCanvas({
  scrollRef,
  manualExplode,
  renderMode,
  inView,
  theme,
}: HeroCadCanvasProps) {
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 768;
  const isLight = theme === "light";

  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={isNarrow ? [1, 1.5] : [1, 2]}
        camera={{ fov: 35, near: 0.1, far: 100, position: [-2.4, 2.5, 4.1] }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isLight ? 1.08 : 1.06,
        }}
      >
        <color attach="background" args={[isLight ? "#F2EFE9" : "#0E1116"]} />

        <Environment resolution={512} frames={1}>
          <Lightformer
            form="rect"
            intensity={isLight ? 3.0 : 2.3}
            color="#FAF8F4"
            scale={[9, 3.2, 1]}
            position={[0, 6.5, 1.0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={isLight ? 3.2 : 2.8}
            color="#FFFFFF"
            scale={[3.2, 6.5, 1]}
            position={[5.5, 2.8, 4.8]}
            target={[0, 1.0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={isLight ? 3.0 : 3.5}
            color={isLight ? "#E6EEF8" : "#CFE0F5"}
            scale={[2.6, 7.5, 1]}
            position={[-5.5, 3.2, -3.6]}
            target={[0, 1.0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#E8BA9B"
            scale={[2.2, 5.5, 1]}
            position={[4.6, 2.2, -4.5]}
            target={[0, 1.0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={isLight ? 1.1 : 0.7}
            color={isLight ? "#D1CBC0" : "#3E4A5C"}
            scale={7}
            position={[0, -3.5, 2]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        <hemisphereLight
          args={[
            isLight ? "#FAF8F4" : "#DCE6F5",
            isLight ? "#CEC8BC" : "#141820",
            isLight ? 0.92 : 0.55,
          ]}
        />
        <directionalLight position={[5.5, 7.5, 5.0]} intensity={2.15} color="#FFFFFF" />
        <directionalLight position={[-5.5, 4.2, -4.5]} intensity={2.2} color="#DCE8F8" />
        <directionalLight position={[4.2, 2.5, -5.0]} intensity={1.25} color="#E6B292" />

        <Suspense fallback={<FallbackFrame />}>
          <ChoreographedRig
            scrollRef={scrollRef}
            manualExplode={manualExplode}
            renderMode={renderMode}
            theme={theme}
          />
        </Suspense>

        <SoftContactDisc isLight={isLight} />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/hero-cad.glb", "/draco/");
