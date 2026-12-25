"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";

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

// Role-based KeyShot PBR assignments across all 19 parts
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

  // Subtle horizontal brushed machining streaks (deterministic LCG)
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
      polar: lerp(1.26, 1.18, t),
      distance: lerp(5.15, 4.55, t),
      targetY: lerp(1.05, 0.95, t),
      explode: 0.0,
      stage: 0 as const,
    };
  }
  if (clamped <= 0.65) {
    const t = easeInOutCubic((clamped - 0.3) / 0.35);
    return {
      azimuth: lerp(0.25, 1.65, t),
      polar: lerp(1.18, 1.06, t),
      distance: lerp(4.55, 3.2, t),
      targetY: lerp(0.95, 0.86, t),
      explode: lerp(0.0, 0.45, t),
      stage: 1 as const,
    };
  }
  // Stage 2: elevated pullback keeping full exploded gripper cleanly inside viewport
  const t = easeInOutCubic((clamped - 0.65) / 0.35);
  return {
    azimuth: lerp(1.65, 3.45, t),
    polar: lerp(1.06, 0.98, t),
    distance: lerp(3.2, 6.25, t),
    targetY: lerp(0.86, 1.32, t),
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
  renderMode,
}: {
  scrollRef: React.MutableRefObject<HeroScrollState>;
  renderMode: HeroRenderMode;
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

  const desiredTargetRef = useRef(new THREE.Vector3(0, 1.05, 0));
  const desiredPosRef = useRef(new THREE.Vector3());
  const sphericalRef = useRef(new THREE.Spherical());

  const brushedTex = useMemo(() => createBrushedMetalTexture(), []);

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

  const { clonedScene, partEntries, sunEntry, planetsEntry, baseScale, yOffset, createdMats } =
    useMemo(() => {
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
            // Matte dark anodized aluminum (metalness 0.85, roughness 0.35)
            pbrMat = new THREE.MeshStandardMaterial({
              name: "KeyShot_DarkAnodizedAl",
              color: 0x262c36,
              metalness: 0.85,
              roughness: 0.35,
              envMapIntensity: 1.25,
              roughnessMap: brushedTex ?? undefined,
            });
          } else if (isCopper) {
            // Precision machined copper accent
            pbrMat = new THREE.MeshStandardMaterial({
              name: "KeyShot_MachinedCopper",
              color: 0xdc834b,
              metalness: 0.95,
              roughness: 0.2,
              envMapIntensity: 1.5,
              roughnessMap: brushedTex ?? undefined,
            });
          } else {
            // Brushed steel shafts / bearings / gears / jaws (metalness 0.95, roughness 0.20)
            pbrMat = new THREE.MeshStandardMaterial({
              name: "KeyShot_BrushedSteel",
              color: 0xd2d8e0,
              metalness: 0.95,
              roughness: 0.2,
              envMapIntensity: 1.45,
              roughnessMap: brushedTex ?? undefined,
              bumpMap: brushedTex ?? undefined,
              bumpScale: 0.0025,
            });
          }
          mesh.material = pbrMat;
          matPool.push(pbrMat);

          const key = Object.keys(EXPLODE_VECTORS).find((k) => mesh.name.startsWith(k));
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
      wireMats.structMat.dispose();
      wireMats.accentMat.dispose();
      brushedTex?.dispose();
    };
  }, [createdMats, wireMats, brushedTex]);

  useEffect(() => {
    for (const entry of partEntries) {
      if (renderMode === "wireframe") {
        entry.mesh.material = entry.isAccent ? wireMats.accentMat : wireMats.structMat;
      } else {
        entry.mesh.material = entry.origMat;
      }
    }
  }, [renderMode, partEntries, wireMats]);

  // Initialize camera exactly at current scroll keyframe
  useEffect(() => {
    const start = sampleCameraChoreography(scrollRef.current.progress);
    const dist = start.distance + (isCompact ? 1.35 : 0);
    const tgtY = start.targetY + (isCompact ? 0.1 : 0);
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
    smoothExplodeRef.current +=
      (pose.explode - smoothExplodeRef.current) * Math.min(1, dt * 6.5);
    const ef = smoothExplodeRef.current;

    for (let i = 0; i < partEntries.length; i++) {
      const entry = partEntries[i];
      entry.mesh.position.set(
        entry.basePos.x + entry.explodeVec.x * ef * 0.68,
        entry.basePos.y + entry.explodeVec.y * ef * 0.68,
        entry.basePos.z + entry.explodeVec.z * ef * 0.68
      );
    }

    if (sunEntry) {
      sunEntry.mesh.rotation.y = simTimeRef.current * 0.45 + p * 3.0;
    }
    if (planetsEntry) {
      planetsEntry.mesh.rotation.y = -simTimeRef.current * 0.15 - p * 1.0;
    }

    const controls = controlsRef.current;
    if (controls) {
      if (!userOverrideRef.current && !isDraggingRef.current) {
        const dist = pose.distance + (isCompact ? 1.35 : 0);
        const tgtY = pose.targetY + (isCompact ? 0.1 : 0);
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

function FallbackFrame() {
  const meshRef = useRef<THREE.Mesh | null>(null);
  useFrame((_, dt) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += dt * 1.6;
    }
  });
  return (
    <mesh ref={meshRef} position={[0, 1.0, 0]}>
      <torusGeometry args={[0.42, 0.012, 16, 64, Math.PI * 1.35]} />
      <meshBasicMaterial color="#D4824E" transparent opacity={0.65} />
    </mesh>
  );
}

export function HeroCadCanvas({ scrollRef, renderMode, inView }: HeroCadCanvasProps) {
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={isNarrow ? [1, 1.5] : [1, 2]}
        camera={{ fov: 35, near: 0.1, far: 100, position: [-2.4, 2.5, 4.1] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={["#08090C"]} />

        {/* KeyShot Procedural Studio Softbox Environment (zero external HDR downloads) */}
        <Environment resolution={512} frames={1}>
          {/* Wide overhead studio diffuser */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#F8FAFC"
            scale={[9, 3.2, 1]}
            position={[0, 6.5, 1.0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Crisp directional right-front key softbox */}
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#FFFFFF"
            scale={[3.2, 6.5, 1]}
            position={[5.5, 2.8, 4.8]}
            target={[0, 1.0, 0]}
          />
          {/* High-contrast left-rear titanium rim strip */}
          <Lightformer
            form="rect"
            intensity={3.8}
            color="#DCE8F8"
            scale={[2.6, 7.5, 1]}
            position={[-5.5, 3.2, -3.6]}
            target={[0, 1.0, 0]}
          />
          {/* Warm right-rear rim accent strip */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#F0A875"
            scale={[2.2, 5.5, 1]}
            position={[4.6, 2.2, -4.5]}
            target={[0, 1.0, 0]}
          />
          {/* Subtle studio bounce ring below */}
          <Lightformer
            form="ring"
            intensity={0.75}
            color="#4A5568"
            scale={7}
            position={[0, -3.5, 2]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        {/* Focused Directional Key + Rim + Hemisphere Lighting */}
        <hemisphereLight args={["#DCE6F5", "#141820", 0.55]} />
        <directionalLight position={[5.5, 7.5, 5.0]} intensity={2.2} color="#F8FAFC" />
        <directionalLight position={[-5.5, 4.2, -4.5]} intensity={2.6} color="#DCE8F8" />
        <directionalLight position={[4.2, 2.5, -5.0]} intensity={1.45} color="#E8A87C" />

        <Suspense fallback={<FallbackFrame />}>
          <ChoreographedRig scrollRef={scrollRef} renderMode={renderMode} />
        </Suspense>

        {/* Grounded matte studio plinth & soft contact shadows */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 0]}>
          <circleGeometry args={[2.6, 64]} />
          <meshStandardMaterial
            color="#0B0D12"
            roughness={0.92}
            metalness={0.1}
            transparent
            opacity={0.65}
          />
        </mesh>

        <ContactShadows
          position={[0, -0.002, 0]}
          opacity={0.68}
          scale={5.8}
          blur={2.6}
          far={3.2}
          resolution={512}
          frames={1}
          color="#000000"
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/hero-cad.glb", "/draco/");
