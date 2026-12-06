"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export interface AvatarMotionState {
  bodyYaw: number;
  headYaw: number;
  headPitch: number;
  headRoll: number;
  torsoLean: number;
  relaxAmount: number;
  phoneAmount: number;
}

const EYE_L_CENTER: [number, number, number] = [-0.0315, 0.014, 0.0735];
const EYE_R_CENTER: [number, number, number] = [0.0315, 0.014, 0.0735];

function smoothstep(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function gauss(x: number, y: number, cx: number, cy: number, sx: number, sy: number): number {
  const dx = (x - cx) / sx;
  const dy = (y - cy) / sy;
  return Math.exp(-(dx * dx + dy * dy));
}

function sampleSkullSurface(theta: number, yTarget: number): [number, number, number] {
  const rx = 0.076;
  const ry = 0.112;
  const rz = 0.095;
  const cosP = Math.max(-0.96, Math.min(0.999, yTarget / ry));
  const sinP = Math.sin(Math.acos(cosP));
  const radial = Math.pow(Math.max(sinP, 1e-5), 0.78);
  const x = rx * radial * Math.sin(theta);
  const y = yTarget;
  let z = rz * radial * Math.cos(theta);
  const foreheadSlope = smoothstep(0.042, 0.102, y) * smoothstep(0.01, 0.06, z);
  z -= foreheadSlope * 0.008;
  return [x, y, z];
}

function headZAt(x: number, y: number): number {
  const rx = 0.076;
  const ry = 0.112;
  const rz = 0.095;
  const cosP = Math.max(-0.96, Math.min(0.999, y / ry));
  const sinP = Math.sin(Math.acos(cosP));
  const radial = Math.pow(Math.max(sinP, 1e-5), 0.78);
  const sinT = Math.max(-0.98, Math.min(0.98, x / Math.max(rx * radial, 1e-5)));
  const cosT = Math.sqrt(Math.max(0, 1 - sinT * sinT));
  let z = rz * radial * cosT;
  const foreheadSlope = smoothstep(0.042, 0.102, y) * smoothstep(0.01, 0.06, z);
  z -= foreheadSlope * 0.008;
  const frontMask = smoothstep(-0.01, 0.03, z);
  const brow =
    0.0082 * Math.exp(-Math.pow((y - 0.03) / 0.011, 2)) * Math.exp(-Math.pow(x / 0.048, 2)) +
    0.0028 * gauss(x, y, 0, 0.025, 0.013, 0.009);
  return z + frontMask * brow;
}

function buildIndexedGrid(
  segU: number,
  segV: number,
  positions: number[],
  uvs: number[],
  flipWinding = false
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const indices: number[] = [];
  const stride = segU + 1;
  for (let r = 0; r < segV; r++) {
    for (let c = 0; c < segU; c++) {
      const a = r * stride + c;
      const b = a + 1;
      const cIdx = (r + 1) * stride + c;
      const d = cIdx + 1;
      if (flipWinding) {
        indices.push(a, d, b, a, cIdx, d);
      } else {
        indices.push(a, b, d, a, d, cIdx);
      }
    }
  }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** High-density anatomically sculpted head locked to `human-skin-map.png` UV coordinates. */
function createAnatomicalHeadGeometry(): THREE.BufferGeometry {
  const segU = 96;
  const segV = 76;
  const positions: number[] = [];
  const uvs: number[] = [];

  const rx = 0.076;
  const ry = 0.112;
  const rz = 0.095;
  const sideEdge = Math.PI * 0.45;
  const edgeUL = 0.5 + (0.75 * (-rx / 0.076) + 0.25 * (-sideEdge / 1.15)) * 0.286;
  const edgeUR = 0.5 + (0.75 * (rx / 0.076) + 0.25 * (sideEdge / 1.15)) * 0.286;

  for (let iv = 0; iv <= segV; iv++) {
    const tV = iv / segV;
    const phi = (1 - tV) * Math.PI;
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);
    const radial = Math.pow(Math.max(sinP, 1e-5), 0.78);

    for (let iu = 0; iu <= segU; iu++) {
      const tU = iu / segU;
      const theta = (tU - 0.5) * Math.PI * 2;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      let x = rx * radial * sinT;
      const y = ry * cosP;
      let z = rz * radial * cosT;

      const foreheadSlope = smoothstep(0.042, 0.102, y) * smoothstep(0.01, 0.06, z);
      z -= foreheadSlope * 0.008;

      const jawT = smoothstep(0.015, -0.105, y);
      x *= 1 - jawT * 0.15;
      const gonial = gauss(Math.abs(x), y, 0.055, -0.06, 0.017, 0.024) * smoothstep(-0.04, 0.03, z);
      x += Math.sign(x) * gonial * 0.0065;
      z += gonial * 0.004;

      const submalar = gauss(Math.abs(x), y, 0.046, -0.042, 0.017, 0.018) * smoothstep(0.01, 0.05, z);
      z -= submalar * 0.0035;
      if (z > 0) {
        z *= 1 - smoothstep(-0.076, -0.112, y) * 0.14;
      }

      const frontMask = smoothstep(-0.01, 0.03, z);
      const brow =
        0.0082 * Math.exp(-Math.pow((y - 0.03) / 0.011, 2)) * Math.exp(-Math.pow(x / 0.048, 2)) +
        0.0028 * gauss(x, y, 0, 0.025, 0.013, 0.009);
      const eyeSocketL = -0.0155 * gauss(x, y, -0.0315, 0.014, 0.0165, 0.0115);
      const eyeSocketR = -0.0155 * gauss(x, y, 0.0315, 0.014, 0.0165, 0.0115);

      const noseBridge =
        0.0145 *
        Math.exp(-Math.pow(x / 0.0095, 2)) *
        smoothstep(0.026, 0.002, y) *
        smoothstep(-0.028, -0.01, y);
      const noseTip = 0.0165 * gauss(x, y, 0, -0.018, 0.0115, 0.0105);
      const nostrilL = 0.0085 * gauss(x, y, -0.0115, -0.022, 0.0065, 0.006);
      const nostrilR = 0.0085 * gauss(x, y, 0.0115, -0.022, 0.0065, 0.006);
      const alarL = -0.0028 * gauss(x, y, -0.018, -0.019, 0.0045, 0.007);
      const alarR = -0.0028 * gauss(x, y, 0.018, -0.019, 0.0045, 0.007);
      const subnasale = -0.0055 * gauss(x, y, 0, -0.032, 0.014, 0.0045);

      const cheekL = 0.0065 * gauss(x, y, -0.048, -0.006, 0.02, 0.017);
      const cheekR = 0.0065 * gauss(x, y, 0.048, -0.006, 0.02, 0.017);

      const mouthBarrel = 0.0065 * gauss(x, y, 0, -0.056, 0.03, 0.025);
      const upperLip = 0.0065 * gauss(x, y, 0, -0.05, 0.019, 0.0052);
      const lipGroove = -0.0038 * gauss(x, y, 0, -0.058, 0.02, 0.0024);
      const lowerLip = 0.006 * gauss(x, y, 0, -0.064, 0.016, 0.0055);
      const chinCleft = -0.004 * gauss(x, y, 0, -0.076, 0.017, 0.006);
      const chinPad = 0.0072 * gauss(x, y, 0, -0.094, 0.022, 0.014);

      z +=
        frontMask *
        (brow +
          eyeSocketL +
          eyeSocketR +
          noseBridge +
          noseTip +
          nostrilL +
          nostrilR +
          alarL +
          alarR +
          subnasale +
          cheekL +
          cheekR +
          mouthBarrel +
          upperLip +
          lipGroove +
          lowerLip +
          chinCleft +
          chinPad);

      positions.push(x, y, z);

      const blendPlanar = 0.75 * (x / 0.076);
      const blendAngle = 0.25 * (theta / 1.15);
      const frontU = 0.5 + (blendPlanar + blendAngle) * 0.286;
      let u = frontU;
      if (theta < -sideEdge) {
        const w = (-theta - sideEdge) / (Math.PI - sideEdge);
        u = edgeUL * (1 - w) + 0.04 * w;
      } else if (theta > sideEdge) {
        const w = (theta - sideEdge) / (Math.PI - sideEdge);
        u = edgeUR * (1 - w) + 0.96 * w;
      }
      u = Math.max(0.01, Math.min(0.99, u));
      const v = Math.max(0.01, Math.min(0.99, 0.517 + y / 0.326));
      uvs.push(u, v);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, false);
}

/** Eyeball sphere centered at origin (r=0.0108) with front-planar iris UVs (`human-iris-map.png`). */
function createEyeballGeometry(): THREE.BufferGeometry {
  const segU = 28;
  const segV = 22;
  const r = 0.0108;
  const positions: number[] = [];
  const uvs: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const phi = (iv / segV) * Math.PI;
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);
    for (let iu = 0; iu <= segU; iu++) {
      const theta = (iu / segU - 0.5) * Math.PI * 2;
      const x = r * sinP * Math.sin(theta);
      const y = r * cosP;
      const z = r * sinP * Math.cos(theta);
      positions.push(x, y, z);
      if (z > 0) {
        uvs.push(0.5 + (x / r) * 0.45, 0.5 + (y / r) * 0.45);
      } else {
        uvs.push(0.05, 0.05);
      }
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, true);
}

/** Almond eyelid shell centered around eyeball origin `(0,0,0)` so upper lid can pivot to blink! */
function createEyelidGeometry(eyeX: number, isUpper: boolean): THREE.BufferGeometry {
  const segU = 26;
  const segV = 10;
  const positions: number[] = [];
  const uvs: number[] = [];
  const rLid = 0.0124;

  for (let iv = 0; iv <= segV; iv++) {
    const tV = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const tU = iu / segU;
      // Wide flange (27.4mm) encloses outer sclera at oblique views; aperture arches over center 23.5mm
      const dx = (tU - 0.5) * 0.0274;
      const tAperture = Math.max(-1, Math.min(1, ((tU - 0.5) * 2.0 * 0.0274) / 0.0235));
      const arch = Math.pow(Math.max(0, Math.cos(tAperture * Math.PI * 0.5)), 0.85);
      const cornerTilt = tAperture * 0.00045 * (eyeX > 0 ? 1 : -1);
      const yCorner = -0.0004 + cornerTilt;

      const yRim = isUpper ? yCorner + arch * 0.0034 : yCorner - arch * 0.0022;
      const yOuter = isUpper ? yCorner + 0.0028 + arch * 0.0086 : yCorner - 0.0024 - arch * 0.0062;
      const y = yRim * (1 - tV) + yOuter * tV;

      const sq = Math.max(0.000018, rLid * rLid - dx * dx - y * y);
      const z = Math.sqrt(sq) - Math.pow(dx / 0.014, 2) * 0.0005;

      positions.push(dx, y, z);
      // Sample matching cheek/orbital skin tone from `human-skin-map.png`
      uvs.push(0.30, 0.48);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, !isUpper);
}

/** Crisp dark upper/lower eyeline / eyelash rim hugging the almond eyelid edge. */
function createEyelashRimGeometry(eyeX: number, isUpper: boolean): THREE.BufferGeometry {
  const segU = 26;
  const segV = 3;
  const positions: number[] = [];
  const uvs: number[] = [];
  const rLash = 0.0127;

  for (let iv = 0; iv <= segV; iv++) {
    const tV = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const tU = iu / segU;
      const dx = (tU - 0.5) * 0.0235;
      const arch = Math.pow(Math.max(0, Math.cos((tU - 0.5) * Math.PI)), 0.85);
      const cornerTilt = (tU - 0.5) * 0.0008 * (eyeX > 0 ? 1 : -1);
      const yCorner = -0.0004 + cornerTilt;

      const y = isUpper
        ? yCorner + arch * 0.0034 + tV * 0.0011 * (0.25 + 0.75 * arch)
        : yCorner - arch * 0.0022 - tV * 0.00055 * (0.25 + 0.75 * arch);
      const sq = Math.max(0.000016, rLash * rLash - dx * dx - y * y);
      const z = Math.sqrt(sq) + 0.00025 - Math.pow(dx / 0.013, 2) * 0.0004;

      positions.push(dx, y, z);
      uvs.push(tU, tV);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, !isUpper);
}

/** Tapered 3D arched eyebrow flush against `headZAt(x, y) + 0.0012`. */
function createEyebrowGeometry(side: number): THREE.BufferGeometry {
  const segU = 20;
  const segV = 8;
  const positions: number[] = [];
  const uvs: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const tV = (iv / segV) * Math.PI * 2;
    for (let iu = 0; iu <= segU; iu++) {
      const tU = iu / segU;
      const xc = side * (0.013 + tU * 0.035);
      const yc = 0.0285 + 0.0055 * Math.sin(tU * Math.PI * 0.82) - tU * 0.0022;
      const zc = headZAt(xc, yc) + 0.0012;
      const rad = 0.0031 * (1 - 0.58 * tU * tU);

      positions.push(xc, yc + rad * Math.sin(tV) * 0.9, zc + rad * Math.cos(tV) * 0.65);
      uvs.push(tU, iv / segV);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, side < 0);
}

/** Sculpted ear shell with concha hollow and helical outer rim. */
function createCarvedEarGeometry(side: number): THREE.BufferGeometry {
  const segU = 22;
  const segV = 22;
  const positions: number[] = [];
  const uvs: number[] = [];
  const ang = side * 0.24;
  const cosA = Math.cos(ang);
  const sinA = Math.sin(ang);

  for (let iv = 0; iv <= segV; iv++) {
    const v = (iv / segV) * Math.PI;
    for (let iu = 0; iu <= segU; iu++) {
      const u = (iu / segU) * Math.PI * 2;
      let ex = 0.0085 * Math.sin(v) * Math.cos(u);
      const ey = 0.025 * Math.cos(v);
      const ez = 0.0155 * Math.sin(v) * Math.sin(u);

      const lateral = smoothstep(0, 0.004, side * ex);
      const r2d = Math.sqrt(Math.pow(ey / 0.025, 2) + Math.pow(ez / 0.0155, 2));
      const concha = -0.0055 * lateral * Math.exp(-Math.pow((r2d - 0.25) / 0.35, 2));
      const helix = 0.003 * lateral * Math.exp(-Math.pow((r2d - 0.85) / 0.18, 2));
      ex += side * (concha + helix);

      const rxPos = ex * cosA - ez * sinA + side * 0.072;
      const rzPos = ex * sinA + ez * cosA - 0.022;
      positions.push(rxPos, ey - 0.004, rzPos);
      uvs.push(0.24, 0.45);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, false);
}

/** Swept short developer hairstyle with side part, temporal recession, sideburns, and strand volume. */
function createSidePartHairGeometry(): THREE.BufferGeometry {
  const segU = 96;
  const segV = 48;
  const positions: number[] = [];
  const uvs: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const tV = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const tU = iu / segU;
      const theta = (tU - 0.5) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      const frontW = Math.pow(Math.max(0, cosT), 1.1);
      const backW = Math.pow(Math.max(0, -cosT), 1.2);
      const sideW = Math.max(0, 1 - frontW - backW);

      const templeRecede = Math.exp(-Math.pow((Math.abs(theta) - 0.62) / 0.25, 2)) * 0.008;
      const sideburnDrop =
        (Math.exp(-Math.pow((theta - 1.25) / 0.14, 2)) +
          Math.exp(-Math.pow((theta + 1.25) / 0.14, 2))) *
        0.028;
      const hairlineY = (0.056 + templeRecede) * frontW + 0.02 * sideW - 0.068 * backW - sideburnDrop;

      const ySkull = hairlineY * (1 - tV) + 0.112 * tV;
      const [sx0, sy, sz0] = sampleSkullSurface(theta, ySkull);
      const apexClose = smoothstep(0.88, 1.0, tV);
      const sx = sx0 * (1 - apexClose);
      const sz = sz0 * (1 - apexClose);

      const outThick = smoothstep(0.0, 0.28, tV);
      const embed = (1 - smoothstep(0.0, 0.08, tV)) * 0.002;
      const topVol = smoothstep(0.05, 0.098, sy);
      const partLine =
        -0.0045 *
        Math.exp(-Math.pow((sx + 0.038) / 0.009, 2)) *
        smoothstep(-0.02, 0.07, sz) *
        topVol;
      const quiffSweep = Math.exp(-Math.pow((sx - 0.012) / 0.062, 2)) * smoothstep(0.01, 0.08, sz);
      const radialThick = (0.0032 * sideW + 0.0045 * backW + 0.0085 * frontW) * outThick;
      const topLift = (0.0095 + 0.0115 * quiffSweep + partLine - 0.0035 * backW) * topVol * outThick;
      const frontOver = 0.012 * quiffSweep * topVol * frontW * outThick;

      const rimFade = smoothstep(0.04, 0.24, tV) * (1 - apexClose);
      const strandPhase = sx * 135 + sz * 50 + Math.sin(sz * 24) * 2;
      const fineStrands = 0.0018 * Math.sin(strandPhase) + 0.001 * Math.cos(strandPhase * 2.2);

      const x = sx + (radialThick + fineStrands * 0.55 - embed) * sinT * (1 - apexClose * 0.5);
      const y = sy + topLift + Math.abs(fineStrands) * 0.45 * rimFade;
      const z = sz + (radialThick + fineStrands * 0.55 - embed) * cosT * (1 - apexClose * 0.5) + frontOver;

      positions.push(x, y, z);
      uvs.push((tU * 2) % 1, tV);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, false);
}

/** Athletic sculpted chest & inner crew-neck tee silhouette (`y = 0.01 .. 0.47`). */
function createInnerCrewTeeGeometry(): THREE.BufferGeometry {
  const segU = 52;
  const segV = 30;
  const positions: number[] = [];
  const uvs: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV;
    const y = 0.01 + t * 0.46;

    // Athletic chest / lats / shoulders taper
    const waistW = 0.158;
    const chestW = 0.194;
    const shoulderTap = smoothstep(0.84, 1.0, t);
    const rx = (waistW + Math.sin(Math.pow(t, 0.85) * Math.PI * 0.82) * (chestW - waistW)) * (1 - shoulderTap * 0.52);

    const rz = (0.104 + Math.sin(t * Math.PI * 0.85) * 0.026) * (1 - shoulderTap * 0.36);
    const zShift = Math.sin(t * Math.PI) * 0.008;

    for (let iu = 0; iu <= segU; iu++) {
      const uFrac = iu / segU;
      const theta = (uFrac - 0.5) * Math.PI * 2;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Subtle pectoral cleavage & upper sternal contour
      const frontW = Math.max(0, cosT);
      const pecMask = smoothstep(0.42, 0.72, t) * (1 - smoothstep(0.78, 0.96, t));
      const pecPad =
        pecMask *
        frontW *
        0.012 *
        Math.exp(-Math.pow((Math.abs(sinT) - 0.42) / 0.32, 2));
      const sternum = -pecMask * frontW * 0.004 * Math.exp(-Math.pow(sinT / 0.16, 2));

      const x = rx * sinT;
      const z = (rz + pecPad + sternum) * cosT + zShift;
      positions.push(x, y, z);
      uvs.push(uFrac * 2, t * 2);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, false);
}

/** Layered unbuttoned slate twill overshirt jacket leaving center front chest open to show crew tee! */
function createUnbuttonedOvershirtGeometry(): THREE.BufferGeometry {
  const segU = 56;
  const segV = 30;
  const positions: number[] = [];
  const uvs: number[] = [];

  // Open front spans from theta = +0.26 rad around the back to +2*PI - 0.26 rad
  const gapAngle = 0.24;
  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV;
    const y = 0.005 + t * 0.468;

    const waistW = 0.171;
    const chestW = 0.209;
    const shoulderTap = smoothstep(0.84, 1.0, t);
    const rx = (waistW + Math.sin(Math.pow(t, 0.85) * Math.PI * 0.82) * (chestW - waistW)) * (1 - shoulderTap * 0.50);
    const rz = (0.122 + Math.sin(t * Math.PI * 0.85) * 0.028) * (1 - shoulderTap * 0.34);
    const zShift = Math.sin(t * Math.PI) * 0.007;

    const topCollarOpen = smoothstep(0.75, 1.0, t) * 0.09;
    const thetaStart = gapAngle + topCollarOpen;
    const thetaEnd = Math.PI * 2 - (gapAngle + topCollarOpen);

    for (let iu = 0; iu <= segU; iu++) {
      const uFrac = iu / segU;
      const theta = thetaStart + uFrac * (thetaEnd - thetaStart);
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      const frontW = Math.max(0, cosT);
      const pecMask = smoothstep(0.42, 0.72, t) * (1 - smoothstep(0.78, 0.96, t));
      const pecDrape = pecMask * frontW * 0.008 * Math.exp(-Math.pow((Math.abs(sinT) - 0.42) / 0.32, 2));
      const drape = Math.sin(theta * 5.0 + t * 2.5) * 0.0022 * (1 - shoulderTap);
      const x = (rx + drape) * sinT;
      const z = (rz + pecDrape + drape) * cosT + zShift;

      positions.push(x, y, z);
      uvs.push(uFrac * 2.2, t * 2.0);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, false);
}

/** Anatomically tapered forearm mesh (`y = 0 .. -0.228`): proud flexor belly narrowing to oval wrist. */
function createAnatomicalForearmGeometry(startY: number, endY: number): THREE.BufferGeometry {
  const segU = 28;
  const segV = 18;
  const positions: number[] = [];
  const uvs: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV;
    const y = startY + (endY - startY) * t;
    // Muscle belly peaks near upper third (`t=0.2`), wrist tendons flatten slightly (`rz < rx`) at `t=1`
    const belly = Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.72) * 0.0055;
    const rx = 0.041 * (1 - t * 0.34) + belly;
    const rz = 0.038 * (1 - t * 0.45) + belly * 0.85;

    for (let iu = 0; iu <= segU; iu++) {
      const uFrac = iu / segU;
      const theta = uFrac * Math.PI * 2;
      positions.push(rx * Math.sin(theta), y, rz * Math.cos(theta));
      uvs.push(0.24, 0.44);
    }
  }

  return buildIndexedGrid(segU, segV, positions, uvs, false);
}

