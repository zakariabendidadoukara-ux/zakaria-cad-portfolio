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

const COPPER_PART_PREFIXES = [
  "Part_02_",
  "Part_05_",
  "Part_09_",
  "Part_13_",
  "Part_16_",
  "Part_06_",
];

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
  const t = easeInOutCubic((clamped - 0.65) / 0.35);
  return {
    azimuth: lerp(1.65, 3.45, t),
    polar: lerp(1.06, 0.98, t),
    distance: lerp(3.2, 5.55, t),
    targetY: lerp(0.86, 1.18, t),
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
    const scale = 2.4 / maxDim;
    const minY = box.min.y * scale;

    const entries: PartEntry[] = [];
    let sun: PartEntry | null = null;
    let planets: PartEntry | null = null;

    sceneClone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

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

  // Initialize camera exactly at Stage 0 pose
  useEffect(() => {
    const start = sampleCameraChoreography(scrollRef.current.progress);
    const dist = start.distance + (isCompact ? 0.65 : 0);
    sphericalRef.current.set(dist, start.polar, start.azimuth);
    desiredTargetRef.current.set(0, start.targetY, 0);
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

    // Update all 19 separated CAD part explode positions
    for (let i = 0; i < partEntries.length; i++) {
      const entry = partEntries[i];
      entry.mesh.position.set(
        entry.basePos.x + entry.explodeVec.x * ef * 0.68,
        entry.basePos.y + entry.explodeVec.y * ef * 0.68,
        entry.basePos.z + entry.explodeVec.z * ef * 0.68
      );
    }

    // Live planetary gear rotation
    if (sunEntry) {
      sunEntry.mesh.rotation.y = simTimeRef.current * 0.45 + p * 3.0;
    }
    if (planetsEntry) {
      planetsEntry.mesh.rotation.y = -simTimeRef.current * 0.15 - p * 1.0;
    }

    const controls = controlsRef.current;
    if (controls) {
      if (!userOverrideRef.current && !isDraggingRef.current) {
        const dist = pose.distance + (isCompact ? 0.65 : 0);
        sphericalRef.current.set(dist, pose.polar, pose.azimuth);
        desiredTargetRef.current.set(0, pose.targetY, 0);
        desiredPosRef.current
          .setFromSpherical(sphericalRef.current)
          .add(desiredTargetRef.current);

        const alpha = Math.min(1, dt * 4.5);
        camera.position.lerp(desiredPosRef.current, alpha);
        controls.target.lerp(desiredTargetRef.current, alpha);
      }
      // Always update controls so weighted damping (0.05) stays active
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
          toneMappingExposure: 0.98,
        }}
      >
        <color attach="background" args={["#08090C"]} />

        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#e8edf5"
            scale={[7, 1.4, 1]}
            position={[0, 6, 1.5]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#f1f5f9"
            scale={[2.2, 6, 1]}
            position={[5.5, 2.2, 4.5]}
            target={[0, 1, 0]}
          />
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#ff914d"
            scale={[2.4, 6.5, 1]}
            position={[-5.2, 2.4, -3.2]}
            target={[0, 1, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.45}
            color="#64748b"
            scale={[6, 2, 1]}
            position={[0, -4, 3]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        <ambientLight intensity={0.14} color="#f5f5f5" />
        <directionalLight position={[4.5, 6.5, 5]} intensity={1.55} color="#f8fafc" />
        <directionalLight position={[-4.5, 3, -3.8]} intensity={1.9} color="#e5894f" />

        <Suspense fallback={<FallbackFrame />}>
          <ChoreographedRig scrollRef={scrollRef} renderMode={renderMode} />
        </Suspense>

        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.45}
          scale={6}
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
