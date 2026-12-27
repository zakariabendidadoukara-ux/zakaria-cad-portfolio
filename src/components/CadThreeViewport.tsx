"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import type { ModelKind } from "@/data/projects";

export type CameraPreset = "front" | "top" | "side" | "iso";
export type ShaderMode = "metallic" | "wireframe" | "xray" | "fea";

interface CadThreeViewportProps {
  modelKind: ModelKind;
  stlUrl?: string;
  shaderMode: ShaderMode;
  playing: boolean;
  explode: number; // 0..1
  hiddenIds: string[];
  hoveredPartId: string | null;
  cameraPreset: CameraPreset;
  resetSignal: number;
  fallbackImage: string;
  fallbackVideo?: string;
  loadingLabel: string;
  orbitHint: string;
}

interface ExplodeEntry {
  obj: THREE.Object3D;
  base: THREE.Vector3;
  offset: THREE.Vector3;
}

interface RobotRig {
  turretPivot: THREE.Group;
  shoulderPivot: THREE.Group;
  elbowPivot: THREE.Group;
  forearmRollPivot: THREE.Group;
  wristPivot: THREE.Group;
  jawLeft: THREE.Group;
  jawRight: THREE.Group;
}

interface CabinetRig {
  doorPivot: THREE.Group;
}

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  iso: { pos: [5.2, 3.5, 5.7], target: [0, 1.32, 0] },
  front: { pos: [0, 1.8, 6.7], target: [0, 1.35, 0] },
  top: { pos: [0, 7.6, 0.8], target: [0, 0.8, 0] },
  side: { pos: [6.7, 1.8, 0], target: [0, 1.35, 0] },
};

function createKeyShotEnvScene() {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0e13);

  const addPanel = (
    w: number,
    h: number,
    color: number,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Overhead KeyShot diffuser softbox
  addPanel(10, 3.6, 0xf8fafc, 2.2, [0, 6.5, 1.0]);
  // Directional right-front key panel
  addPanel(3.4, 6.8, 0xffffff, 2.8, [5.8, 2.8, 4.8]);
  // Left-rear titanium rim strip
  addPanel(2.8, 7.6, 0xdce8f8, 3.4, [-5.6, 3.2, -3.8]);
  // Warm right-rear rim accent strip
  addPanel(2.4, 5.8, 0xf0a875, 2.2, [4.6, 2.2, -4.6]);
  // Subtle lower bounce strip
  addPanel(7, 2.5, 0x4a5568, 0.75, [0, -3.6, 2.0]);

  return envScene;
}

function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(0, 0, 0, 0.72)");
  g.addColorStop(0.45, "rgba(0, 0, 0, 0.34)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function makePBRMaterials() {
  return {
    darkAnodized: new THREE.MeshStandardMaterial({
      color: 0x262c36,
      metalness: 0.85,
      roughness: 0.35,
      envMapIntensity: 1.25,
    }),
    brushedSteel: new THREE.MeshStandardMaterial({
      color: 0xd2d8e0,
      metalness: 0.95,
      roughness: 0.2,
      envMapIntensity: 1.45,
    }),
    machinedAlu: new THREE.MeshStandardMaterial({
      color: 0xa4aeb9,
      metalness: 0.88,
      roughness: 0.26,
      envMapIntensity: 1.3,
    }),
    cobaltMotor: new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.55,
      roughness: 0.3,
    }),
    signalOrange: new THREE.MeshStandardMaterial({
      color: 0xdc834b,
      metalness: 0.95,
      roughness: 0.2,
      envMapIntensity: 1.5,
    }),
    rubberBlack: new THREE.MeshStandardMaterial({
      color: 0x1a1d24,
      metalness: 0.12,
      roughness: 0.82,
    }),
    cabinetGray: new THREE.MeshStandardMaterial({
      color: 0x9aa4b2,
      metalness: 0.55,
      roughness: 0.36,
    }),
    galvanized: new THREE.MeshStandardMaterial({
      color: 0xd2d8e0,
      metalness: 0.9,
      roughness: 0.24,
    }),
  };
}

function makeFeaMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.6, 0.8, 0.5).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vNormalDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalDir = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLightDir;
      varying vec3 vWorldPos;
      varying vec3 vNormalDir;

      vec3 vonMisesColor(float t) {
        vec3 blue   = vec3(0.11, 0.31, 0.85);
        vec3 cyan   = vec3(0.02, 0.71, 0.83);
        vec3 green  = vec3(0.13, 0.77, 0.37);
        vec3 yellow = vec3(0.92, 0.70, 0.03);
        vec3 red    = vec3(0.94, 0.27, 0.27);
        if (t < 0.25) return mix(blue, cyan, t * 4.0);
        if (t < 0.50) return mix(cyan, green, (t - 0.25) * 4.0);
        if (t < 0.75) return mix(green, yellow, (t - 0.50) * 4.0);
        return mix(yellow, red, (t - 0.75) * 4.0);
      }

      void main() {
        // Synthetic structural stress concentration proxy (high near joints & load axes)
        float stress =
          0.48 +
          0.26 * sin(vWorldPos.y * 2.7 + 0.5) +
          0.18 * cos(vWorldPos.x * 3.1 - vWorldPos.z * 2.2) +
          0.14 * (1.0 - abs(vNormalDir.y));
        stress = clamp(stress, 0.0, 1.0);
        float ndl = max(dot(normalize(vNormalDir), uLightDir), 0.0);
        float shade = 0.52 + 0.52 * ndl;
        vec3 col = vonMisesColor(stress) * shade;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function buildRobotArm(mats: ReturnType<typeof makePBRMaterials>) {
  const root = new THREE.Group();
  const partGroups = new Map<string, THREE.Object3D[]>();
  const explodeEntries: ExplodeEntry[] = [];

  const registerPart = (id: string, obj: THREE.Object3D, explodeOffset?: THREE.Vector3) => {
    const arr = partGroups.get(id) ?? [];
    arr.push(obj);
    partGroups.set(id, arr);
    obj.userData.partId = id;
    if (explodeOffset) {
      explodeEntries.push({
        obj,
        base: obj.position.clone(),
        offset: explodeOffset,
      });
    }
  };

  // 01: Base Pedestal
  const baseGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.16, 1.78), mats.darkAnodized);
  basePlate.position.y = 0.08;
  baseGroup.add(basePlate);
  for (const sx of [-0.67, 0.67]) {
    for (const sz of [-0.67, 0.67]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 6), mats.brushedSteel);
      bolt.position.set(sx, 0.2, sz);
      baseGroup.add(bolt);
    }
  }
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.52, 32), mats.machinedAlu);
  pedestal.position.y = 0.42;
  baseGroup.add(pedestal);
  const controlBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.52), mats.darkAnodized);
  controlBox.position.set(0, 0.36, -0.78);
  baseGroup.add(controlBox);
  root.add(baseGroup);
  registerPart("base", baseGroup, new THREE.Vector3(0, -0.35, 0));

  // 03: Slewing Bearing
  const bearingGroup = new THREE.Group();
  bearingGroup.position.y = 0.72;
  const ringOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.14, 40), mats.brushedSteel);
  bearingGroup.add(ringOuter);
  const ringGroove = new THREE.Mesh(new THREE.TorusGeometry(0.635, 0.028, 12, 48), mats.signalOrange);
  ringGroove.rotation.x = Math.PI / 2;
  bearingGroup.add(ringGroove);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.16, 8), mats.darkAnodized);
    cap.position.set(Math.cos(a) * 0.54, 0, Math.sin(a) * 0.54);
    bearingGroup.add(cap);
  }
  root.add(bearingGroup);
  registerPart("bearing", bearingGroup, new THREE.Vector3(0, 0.06, 0));

  // 04: Waist Turret (Axis 1)
  const turretPivot = new THREE.Group();
  turretPivot.position.y = 0.8;
  root.add(turretPivot);

  const turretBody = new THREE.Group();
  const tBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.62, 0.22, 32), mats.darkAnodized);
  tBase.position.y = 0.11;
  turretBody.add(tBase);
  for (const sx of [-0.36, 0.36]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.76, 0.66), mats.machinedAlu);
    cheek.position.set(sx, 0.54, 0);
    turretBody.add(cheek);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.24, 24), mats.brushedSteel);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(sx + (sx > 0 ? 0.05 : -0.05), 0.76, 0);
    turretBody.add(hub);
  }
  turretPivot.add(turretBody);
  registerPart("turret", turretBody, new THREE.Vector3(0, 0.22, 0));

  // 05: Rear Servo & NEMA Motors
  const motorsGroup = new THREE.Group();
  const mainServo = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.58, 24), mats.cobaltMotor);
  mainServo.rotation.z = Math.PI / 2;
  mainServo.position.set(0.7, 0.76, -0.04);
  motorsGroup.add(mainServo);
  const rearServo = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.54), mats.cobaltMotor);
  rearServo.position.set(0, 0.62, -0.58);
  motorsGroup.add(rearServo);
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.025, 0.38), mats.brushedSteel);
    fin.position.set(0, 0.52 + i * 0.065, -0.58);
    motorsGroup.add(fin);
  }
  const nemaSide = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.3), mats.darkAnodized);
  nemaSide.position.set(-0.66, 0.76, 0);
  motorsGroup.add(nemaSide);
  turretPivot.add(motorsGroup);
  registerPart("motors", motorsGroup, new THREE.Vector3(0, 0.25, -0.55));

  // 07: Lower Arm (Axis 2 - Shoulder Pivot)
  const shoulderPivot = new THREE.Group();
  shoulderPivot.position.set(0, 0.76, 0);
  turretPivot.add(shoulderPivot);

  const lowerArmGroup = new THREE.Group();
  const armCore = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.48, 0.28), mats.darkAnodized);
  armCore.position.set(0, 0.72, 0);
  lowerArmGroup.add(armCore);
  for (const sx of [-0.19, 0.19]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.24, 0.38), mats.brushedSteel);
    rib.position.set(sx, 0.72, 0);
    lowerArmGroup.add(rib);
  }
  const shoulderPin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.54, 28), mats.brushedSteel);
  shoulderPin.rotation.z = Math.PI / 2;
  lowerArmGroup.add(shoulderPin);
  const shoulderCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.58, 20), mats.signalOrange);
  shoulderCap.rotation.z = Math.PI / 2;
  lowerArmGroup.add(shoulderCap);
  shoulderPivot.add(lowerArmGroup);
  registerPart("lowerArm", lowerArmGroup, new THREE.Vector3(0, 0.55, 0.25));

  // 08: Forearm / Upper Arm (Axis 3 - Elbow Pivot)
  const elbowPivot = new THREE.Group();
  elbowPivot.position.set(0, 1.46, 0);
  shoulderPivot.add(elbowPivot);

  const upperArmGroup = new THREE.Group();
  const elbowDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.52, 28), mats.darkAnodized);
  elbowDrum.rotation.z = Math.PI / 2;
  upperArmGroup.add(elbowDrum);
  const elbowMotor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.42), mats.cobaltMotor);
  elbowMotor.position.set(0, 0.04, -0.36);
  upperArmGroup.add(elbowMotor);
  const elbowRing = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.56, 20), mats.signalOrange);
  elbowRing.rotation.z = Math.PI / 2;
  upperArmGroup.add(elbowRing);
  elbowPivot.add(upperArmGroup);
  registerPart("upperArm", upperArmGroup, new THREE.Vector3(0, 0.85, 0));

  // Axis 4: Forearm Roll extending forward (+Z)
  const forearmRollPivot = new THREE.Group();
  forearmRollPivot.position.set(0, 0.04, 0.2);
  elbowPivot.add(forearmRollPivot);

  const forearmTubeGroup = new THREE.Group();
  const tube1 = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.175, 0.68, 28), mats.brushedSteel);
  tube1.rotation.x = Math.PI / 2;
  tube1.position.z = 0.34;
  forearmTubeGroup.add(tube1);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.12, 28), mats.signalOrange);
  collar.rotation.x = Math.PI / 2;
  collar.position.z = 0.62;
  forearmTubeGroup.add(collar);
  const tube2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.135, 0.48, 24), mats.darkAnodized);
  tube2.rotation.x = Math.PI / 2;
  tube2.position.z = 0.9;
  forearmTubeGroup.add(tube2);
  forearmRollPivot.add(forearmTubeGroup);
  registerPart("upperArm", forearmTubeGroup, new THREE.Vector3(0, 0.65, 0.55));

  // 09: Wrist Housing (Axis 5)
  const wristPivot = new THREE.Group();
  wristPivot.position.set(0, 0, 1.18);
  forearmRollPivot.add(wristPivot);

  const wristGroup = new THREE.Group();
  const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.28), mats.darkAnodized);
  wristGroup.add(yoke);
  const wristCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.38, 24), mats.brushedSteel);
  wristCyl.rotation.z = Math.PI / 2;
  wristGroup.add(wristCyl);
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 24), mats.signalOrange);
  flange.position.set(0, -0.18, 0.08);
  wristGroup.add(flange);
  wristPivot.add(wristGroup);
  registerPart("wrist", wristGroup, new THREE.Vector3(0, 0.18, 0.72));

  // 11: 4-Bar Parallel Gripper
  const gripperBase = new THREE.Group();
  gripperBase.position.set(0, -0.24, 0.08);
  wristPivot.add(gripperBase);

  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.18), mats.darkAnodized);
  gripperBase.add(palm);

  const jawLeft = new THREE.Group();
  jawLeft.position.set(-0.14, -0.05, 0);
  const jLBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.38, 0.08), mats.brushedSteel);
  jLBar.position.y = -0.18;
  jawLeft.add(jLBar);
  const jLPad = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.18, 0.11), mats.signalOrange);
  jLPad.position.set(0.03, -0.32, 0);
  jawLeft.add(jLPad);
  gripperBase.add(jawLeft);

  const jawRight = new THREE.Group();
  jawRight.position.set(0.14, -0.05, 0);
  const jRBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.38, 0.08), mats.brushedSteel);
  jRBar.position.y = -0.18;
  jawRight.add(jRBar);
  const jRPad = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.18, 0.11), mats.signalOrange);
  jRPad.position.set(-0.03, -0.32, 0);
  jawRight.add(jRPad);
  gripperBase.add(jawRight);

  registerPart("gripper", gripperBase, new THREE.Vector3(0, -0.45, 0.85));

  shoulderPivot.rotation.x = -0.32;
  elbowPivot.rotation.x = 1.65;
  wristPivot.rotation.x = 0.25;

  const rig: RobotRig = {
    turretPivot,
    shoulderPivot,
    elbowPivot,
    forearmRollPivot,
    wristPivot,
    jawLeft,
    jawRight,
  };

  return { root, partGroups, explodeEntries, rig };
}