/** Beveled rectangular matte-black glasses frame. */
function createGlassesFrameGeometry(): THREE.BufferGeometry {
  const w = 0.022;
  const h = 0.0135;
  const r = 0.0045;
  const outer = new THREE.Shape();
  outer.moveTo(-w + r, -h);
  outer.lineTo(w - r, -h);
  outer.quadraticCurveTo(w, -h, w, -h + r);
  outer.lineTo(w, h - r);
  outer.quadraticCurveTo(w, h, w - r, h);
  outer.lineTo(-w + r, h);
  outer.quadraticCurveTo(-w, h, -w, h - r);
  outer.lineTo(-w, -h + r);
  outer.quadraticCurveTo(-w, -h, -w + r, -h);

  const hole = new THREE.Path();
  const iw = 0.0188;
  const ih = 0.0102;
  const ir = 0.003;
  hole.moveTo(-iw + ir, -ih);
  hole.lineTo(iw - ir, -ih);
  hole.quadraticCurveTo(iw, -ih, iw, -ih + ir);
  hole.lineTo(iw, ih - ir);
  hole.quadraticCurveTo(iw, ih, iw - ir, ih);
  hole.lineTo(-iw + ir, ih);
  hole.quadraticCurveTo(-iw, ih, -iw, ih - ir);
  hole.lineTo(-iw, -ih + ir);
  hole.quadraticCurveTo(-iw, -ih, -iw + ir, -ih);
  outer.holes.push(hole);

  return new THREE.ExtrudeGeometry(outer, {
    depth: 0.003,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.0008,
    bevelThickness: 0.0008,
  });
}

const FINGER_SPECS = [
  { x: -0.0195, proxLen: 0.022, distLen: 0.016, r: 0.0056 }, // Index / Pinky mirrored via side
  { x: -0.0068, proxLen: 0.025, distLen: 0.018, r: 0.0060 }, // Middle / Ring
  { x: 0.0068, proxLen: 0.023, distLen: 0.017, r: 0.0058 },
  { x: 0.0195, proxLen: 0.019, distLen: 0.014, r: 0.0050 },
];

interface SculptedHandProps {
  side: "left" | "right";
  skinMap: THREE.Texture;
  skinNormal: THREE.Texture;
  skinRoughness: THREE.Texture;
  fingerRefs: React.MutableRefObject<(THREE.Group | null)[]>;
  thumbRef: React.RefObject<THREE.Group>;
}

/** Articulated 5-fingered realistic hand with palm, thenar pad, knuckles, 2-segment fingers, and fingernails. */
function SculptedHand({
  side,
  skinMap,
  skinNormal,
  skinRoughness,
  fingerRefs,
  thumbRef,
}: SculptedHandProps) {
  const sSign = side === "right" ? 1 : -1;
  // Ordered pinky->index from palm X perspective
  const orderedSpecs = useMemo(
    () =>
      side === "right"
        ? FINGER_SPECS.map((f) => ({ ...f, x: -f.x })).reverse()
        : FINGER_SPECS,
    [side]
  );

  return (
    <group>
      {/* Sculpted Metacarpal Palm + Knuckle Ridge */}
      <mesh position={[0, -0.032, 0.004]} scale={[0.92, 1.0, 0.44]} castShadow receiveShadow>
        <boxGeometry args={[0.056, 0.068, 0.052]} />
        <meshPhysicalMaterial
          map={skinMap}
          normalMap={skinNormal}
          normalScale={new THREE.Vector2(0.14, 0.14)}
          roughnessMap={skinRoughness}
          roughness={0.55}
          sheen={0.22}
          sheenColor="#ffcdb2"
        />
      </mesh>

      {/* Rounded Dorsal Hand Bridge & Thenar (Thumb Muscle) Pad */}
      <mesh position={[sSign * 0.016, -0.026, 0.009]} rotation={[0.1, 0, sSign * -0.25]} scale={[0.85, 1.0, 0.72]} castShadow>
        <sphereGeometry args={[0.018, 14, 12]} />
        <meshPhysicalMaterial map={skinMap} roughness={0.55} sheen={0.2} sheenColor="#ffcdb2" />
      </mesh>

      {/* 4 Multi-Segment Articulated Fingers (Proximal + Distal Phalanx + Knuckle + Fingernail) */}
      {orderedSpecs.map((f, idx) => (
        <group
          key={idx}
          ref={(el) => {
            fingerRefs.current[idx] = el;
          }}
          position={[f.x, -0.063, 0.006]}
        >
          {/* MCP Knuckle */}
          <mesh scale={[1.0, 0.9, 0.9]} castShadow>
            <sphereGeometry args={[f.r * 1.06, 10, 8]} />
            <meshPhysicalMaterial map={skinMap} roughness={0.54} />
          </mesh>

          {/* Proximal Phalanx */}
          <mesh position={[0, -f.proxLen * 0.5, 0.002]} rotation={[0.14, 0, 0]} castShadow>
            <capsuleGeometry args={[f.r, f.proxLen * 0.65, 6, 10]} />
            <meshPhysicalMaterial map={skinMap} normalMap={skinNormal} normalScale={new THREE.Vector2(0.1, 0.1)} roughness={0.54} />
          </mesh>

          {/* Middle/Distal Phalanx + Fingernail Plate */}
          <group position={[0, -f.proxLen, 0.004]} rotation={[0.42, 0, 0]}>
            <mesh position={[0, -f.distLen * 0.5, 0.002]} castShadow>
              <capsuleGeometry args={[f.r * 0.88, f.distLen * 0.65, 6, 10]} />
              <meshPhysicalMaterial map={skinMap} roughness={0.54} />
            </mesh>
            {/* Subtle Natural Keratin Fingernail on Dorsal Tip */}
            <mesh position={[0, -f.distLen + 0.003, f.r * 0.78]} rotation={[0.08, 0, 0]}>
              <boxGeometry args={[f.r * 1.18, 0.0068, 0.0018]} />
              <meshPhysicalMaterial color="#ecc9bc" roughness={0.28} clearcoat={0.5} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Opposable 2-Segment Thumb */}
      <group
        ref={thumbRef}
        position={[sSign * 0.025, -0.036, 0.015]}
        rotation={[0.25, sSign * -0.45, sSign * -0.52]}
      >
        <mesh position={[0, -0.014, 0.002]} castShadow>
          <capsuleGeometry args={[0.0068, 0.018, 6, 10]} />
          <meshPhysicalMaterial map={skinMap} roughness={0.54} />
        </mesh>
        <group position={[0, -0.024, 0.004]} rotation={[0.28, 0, sSign * 0.15]}>
          <mesh position={[0, -0.009, 0.001]} castShadow>
            <capsuleGeometry args={[0.006, 0.013, 6, 10]} />
            <meshPhysicalMaterial map={skinMap} roughness={0.54} />
          </mesh>
          <mesh position={[0, -0.014, 0.0052]}>
            <boxGeometry args={[0.0075, 0.0062, 0.0018]} />
            <meshPhysicalMaterial color="#ecc9bc" roughness={0.28} clearcoat={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/**
 * Variety 2: High-Definition PBR Realistic Developer Avatar
 * Layered unbuttoned slate twill overshirt + dark crew tee + detailed sculpted anatomy.
 */
export default function RealisticCoderAvatar({
  motionRef,
}: {
  motionRef: React.MutableRefObject<AvatarMotionState>;
}) {
  const rootRef = useRef<THREE.Group>(null!);
  const torsoRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);

  // Animated eyeballs (micro-gaze) & upper eyelid pivots (anatomical blink along eye sphere)
  const leftEyeballRef = useRef<THREE.Mesh>(null!);
  const rightEyeballRef = useRef<THREE.Mesh>(null!);
  const leftUpperLidPivotRef = useRef<THREE.Group>(null!);
  const rightUpperLidPivotRef = useRef<THREE.Group>(null!);

  const rightShoulderRef = useRef<THREE.Group>(null!);
  const rightElbowRef = useRef<THREE.Group>(null!);
  const rightWristRef = useRef<THREE.Group>(null!);
  const leftShoulderRef = useRef<THREE.Group>(null!);
  const leftElbowRef = useRef<THREE.Group>(null!);
  const leftWristRef = useRef<THREE.Group>(null!);

  const rightFingersRef = useRef<(THREE.Group | null)[]>([]);
  const leftFingersRef = useRef<(THREE.Group | null)[]>([]);
  const rightThumbRef = useRef<THREE.Group>(null!);
  const leftThumbRef = useRef<THREE.Group>(null!);

  const heldPhoneGroupRef = useRef<THREE.Group>(null!);
  const phoneScreenMatRef = useRef<THREE.MeshStandardMaterial>(null!);

  const textures = useTexture({
    skinMap: "/textures/human-skin-map.png",
    skinNormal: "/textures/human-skin-normal.png",
    skinRoughness: "/textures/human-skin-roughness.png",
    irisMap: "/textures/human-iris-map.png",
    hairMap: "/textures/hair-map.png",
    hairNormal: "/textures/hair-normal.png",
    overshirtMap: "/textures/overshirt-map.png",
    overshirtNormal: "/textures/overshirt-normal.png",
    teeMap: "/textures/tee-map.png",
    teeNormal: "/textures/tee-normal.png",
  });

  useMemo(() => {
    textures.skinMap.colorSpace = THREE.SRGBColorSpace;
    textures.irisMap.colorSpace = THREE.SRGBColorSpace;
    textures.hairMap.colorSpace = THREE.SRGBColorSpace;
    textures.overshirtMap.colorSpace = THREE.SRGBColorSpace;
    textures.teeMap.colorSpace = THREE.SRGBColorSpace;

    textures.skinNormal.colorSpace = THREE.NoColorSpace;
    textures.skinRoughness.colorSpace = THREE.NoColorSpace;
    textures.hairNormal.colorSpace = THREE.NoColorSpace;
    textures.overshirtNormal.colorSpace = THREE.NoColorSpace;
    textures.teeNormal.colorSpace = THREE.NoColorSpace;

    [
      textures.hairMap,
      textures.hairNormal,
      textures.overshirtMap,
      textures.overshirtNormal,
      textures.teeMap,
      textures.teeNormal,
    ].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
    });
  }, [textures]);

  const geos = useMemo(() => {
    return {
      head: createAnatomicalHeadGeometry(),
      hair: createSidePartHairGeometry(),
      eyeball: createEyeballGeometry(),
      upperLidL: createEyelidGeometry(EYE_L_CENTER[0], true),
      lowerLidL: createEyelidGeometry(EYE_L_CENTER[0], false),
      upperLidR: createEyelidGeometry(EYE_R_CENTER[0], true),
      lowerLidR: createEyelidGeometry(EYE_R_CENTER[0], false),
      upperLashL: createEyelashRimGeometry(EYE_L_CENTER[0], true),
      lowerLashL: createEyelashRimGeometry(EYE_L_CENTER[0], false),
      upperLashR: createEyelashRimGeometry(EYE_R_CENTER[0], true),
      lowerLashR: createEyelashRimGeometry(EYE_R_CENTER[0], false),
      browL: createEyebrowGeometry(-1),
      browR: createEyebrowGeometry(1),
      earL: createCarvedEarGeometry(1),
      earR: createCarvedEarGeometry(-1),
      tee: createInnerCrewTeeGeometry(),
      overshirt: createUnbuttonedOvershirtGeometry(),
      forearm: createAnatomicalForearmGeometry(-0.045, -0.228),
      glassesFrame: createGlassesFrameGeometry(),
    };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const m = motionRef.current;

    const breath = Math.sin(t * 1.9);
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, m.bodyYaw, 6.5, delta);
      rootRef.current.position.y = 0.46 + breath * 0.0025;
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.x = THREE.MathUtils.damp(
        torsoRef.current.rotation.x,
        m.torsoLean + breath * 0.012,
        6.5,
        delta
      );
    }

    if (headRef.current) {
      const idleSwayY = Math.sin(t * 0.85) * 0.022;
      const idleNod = Math.sin(t * 1.3) * 0.012;
      headRef.current.rotation.y = THREE.MathUtils.damp(headRef.current.rotation.y, m.headYaw + idleSwayY, 7.0, delta);
      headRef.current.rotation.x = THREE.MathUtils.damp(headRef.current.rotation.x, m.headPitch + idleNod, 7.0, delta);
      headRef.current.rotation.z = THREE.MathUtils.damp(headRef.current.rotation.z, m.headRoll, 7.0, delta);
    }

    // Smooth curved anatomical blinking (rotates upper eyelid forward & down along cornea sphere)
    const blinkCycle = t % 4.1;
    const isBlinking = blinkCycle < 0.16;
    const blinkAmt = isBlinking ? Math.sin((blinkCycle / 0.16) * Math.PI) : 0;
    const lidPitch = blinkAmt * 0.36;
    if (leftUpperLidPivotRef.current && rightUpperLidPivotRef.current) {
      leftUpperLidPivotRef.current.rotation.x = lidPitch;
      rightUpperLidPivotRef.current.rotation.x = lidPitch;
    }

    // Subtle organic eyeball gaze micro-saccade toward screen/user
    const gazeY = Math.sin(t * 0.7) * 0.045;
    const gazeX = THREE.MathUtils.lerp(0.06, -0.02, m.relaxAmount) + Math.sin(t * 1.1) * 0.015;
    if (leftEyeballRef.current && rightEyeballRef.current) {
      leftEyeballRef.current.rotation.set(gazeX, gazeY, 0);
      rightEyeballRef.current.rotation.set(gazeX, gazeY, 0);
    }

    const activeWork = Math.max(0, 1 - m.relaxAmount) * Math.max(0, 1 - m.phoneAmount);
    const typeL = Math.sin(t * 8.5) * 0.045 * activeWork;
    const typeR = Math.sin(t * 8.5 + 1.8) * 0.045 * activeWork;

    // Preserved joint kinematics calibrated to desk (z=0.20) -> MagSafe phone (Contact)
    const rShX_base = THREE.MathUtils.lerp(-0.48, -0.12, m.relaxAmount);
    const rShY_base = THREE.MathUtils.lerp(0.0, -0.05, m.relaxAmount);
    const rShZ_base = THREE.MathUtils.lerp(-0.06, -0.14, m.relaxAmount);
    const rElX_base = THREE.MathUtils.lerp(-1.42 + typeR, -0.82, m.relaxAmount);
    const rElZ_base = THREE.MathUtils.lerp(0.14, 0.2, m.relaxAmount);
    const rWrX_base = THREE.MathUtils.lerp(0.12 - typeR * 0.6, 0.1, m.relaxAmount);

    const rShX = THREE.MathUtils.lerp(rShX_base, -1.62, m.phoneAmount);
    const rShY = THREE.MathUtils.lerp(rShY_base, 0.28, m.phoneAmount);
    const rShZ = THREE.MathUtils.lerp(rShZ_base, -0.42, m.phoneAmount);
    const rElX = THREE.MathUtils.lerp(rElX_base, -2.32, m.phoneAmount);
    const rElZ = THREE.MathUtils.lerp(rElZ_base, 0.12, m.phoneAmount);
    const rWrX = THREE.MathUtils.lerp(rWrX_base, -0.05, m.phoneAmount);
    const rWrZ = THREE.MathUtils.lerp(0.0, 0.1, m.phoneAmount);

    if (rightShoulderRef.current && rightElbowRef.current && rightWristRef.current) {
      rightShoulderRef.current.rotation.x = THREE.MathUtils.damp(rightShoulderRef.current.rotation.x, rShX, 7.5, delta);
      rightShoulderRef.current.rotation.y = THREE.MathUtils.damp(rightShoulderRef.current.rotation.y, rShY, 7.5, delta);
      rightShoulderRef.current.rotation.z = THREE.MathUtils.damp(rightShoulderRef.current.rotation.z, rShZ, 7.5, delta);
      rightElbowRef.current.rotation.x = THREE.MathUtils.damp(rightElbowRef.current.rotation.x, rElX, 7.5, delta);
      rightElbowRef.current.rotation.z = THREE.MathUtils.damp(rightElbowRef.current.rotation.z, rElZ, 7.5, delta);
      rightWristRef.current.rotation.x = THREE.MathUtils.damp(rightWristRef.current.rotation.x, rWrX, 7.5, delta);
      rightWristRef.current.rotation.z = THREE.MathUtils.damp(rightWristRef.current.rotation.z, rWrZ, 7.5, delta);
    }

    const leftRest = Math.min(1, Math.max(m.relaxAmount, m.phoneAmount));
    const lShX = THREE.MathUtils.lerp(-0.48, 0.04, leftRest);
    const lShZ = THREE.MathUtils.lerp(0.06, 0.16, leftRest);
    const lElX = THREE.MathUtils.lerp(-1.42 + typeL, -0.82, leftRest);
    const lElZ = THREE.MathUtils.lerp(-0.14, -0.2, leftRest);
    const lWrX = THREE.MathUtils.lerp(0.12 - typeL * 0.6, 0.1, leftRest);

    if (leftShoulderRef.current && leftElbowRef.current && leftWristRef.current) {
      leftShoulderRef.current.rotation.x = THREE.MathUtils.damp(leftShoulderRef.current.rotation.x, lShX, 7.5, delta);
      leftShoulderRef.current.rotation.z = THREE.MathUtils.damp(leftShoulderRef.current.rotation.z, lShZ, 7.5, delta);
      leftElbowRef.current.rotation.x = THREE.MathUtils.damp(leftElbowRef.current.rotation.x, lElX, 7.5, delta);
      leftElbowRef.current.rotation.z = THREE.MathUtils.damp(leftElbowRef.current.rotation.z, lElZ, 7.5, delta);
      leftWristRef.current.rotation.x = THREE.MathUtils.damp(leftWristRef.current.rotation.x, lWrX, 7.5, delta);
    }

    // Individual articulated finger typing taps + natural phone grip curl during Contact
    for (let i = 0; i < 4; i++) {
      const rf = rightFingersRef.current[i];
      if (rf) {
        const tap = Math.max(0, Math.sin(t * 11.2 + i * 1.45)) * 0.24 * activeWork;
        const phoneGrip = m.phoneAmount * 0.62;
        rf.rotation.x = 0.22 + tap + phoneGrip;
      }
      const lf = leftFingersRef.current[i];
      if (lf) {
        const tapL = Math.max(0, Math.sin(t * 10.6 + i * 1.6 + 0.9)) * 0.24 * activeWork;
        lf.rotation.x = 0.22 + tapL;
      }
    }
    if (rightThumbRef.current) {
      rightThumbRef.current.rotation.x = 0.25 + m.phoneAmount * 0.45;
    }

    // Synchronized held iPhone 16 Pro
    if (heldPhoneGroupRef.current && phoneScreenMatRef.current) {
      const showHeld = m.phoneAmount > 0.22;
      heldPhoneGroupRef.current.visible = showHeld;
      const s = THREE.MathUtils.smoothstep(m.phoneAmount, 0.22, 0.45);
      heldPhoneGroupRef.current.scale.setScalar(Math.max(0.01, s));
      phoneScreenMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        phoneScreenMatRef.current.emissiveIntensity,
        m.phoneAmount > 0.45 ? 1.8 : 0.2,
        7.0,
        delta
      );
    }
  });

  const skinMaterialProps = {
    map: textures.skinMap,
    normalMap: textures.skinNormal,
    normalScale: new THREE.Vector2(0.18, 0.18),
    roughnessMap: textures.skinRoughness,
    roughness: 0.56,
    sheen: 0.28,
    sheenColor: "#ffcdb2",
  };

  return (
    <group ref={rootRef} position={[0, 0.46, 0.42]} rotation={[0, Math.PI, 0]}>
      {/* ================= LOWER BODY (DARK CHINOS + MINIMALIST SNEAKERS) ================= */}
      <group>
        <mesh position={[0, 0.04, -0.01]} scale={[1.38, 0.72, 0.96]} castShadow receiveShadow>
          <sphereGeometry args={[0.115, 24, 18]} />
          <meshPhysicalMaterial color="#161922" roughness={0.85} sheen={0.25} />
        </mesh>

        {[-0.095, 0.095].map((xPos, idx) => (
          <group key={idx} position={[xPos, 0.025, 0.03]}>
            <mesh position={[0, 0, 0.145]} rotation={[Math.PI * 0.5 + 0.04, 0, 0]} castShadow receiveShadow>
              <capsuleGeometry args={[0.064, 0.27, 12, 20]} />
              <meshPhysicalMaterial color="#161922" roughness={0.85} sheen={0.25} />
            </mesh>
            <group position={[0, -0.015, 0.31]}>
              <mesh position={[0, -0.2, 0.015]} rotation={[-0.06, 0, 0]} castShadow receiveShadow>
                <capsuleGeometry args={[0.051, 0.32, 12, 20]} />
                <meshPhysicalMaterial color="#161922" roughness={0.85} sheen={0.25} />
              </mesh>
              <group position={[0, -0.425, 0.055]}>
                <mesh position={[0, -0.018, 0.01]} castShadow receiveShadow>
                  <boxGeometry args={[0.092, 0.024, 0.22]} />
                  <meshStandardMaterial color="#f1f5f9" roughness={0.55} />
                </mesh>
                <mesh position={[0, 0.012, -0.005]} castShadow>
                  <capsuleGeometry args={[0.044, 0.115, 10, 16]} />
                  <meshStandardMaterial color="#1e293b" roughness={0.78} />
                </mesh>
                <mesh position={[0, 0.014, 0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <capsuleGeometry args={[0.042, 0.075, 10, 16]} />
                  <meshStandardMaterial color="#1e293b" roughness={0.78} />
                </mesh>
              </group>
            </group>
          </group>
        ))}
      </group>

      {/* ================= LAYERED CHEST (CREW TEE + UNBUTTONED SLATE OVERSHIRT + COLLARBONES) ================= */}
      <group ref={torsoRef} position={[0, 0.06, 0]}>
        {/* Inner Fitted Crew-Neck Cotton Tee */}
        <mesh geometry={geos.tee} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={textures.teeMap}
            normalMap={textures.teeNormal}
            normalScale={new THREE.Vector2(0.35, 0.35)}
            roughness={0.88}
            sheen={0.24}
            sheenColor="#334155"
          />
        </mesh>

        {/* Ribbed Crew-Neck Tee Collar Ring Framing Lower Neck & Clavicles */}
        <mesh position={[0, 0.458, 0.008]} rotation={[Math.PI * 0.5 + 0.14, 0, 0]} castShadow>
          <torusGeometry args={[0.073, 0.011, 14, 34]} />
          <meshStandardMaterial map={textures.teeMap} roughness={0.85} />
        </mesh>

        {/* Outer Unbuttoned Slate-Gray Cotton Twill Overshirt */}
        <mesh geometry={geos.overshirt} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={textures.overshirtMap}
            normalMap={textures.overshirtNormal}
            normalScale={new THREE.Vector2(0.42, 0.42)}
            roughness={0.84}
            sheen={0.34}
            sheenColor="#64748b"
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Left & Right Unbuttoned Vertical Front Plackets + Matte Buttons */}
        {[-0.044, 0.044].map((px, idx) => (
          <group key={idx} position={[px, 0.22, 0.136]} rotation={[0.04, idx === 0 ? -0.22 : 0.22, idx === 0 ? -0.05 : 0.05]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.024, 0.36, 0.0075]} />
              <meshPhysicalMaterial
                map={textures.overshirtMap}
                normalMap={textures.overshirtNormal}
                roughness={0.84}
                sheen={0.32}
              />
            </mesh>
            {idx === 0 &&
              [0.12, 0.03, -0.06, -0.14].map((by, bi) => (
                <mesh key={bi} position={[0, by, 0.0045]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <cylinderGeometry args={[0.0062, 0.0062, 0.0028, 16]} />
                  <meshStandardMaterial color="#181c24" roughness={0.42} metalness={0.18} />
                </mesh>
              ))}
          </group>
        ))}

        {/* Folded Turn-Down Shirt Collar Around Upper Overshirt */}
        {[-1, 1].map((side, idx) => (
          <mesh
            key={idx}
            position={[side * 0.068, 0.452, 0.058]}
            rotation={[0.38, side * 0.48, side * -0.45]}
            castShadow
          >
            <boxGeometry args={[0.062, 0.044, 0.008]} />
            <meshPhysicalMaterial
              map={textures.overshirtMap}
              normalMap={textures.overshirtNormal}
              roughness={0.84}
              sheen={0.32}
            />
          </mesh>
        ))}
        {/* Rear Standing Overshirt Collar Band */}
        <mesh position={[0, 0.474, -0.01]} rotation={[Math.PI * 0.5 + 0.16, 0, 0]} castShadow>
          <torusGeometry args={[0.085, 0.017, 14, 34, Math.PI * 1.48]} />
          <meshPhysicalMaterial map={textures.overshirtMap} roughness={0.84} sheen={0.32} />
        </mesh>

        {/* Left Chest Stitched Pocket with Top Flap */}
        <group position={[0.095, 0.295, 0.118]} rotation={[0.06, 0.46, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.064, 0.072, 0.007]} />
            <meshPhysicalMaterial map={textures.overshirtMap} normalMap={textures.overshirtNormal} roughness={0.84} />
          </mesh>
          <mesh position={[0, 0.025, 0.003]} castShadow>
            <boxGeometry args={[0.066, 0.022, 0.005]} />
            <meshPhysicalMaterial map={textures.overshirtMap} roughness={0.82} />
          </mesh>
        </group>

        {/* Anatomical Neck + Clavicle / Collarbones + Throat Sculpt */}
        <group position={[0, 0.515, 0.006]}>
          {/* Muscular Tapered Neck Cylinder */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.046, 0.056, 0.125, 28]} />
            <meshPhysicalMaterial {...skinMaterialProps} />
          </mesh>
          {/* Left & Right Clavicle / Collarbone Ridges Visible Inside Crew Collar */}
          {[-1, 1].map((side, i) => (
            <mesh
              key={i}
              position={[side * 0.056, -0.058, 0.045]}
              rotation={[0.05, side * -0.25, side * 0.14]}
              scale={[1.0, 0.48, 0.65]}
            >
              <capsuleGeometry args={[0.011, 0.068, 8, 12]} />
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>
          ))}
          {/* Subtle Sternocleidomastoid Neck Tendons */}
          {[-1, 1].map((side, i) => (
            <mesh
              key={i}
              position={[side * 0.022, -0.006, 0.036]}
              rotation={[0.24, side * -0.22, side * 0.26]}
            >
              <capsuleGeometry args={[0.009, 0.072, 8, 10]} />
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>
          ))}
        </group>

        {/* ================= HIGH-DEF ANATOMICAL HEAD, BLINKING EYES, EARS & GLASSES ================= */}
        <group ref={headRef} position={[0, 0.625, 0.015]}>
          {/* Sculpted Realistic Head + Skin Pore PBR Maps */}
          <mesh geometry={geos.head} castShadow receiveShadow>
            <meshPhysicalMaterial {...skinMaterialProps} />
          </mesh>

          {/* Swept Dark Side-Part Hair + Sideburns + Natural Hairline */}
          <mesh geometry={geos.hair} castShadow receiveShadow>
            <meshPhysicalMaterial
              map={textures.hairMap}
              normalMap={textures.hairNormal}
              normalScale={new THREE.Vector2(0.45, 0.45)}
              roughness={0.72}
              sheen={0.32}
              sheenColor="#475569"
            />
          </mesh>

          {/* Carved 3D Left & Right Ears */}
          <mesh geometry={geos.earL} castShadow receiveShadow>
            <meshPhysicalMaterial {...skinMaterialProps} side={THREE.DoubleSide} />
          </mesh>
          <mesh geometry={geos.earR} castShadow receiveShadow>
            <meshPhysicalMaterial {...skinMaterialProps} side={THREE.DoubleSide} />
          </mesh>

          {/* Arched 3D Textured Eyebrows */}
          <mesh geometry={geos.browL} castShadow>
            <meshStandardMaterial
              map={textures.hairMap}
              normalMap={textures.hairNormal}
              roughness={0.78}
            />
          </mesh>
          <mesh geometry={geos.browR} castShadow>
            <meshStandardMaterial
              map={textures.hairMap}
              normalMap={textures.hairNormal}
              roughness={0.78}
            />
          </mesh>

          {/* Left & Right Eyes: Iris Eyeball + Glossy Cornea + Almond Eyelids + Eyelines + Blinking Pivot */}
          {[EYE_L_CENTER, EYE_R_CENTER].map((pos, idx) => {
            const isLeft = idx === 0;
            return (
              <group key={idx} position={pos}>
                {/* Textured Sclera + Radial Iris + Pupil Eyeball */}
                <mesh
                  ref={isLeft ? leftEyeballRef : rightEyeballRef}
                  geometry={geos.eyeball}
                >
                  <meshStandardMaterial map={textures.irisMap} roughness={0.22} metalness={0.0} />
                </mesh>

                {/* Glossy Clearcoat Outer Cornea Dome */}
                <mesh>
                  <sphereGeometry args={[0.01105, 22, 18]} />
                  <meshPhysicalMaterial
                    color="#ffffff"
                    transparent
                    opacity={0.14}
                    roughness={0.02}
                    clearcoat={1.0}
                    clearcoatRoughness={0.02}
                    depthWrite={false}
                  />
                </mesh>

                {/* Fixed Lower Eyelid + Lower Eyeline */}
                <mesh geometry={isLeft ? geos.lowerLidL : geos.lowerLidR} castShadow receiveShadow>
                  <meshPhysicalMaterial {...skinMaterialProps} />
                </mesh>
                <mesh geometry={isLeft ? geos.lowerLashL : geos.lowerLashR}>
                  <meshStandardMaterial color="#181210" roughness={0.78} />
                </mesh>

                {/* Animated Upper Eyelid + Upper Eyeline/Eyelash Rim (Rotates Downward to Blink!) */}
                <group ref={isLeft ? leftUpperLidPivotRef : rightUpperLidPivotRef}>
                  <mesh geometry={isLeft ? geos.upperLidL : geos.upperLidR} castShadow receiveShadow>
                    <meshPhysicalMaterial {...skinMaterialProps} />
                  </mesh>
                  <mesh geometry={isLeft ? geos.upperLashL : geos.upperLashR}>
                    <meshStandardMaterial color="#15100e" roughness={0.75} />
                  </mesh>
                </group>
              </group>
            );
          })}

          {/* Matte-Black Beveled Developer Eyeglasses */}
          <group position={[0, 0.0155, 0.097]}>
            {[-0.0315, 0.0315].map((gx, idx) => (
              <group key={idx} position={[gx, 0, 0]}>
                <mesh geometry={geos.glassesFrame} castShadow>
                  <meshStandardMaterial color="#111318" metalness={0.58} roughness={0.26} />
                </mesh>
                {/* Anti-Reflective Tinted Optical Lens */}
                <mesh position={[0, 0, 0.0018]}>
                  <planeGeometry args={[0.035, 0.019]} />
                  <meshPhysicalMaterial
                    color="#93c5fd"
                    transparent
                    opacity={0.11}
                    roughness={0.04}
                    clearcoat={1.0}
                    clearcoatRoughness={0.04}
                    depthWrite={false}
                  />
                </mesh>
                {/* Nose Pad Arm + Silicone Pad Resting Against Nose Bridge */}
                <mesh position={[idx === 0 ? 0.016 : -0.016, -0.004, -0.002]} rotation={[0, 0, idx === 0 ? 0.25 : -0.25]}>
                  <boxGeometry args={[0.0025, 0.0055, 0.004]} />
                  <meshStandardMaterial color="#cbd5e1" transparent opacity={0.65} roughness={0.3} />
                </mesh>
              </group>
            ))}
            {/* Arched Keyhole Nose Bridge Clearing Nasal Bridge (z ≈ 0.1035) */}
            <mesh position={[0, 0.0052, 0.0065]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.0018, 0.0018, 0.022, 10]} />
              <meshStandardMaterial color="#111318" metalness={0.6} roughness={0.26} />
            </mesh>
            {/* Left & Right Temple Arms Hugging Above Carved Ears */}
            {[-0.053, 0.053].map((tx, idx) => (
              <mesh
                key={idx}
                position={[tx * 1.18, 0.001, -0.059]}
                rotation={[0.06, idx === 0 ? -0.18 : 0.18, 0]}
              >
                <boxGeometry args={[0.0025, 0.0032, 0.12]} />
                <meshStandardMaterial color="#111318" metalness={0.6} roughness={0.26} />
              </mesh>
            ))}
          </group>
        </group>

        {/* ================= RIGHT ARM (-X): OVERSHIRT SLEEVE, ROLLED CUFF, FOREARM, 5-FINGER HAND & IPHONE ================= */}
        <group ref={rightShoulderRef} position={[-0.192, 0.415, 0.0]}>
          {/* Rounded Overshirt Deltoid Shoulder Cap + Upper Sleeve */}
          <mesh position={[-0.006, -0.115, 0]} castShadow receiveShadow>
            <capsuleGeometry args={[0.056, 0.17, 14, 24]} />
            <meshPhysicalMaterial
              map={textures.overshirtMap}
              normalMap={textures.overshirtNormal}
              normalScale={new THREE.Vector2(0.4, 0.4)}
              roughness={0.84}
              sheen={0.34}
              sheenColor="#64748b"
            />
          </mesh>

          <group ref={rightElbowRef} position={[-0.006, -0.235, 0]}>
            {/* Pushed-Up Upper Forearm Sleeve Stub + Thick Rolled Fabric Cuff */}
            <mesh position={[0, -0.018, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.047, 0.046, 0.072, 20]} />
              <meshPhysicalMaterial
                map={textures.overshirtMap}
                normalMap={textures.overshirtNormal}
                roughness={0.84}
                sheen={0.32}
              />
            </mesh>
            <mesh position={[0, -0.052, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <torusGeometry args={[0.044, 0.011, 12, 24]} />
              <meshPhysicalMaterial map={textures.overshirtMap} normalMap={textures.overshirtNormal} roughness={0.85} />
            </mesh>

            {/* Exposed Sculpted Muscular Forearm Skin ("four arms") */}
            <mesh geometry={geos.forearm} castShadow receiveShadow>
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>

            <group ref={rightWristRef} position={[0, -0.228, 0]}>
              <SculptedHand
                side="right"
                skinMap={textures.skinMap}
                skinNormal={textures.skinNormal}
                skinRoughness={textures.skinRoughness}
                fingerRefs={rightFingersRef}
                thumbRef={rightThumbRef}
              />

              {/* iPhone 16 Pro Held in Right Hand during Contact */}
              <group
                ref={heldPhoneGroupRef}
                visible={false}
                position={[0.014, -0.042, 0.016]}
                rotation={[0.1, Math.PI * 0.5, Math.PI]}
              >
                <mesh castShadow>
                  <boxGeometry args={[0.072, 0.148, 0.0082]} />
                  <meshStandardMaterial color="#27272a" metalness={0.88} roughness={0.2} />
                </mesh>
                <mesh position={[0.016, 0.048, -0.0052]}>
                  <boxGeometry args={[0.028, 0.03, 0.004]} />
                  <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.18} />
                </mesh>
                <mesh position={[0, 0, 0.0046]}>
                  <planeGeometry args={[0.066, 0.14]} />
                  <meshStandardMaterial
                    ref={phoneScreenMatRef}
                    color="#0f172a"
                    emissive="#38bdf8"
                    emissiveIntensity={0.2}
                    roughness={0.15}
                  />
                </mesh>
              </group>
            </group>
          </group>
        </group>

        {/* ================= LEFT ARM (+X): OVERSHIRT SLEEVE, ROLLED CUFF, FOREARM, WATCH & 5-FINGER HAND ================= */}
        <group ref={leftShoulderRef} position={[0.192, 0.415, 0.0]}>
          <mesh position={[0.006, -0.115, 0]} castShadow receiveShadow>
            <capsuleGeometry args={[0.056, 0.17, 14, 24]} />
            <meshPhysicalMaterial
              map={textures.overshirtMap}
              normalMap={textures.overshirtNormal}
              normalScale={new THREE.Vector2(0.4, 0.4)}
              roughness={0.84}
              sheen={0.34}
              sheenColor="#64748b"
            />
          </mesh>

          <group ref={leftElbowRef} position={[0.006, -0.235, 0]}>
            {/* Pushed-Up Sleeve + Rolled Overshirt Cuff */}
            <mesh position={[0, -0.018, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.047, 0.046, 0.072, 20]} />
              <meshPhysicalMaterial
                map={textures.overshirtMap}
                normalMap={textures.overshirtNormal}
                roughness={0.84}
                sheen={0.32}
              />
            </mesh>
            <mesh position={[0, -0.052, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <torusGeometry args={[0.044, 0.011, 12, 24]} />
              <meshPhysicalMaterial map={textures.overshirtMap} normalMap={textures.overshirtNormal} roughness={0.85} />
            </mesh>

            {/* Exposed Sculpted Muscular Forearm Skin */}
            <mesh geometry={geos.forearm} castShadow receiveShadow>
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>

            {/* Brushed Steel Chrono Wristwatch on Dorsal Left Wrist */}
            <group position={[0, -0.198, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.04, 0.78, 1.0]} castShadow>
                <torusGeometry args={[0.028, 0.0042, 10, 24]} />
                <meshStandardMaterial color="#181c24" roughness={0.48} metalness={0.25} />
              </mesh>
              <mesh position={[0, 0, 0.024]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.0155, 0.0155, 0.0065, 20]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.22} />
              </mesh>
              <mesh position={[0, 0, 0.0276]}>
                <circleGeometry args={[0.013, 20]} />
                <meshPhysicalMaterial color="#0f172a" roughness={0.1} clearcoat={1.0} />
              </mesh>
            </group>

            <group ref={leftWristRef} position={[0, -0.228, 0]}>
              <SculptedHand
                side="left"
                skinMap={textures.skinMap}
                skinNormal={textures.skinNormal}
                skinRoughness={textures.skinRoughness}
                fingerRefs={leftFingersRef}
                thumbRef={leftThumbRef}
              />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