function buildIp65Cabinet(mats: ReturnType<typeof makePBRMaterials>) {
  const root = new THREE.Group();
  const partGroups = new Map<string, THREE.Object3D[]>();
  const explodeEntries: ExplodeEntry[] = [];

  const registerPart = (id: string, obj: THREE.Object3D, explodeOffset?: THREE.Vector3) => {
    const arr = partGroups.get(id) ?? [];
    arr.push(obj);
    partGroups.set(id, arr);
    obj.userData.partId = id;
    if (explodeOffset) {
      explodeEntries.push({
        obj,
        base: obj.position.clone(),
        offset: explodeOffset,
      });
    }
  };

  const W = 1.95;
  const H = 2.6;
  const D = 0.98;
  const T = 0.05;

  const centerOffset = new THREE.Group();
  centerOffset.position.y = 1.48;
  root.add(centerOffset);

  const bodyGroup = new THREE.Group();
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, T), mats.darkAnodized);
  back.position.z = -D / 2 + T / 2;
  bodyGroup.add(back);
  const top = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), mats.cabinetGray);
  top.position.y = H / 2 - T / 2;
  bodyGroup.add(top);
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), mats.cabinetGray);
  bottom.position.y = -H / 2 + T / 2;
  bodyGroup.add(bottom);
  const left = new THREE.Mesh(new THREE.BoxGeometry(T, H, D), mats.cabinetGray);
  left.position.x = -W / 2 + T / 2;
  bodyGroup.add(left);
  const right = new THREE.Mesh(new THREE.BoxGeometry(T, H, D), mats.cabinetGray);
  right.position.x = W / 2 - T / 2;
  bodyGroup.add(right);

  const rimT = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.07, 0.05), mats.brushedSteel);
  rimT.position.set(0, H / 2 - 0.06, D / 2 - 0.025);
  bodyGroup.add(rimT);
  const rimB = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.07, 0.05), mats.brushedSteel);
  rimB.position.set(0, -H / 2 + 0.06, D / 2 - 0.025);
  bodyGroup.add(rimB);
  centerOffset.add(bodyGroup);
  registerPart("body", bodyGroup, new THREE.Vector3(0, 0, -0.55));

  const mplateGroup = new THREE.Group();
  mplateGroup.position.z = -D / 2 + 0.19;
  const plate = new THREE.Mesh(new THREE.BoxGeometry(W - 0.24, H - 0.24, 0.03), mats.galvanized);
  mplateGroup.add(plate);
  for (const sx of [-W / 2 + 0.22, W / 2 - 0.22]) {
    for (const sy of [-H / 2 + 0.22, H / 2 - 0.22]) {
      const standoff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 12), mats.signalOrange);
      standoff.rotation.x = Math.PI / 2;
      standoff.position.set(sx, sy, -0.08);
      mplateGroup.add(standoff);
    }
  }
  for (const dy of [-0.55, 0.45]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(W - 0.5, 0.11, 0.03), mats.machinedAlu);
    rail.position.set(0, dy, 0.03);
    mplateGroup.add(rail);
  }
  const breaker = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.12), mats.cobaltMotor);
  breaker.position.set(-0.35, 0.45, 0.09);
  mplateGroup.add(breaker);
  const terminal = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 0.09), mats.signalOrange);
  terminal.position.set(0.22, -0.55, 0.075);
  mplateGroup.add(terminal);
  centerOffset.add(mplateGroup);
  registerPart("mplate", mplateGroup, new THREE.Vector3(0, 0, 0.22));

  const gasketGroup = new THREE.Group();
  gasketGroup.position.z = D / 2 + 0.005;
  const gTop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.045, 0.03), mats.rubberBlack);
  gTop.position.y = H / 2 - 0.06;
  gasketGroup.add(gTop);
  const gBot = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.045, 0.03), mats.rubberBlack);
  gBot.position.y = -H / 2 + 0.06;
  gasketGroup.add(gBot);
  const gLeft = new THREE.Mesh(new THREE.BoxGeometry(0.045, H - 0.12, 0.03), mats.rubberBlack);
  gLeft.position.x = -W / 2 + 0.06;
  gasketGroup.add(gLeft);
  const gRight = new THREE.Mesh(new THREE.BoxGeometry(0.045, H - 0.12, 0.03), mats.rubberBlack);
  gRight.position.x = W / 2 - 0.06;
  gasketGroup.add(gRight);
  centerOffset.add(gasketGroup);
  registerPart("gasket", gasketGroup, new THREE.Vector3(0, 0, 0.52));

  const doorPivot = new THREE.Group();
  doorPivot.position.set(-W / 2 + 0.015, 0, D / 2 + 0.03);
  centerOffset.add(doorPivot);

  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(W - 0.03, H - 0.03, 0.055), mats.cabinetGray);
  doorPanel.position.set(W / 2 - 0.015, 0, 0.025);
  doorPivot.add(doorPanel);
  const doorBadge = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.015), mats.signalOrange);
  doorBadge.position.set(W / 2 - 0.015, H / 2 - 0.36, 0.056);
  doorPivot.add(doorBadge);
  registerPart("door", doorPivot, new THREE.Vector3(-0.08, 0, 0.95));

  const latchesGroup = new THREE.Group();
  for (const ly of [-0.68, 0.68]) {
    const latch = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 24), mats.darkAnodized);
    latch.rotation.x = Math.PI / 2;
    latch.position.set(W - 0.18, ly, 0.068);
    latchesGroup.add(latch);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.09, 0.02), mats.signalOrange);
    slot.position.set(W - 0.18, ly, 0.094);
    latchesGroup.add(slot);
  }
  doorPivot.add(latchesGroup);
  registerPart("latches", latchesGroup, new THREE.Vector3(0.25, 0, 0.38));

  const glandGroup = new THREE.Group();
  glandGroup.position.set(0, -H / 2 - 0.012, 0);
  const glandPlate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.035, 0.5), mats.brushedSteel);
  glandGroup.add(glandPlate);
  for (const gx of [-0.32, 0, 0.32]) {
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 6), mats.rubberBlack);
    nut.position.set(gx, -0.025, 0);
    glandGroup.add(nut);
  }
  centerOffset.add(glandGroup);
  registerPart("gland", glandGroup, new THREE.Vector3(0, -0.55, 0));

  const bracketsGroup = new THREE.Group();
  for (const sx of [-W / 2 + 0.22, W / 2 - 0.22]) {
    for (const sy of [-H / 2 - 0.09, H / 2 + 0.09]) {
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.08), mats.darkAnodized);
      br.position.set(sx, sy, -D / 2 - 0.03);
      bracketsGroup.add(br);
    }
  }
  centerOffset.add(bracketsGroup);
  registerPart("brackets", bracketsGroup, new THREE.Vector3(0, 0, -1.05));

  const rig: CabinetRig = { doorPivot };
  return { root, partGroups, explodeEntries, rig };
}

export function CadThreeViewport({
  modelKind,
  stlUrl,
  shaderMode,
  playing,
  explode,
  hiddenIds,
  hoveredPartId,
  cameraPreset,
  resetSignal,
  fallbackImage,
  fallbackVideo,
  loadingLabel,
  orbitHint,
}: CadThreeViewportProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [loadingStl, setLoadingStl] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const stateRef = useRef({
    shaderMode,
    playing,
    explode,
    hiddenIds,
    hoveredPartId,
    cameraPreset,
    targetLerp: false,
  });

  useEffect(() => {
    stateRef.current.shaderMode = shaderMode;
    stateRef.current.playing = playing;
    stateRef.current.explode = explode;
    stateRef.current.hiddenIds = hiddenIds;
    stateRef.current.hoveredPartId = hoveredPartId;
  }, [shaderMode, playing, explode, hiddenIds, hoveredPartId]);

  useEffect(() => {
    stateRef.current.cameraPreset = cameraPreset;
    stateRef.current.targetLerp = true;
  }, [cameraPreset, resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = createKeyShotEnvScene();
    const envTex = pmrem.fromScene(envScene, 0.03).texture;
    scene.environment = envTex;
    envScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    });

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    const initialPreset = CAMERA_PRESETS[stateRef.current.cameraPreset];
    camera.position.set(...initialPreset.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2.2;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(...initialPreset.target);
    controls.update();

    const onStartInteract = () => {
      stateRef.current.targetLerp = false;
    };
    controls.addEventListener("start", onStartInteract);

    // KeyShot Studio Directional Key + Rim + Hemisphere Lighting
    const hemi = new THREE.HemisphereLight(0xdce6f5, 0x141820, 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(5.5, 7.5, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdce8f8, 2.5);
    rimLight.position.set(-5.5, 4.2, -4.5);
    scene.add(rimLight);

    const warmRim = new THREE.DirectionalLight(0xe8a87c, 1.45);
    warmRim.position.set(4.2, 2.5, -5.0);
    scene.add(warmRim);

    // Subtle Obsidian Technical Grid + Soft Contact Shadow Plane
    const grid = new THREE.GridHelper(10, 20, 0x242833, 0x14171f);
    grid.position.y = 0;
    scene.add(grid);

    const shadowTex = createContactShadowTexture();
    const shadowMat = shadowTex
      ? new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
        })
      : null;
    const shadowGeo = shadowMat ? new THREE.PlaneGeometry(5.2, 5.2) : null;
    if (shadowGeo && shadowMat) {
      const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = 0.002;
      scene.add(shadowPlane);
    }

    const mats = makePBRMaterials();
    const matList = Object.values(mats);
    const baseMaterialSnapshot = new Map<
      THREE.Mesh,
      THREE.Material | THREE.Material[]
    >();

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xd4824e,
      wireframe: true,
      transparent: true,
      opacity: 0.78,
    });
    const xrayMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 0.1,
      roughness: 0.15,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const highlightMat = new THREE.MeshStandardMaterial({
      color: 0xd4824e,
      emissive: 0xd4824e,
      emissiveIntensity: 0.42,
      metalness: 0.65,
      roughness: 0.22,
    });
    const feaMat = makeFeaMaterial();

    let activeRoot: THREE.Group | null = null;
    let partGroups = new Map<string, THREE.Object3D[]>();
    let explodeEntries: ExplodeEntry[] = [];
    let robotRig: RobotRig | null = null;
    let cabinetRig: CabinetRig | null = null;
    let stlMesh: THREE.Mesh | null = null;
    let stlMat: THREE.MeshStandardMaterial | null = null;
    let disposed = false;

    const recordOriginalMaterials = (rootObj: THREE.Object3D) => {
      rootObj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          baseMaterialSnapshot.set(m, m.material);
        }
      });
    };

    if (modelKind === "procedural-robot") {
      setLoadingStl(false);
      const built = buildRobotArm(mats);
      activeRoot = built.root;
      partGroups = built.partGroups;
      explodeEntries = built.explodeEntries;
      robotRig = built.rig;
      recordOriginalMaterials(activeRoot);
      scene.add(activeRoot);
    } else if (modelKind === "procedural-cabinet") {
      setLoadingStl(false);
      const built = buildIp65Cabinet(mats);
      activeRoot = built.root;
      partGroups = built.partGroups;
      explodeEntries = built.explodeEntries;
      cabinetRig = built.rig;
      recordOriginalMaterials(activeRoot);
      scene.add(activeRoot);
    } else if (modelKind === "stl-mesh" && stlUrl) {
      setLoadingStl(true);
      setLoadPct(0);
      const loader = new STLLoader();
      loader.load(
        stlUrl,
        (geometry) => {
          if (disposed) {
            geometry.dispose();
            return;
          }
          geometry.computeVertexNormals();
          geometry.center();
          geometry.computeBoundingBox();
          const box = geometry.boundingBox;
          const size = new THREE.Vector3();
          if (box) box.getSize(size);
          const maxDim = Math.max(size.x, size.y, size.z, 0.001);
          const scale = 3.25 / maxDim;

          // Brushed steel PBR finish matching KeyShot studio stage
          const stlMaterial = new THREE.MeshStandardMaterial({
            color: 0xcad2dc,
            metalness: 0.95,
            roughness: 0.2,
            envMapIntensity: 1.45,
          });
          stlMat = stlMaterial;
          const mesh = new THREE.Mesh(geometry, stlMaterial);
          mesh.scale.setScalar(scale);
          // SolidWorks assemblies export Y-up; keep upright on studio floor
          mesh.updateMatrixWorld(true);
          const worldBox = new THREE.Box3().setFromObject(mesh);
          mesh.position.y -= worldBox.min.y;

          const group = new THREE.Group();
          group.add(mesh);
          activeRoot = group;
          stlMesh = mesh;
          recordOriginalMaterials(group);
          scene.add(group);
          setLoadingStl(false);
        },
        (evt) => {
          if (!disposed && evt.total > 0) {
            setLoadPct(Math.round((evt.loaded / evt.total) * 100));
          }
        },
        () => {
          if (!disposed) {
            setLoadingStl(false);
            setWebglError(true);
          }
        }
      );
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, entry.contentRect.width);
        const h = Math.max(100, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;
    let simTime = 0;
    let smoothExplode = 0;
    const goalPos = new THREE.Vector3();
    const goalTarget = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const s = stateRef.current;

      if (s.playing) simTime += dt;
      smoothExplode += (s.explode - smoothExplode) * Math.min(1, dt * 8);

      if (s.targetLerp) {
        const p = CAMERA_PRESETS[s.cameraPreset];
        goalPos.set(...p.pos);
        goalTarget.set(...p.target);
        camera.position.lerp(goalPos, Math.min(1, dt * 5.5));
        controls.target.lerp(goalTarget, Math.min(1, dt * 5.5));
        if (camera.position.distanceTo(goalPos) < 0.04) {
          s.targetLerp = false;
        }
      }

      if (robotRig) {
        robotRig.turretPivot.rotation.y = Math.sin(simTime * 0.55) * 0.65;
        robotRig.shoulderPivot.rotation.x = -0.32 + Math.sin(simTime * 0.85) * 0.14;
        robotRig.elbowPivot.rotation.x = 1.65 + Math.cos(simTime * 0.85) * 0.22;
        robotRig.forearmRollPivot.rotation.z = Math.sin(simTime * 1.1) * 0.4;
        robotRig.wristPivot.rotation.x = 0.25 + Math.sin(simTime * 1.3) * 0.22;
        const gripOpen = 0.06 + (Math.sin(simTime * 1.8) * 0.5 + 0.5) * 0.11;
        robotRig.jawLeft.position.x = -0.09 - gripOpen;
        robotRig.jawRight.position.x = 0.09 + gripOpen;
      }

      if (cabinetRig) {
        cabinetRig.doorPivot.rotation.y =
          -(Math.sin(simTime * 0.55 - 0.8) * 0.5 + 0.5) * 1.55;
      }

      if (stlMesh && s.playing) {
        stlMesh.parent!.rotation.y = simTime * 0.35;
      }

      for (const entry of explodeEntries) {
        entry.obj.position
          .copy(entry.base)
          .addScaledVector(entry.offset, smoothExplode);
      }

      const hiddenSet = new Set(s.hiddenIds);
      if (activeRoot) {
        activeRoot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const m = child as THREE.Mesh;
            let cur: THREE.Object3D | null = m;
            let pid: string | null = null;
            while (cur) {
              if (cur.userData.partId) {
                pid = cur.userData.partId;
                break;
              }
              cur = cur.parent;
            }
            if (pid && s.hoveredPartId === pid && s.shaderMode === "metallic") {
              m.material = highlightMat;
            } else if (s.shaderMode === "wireframe") {
              m.material = wireframeMat;
            } else if (s.shaderMode === "xray") {
              m.material = xrayMat;
            } else if (s.shaderMode === "fea") {
              m.material = feaMat;
            } else {
              const orig = baseMaterialSnapshot.get(m);
              if (orig) m.material = orig;
            }
          }
        });
      }

      partGroups.forEach((objs, id) => {
        const visible = !hiddenSet.has(id);
        for (const o of objs) o.visible = visible;
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener("start", onStartInteract);
      controls.dispose();
      envTex.dispose();
      pmrem.dispose();
      matList.forEach((m) => m.dispose());
      wireframeMat.dispose();
      xrayMat.dispose();
      highlightMat.dispose();
      feaMat.dispose();
      shadowTex?.dispose();
      shadowMat?.dispose();
      shadowGeo?.dispose();
      if (stlMat) stlMat.dispose();
      if (stlMesh) stlMesh.geometry.dispose();
      renderer.dispose();
    };
  }, [modelKind, stlUrl]);

  if (webglError) {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#0A0A0C]">
        {fallbackVideo ? (
          <video
            src={fallbackVideo}
            poster={fallbackImage}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-contain"
          />
        ) : (
          <img
            src={fallbackImage}
            alt="SolidWorks assembly preview"
            className="h-full w-full object-contain"
          />
        )}
      </div>
    );
  }

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.round(((e.clientX - rect.left) / rect.width - 0.5) * 800);
        const y = Math.round((0.5 - (e.clientY - rect.top) / rect.height) * 600);
        setCoords({ x, y });
      }}
      className="relative h-full w-full overflow-hidden bg-[#0A0A0C]"
    >
      {/* Three.js Canvas Mount */}
      <div
        ref={containerRef}
        className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Non-blocking STL loading overlay (Dark Matte) */}
      {loadingStl && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080808]/80 backdrop-blur-xs">
          <div className="w-56 rounded-xl border border-white/[0.1] bg-[#0E0E10] p-4 text-center shadow-xl">
            <p className="font-mono text-[11px] font-medium text-[#F5F5F5]">
              {loadingLabel}
            </p>
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#D4824E] transition-all duration-200"
                style={{ width: `${Math.max(12, loadPct)}%` }}
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-[#8E9099]">
              {loadPct > 0 ? `${loadPct}%` : "STL · SOLIDWORKS"}
            </p>
          </div>
        </div>
      )}

      {/* Live Orbit Hint + Pointer Coordinate HUD */}
      <div className="pointer-events-none absolute bottom-2.5 left-3 z-20 hidden rounded-full border border-white/[0.1] bg-[#080808]/75 px-3 py-1 font-mono text-[9px] font-medium tracking-[0.16em] text-[#A1A3AB] backdrop-blur-xs sm:block">
        {orbitHint}
      </div>

      <div className="pointer-events-none absolute top-2.5 right-3 z-20 hidden rounded-full border border-white/[0.08] bg-[#080808]/75 px-2.5 py-0.5 font-mono text-[9px] text-[#8E9099] backdrop-blur-xs sm:block">
        X:{coords.x}mm · Y:{coords.y}mm
      </div>

      {/* FEA von Mises Stress Legend Bar */}
      {shaderMode === "fea" && (
        <div className="pointer-events-none absolute right-3 bottom-2.5 z-20 w-44 rounded-lg border border-white/[0.12] bg-[#0E0E10]/90 p-2.5 shadow-md backdrop-blur-xs">
          <div className="mb-1 flex items-center justify-between font-mono text-[9px] font-semibold tracking-wider text-[#F5F5F5] uppercase">
            <span>von Mises (Sim)</span>
            <span className="text-[#ef4444]">MPa</span>
          </div>
          <div
            className="h-1.5 w-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg, #1d4ed8 0%, #06b6d4 25%, #22c55e 50%, #eab308 75%, #ef4444 100%)",
            }}
          />
          <div className="mt-1 flex justify-between font-mono text-[8px] text-[#8E9099]">
            <span>0.0</span>
            <span>65</span>
            <span>130</span>
            <span>195+</span>
          </div>
        </div>
      )}
    </div>
  );
}
