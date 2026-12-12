"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { RESUME_DATA } from "@/data/resume";

export type BookViewMode = "open" | "front" | "back";

/**
 * Generates an arched open book page block (top surface + gilded fore/top/bottom leaf edges).
 */
function createArchedPageBlockGeometry(side: "left" | "right"): {
  topGeom: THREE.BufferGeometry;
  edgeGeom: THREE.BufferGeometry;
} {
  const width = 0.206;
  const depth = 0.294;
  const thickness = 0.015;
  const segX = 24;
  const segZ = 8;

  const topPositions: number[] = [];
  const topUvs: number[] = [];
  const topIndices: number[] = [];

  const archY = (t: number) => Math.sin(t * Math.PI) * 0.013 + Math.sin(t * Math.PI * 0.5) * 0.003;

  for (let iz = 0; iz <= segZ; iz++) {
    const v = iz / segZ;
    const z = (v - 0.5) * depth;
    for (let ix = 0; ix <= segX; ix++) {
      const t = ix / segX;
      const x = side === "right" ? 0.008 + t * width : -0.008 - t * width;
      const y = thickness + archY(t);
      topPositions.push(x, y, z);
      topUvs.push(t, v);
    }
  }

  const stride = segX + 1;
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = (iz + 1) * stride + ix;
      const d = c + 1;
      if (side === "right") {
        topIndices.push(a, c, d);
        topIndices.push(a, d, b);
      } else {
        topIndices.push(a, d, c);
        topIndices.push(a, b, d);
      }
    }
  }

  const topGeom = new THREE.BufferGeometry();
  topGeom.setAttribute("position", new THREE.Float32BufferAttribute(topPositions, 3));
  topGeom.setAttribute("uv", new THREE.Float32BufferAttribute(topUvs, 2));
  topGeom.setIndex(topIndices);
  topGeom.computeVertexNormals();

  const ePos: number[] = [];
  const eUv: number[] = [];
  const eIdx: number[] = [];
  let vOff = 0;

  const pushStrip = (
    ptsTop: Array<[number, number, number]>,
    ptsBot: Array<[number, number, number]>,
    flip = false
  ) => {
    const n = ptsTop.length;
    for (let i = 0; i < n; i++) {
      ePos.push(...ptsTop[i], ...ptsBot[i]);
      const u = i / (n - 1);
      eUv.push(u, 1, u, 0);
    }
    for (let i = 0; i < n - 1; i++) {
      const a = vOff + i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (flip) {
        eIdx.push(a, c, d, a, d, b);
      } else {
        eIdx.push(a, d, c, a, b, d);
      }
    }
    vOff += n * 2;
  };

  const topEdgeT: Array<[number, number, number]> = [];
  const topEdgeB: Array<[number, number, number]> = [];
  const botEdgeT: Array<[number, number, number]> = [];
  const botEdgeB: Array<[number, number, number]> = [];
  for (let ix = 0; ix <= segX; ix++) {
    const t = ix / segX;
    const x = side === "right" ? 0.008 + t * width : -0.008 - t * width;
    const yTop = thickness + archY(t);
    topEdgeT.push([x, yTop, -depth / 2]);
    topEdgeB.push([x, 0.004, -depth / 2]);
    botEdgeT.push([x, yTop, depth / 2]);
    botEdgeB.push([x, 0.004, depth / 2]);
  }
  pushStrip(topEdgeT, topEdgeB, side === "left");
  pushStrip(botEdgeT, botEdgeB, side === "right");

  const xOuter = side === "right" ? 0.008 + width : -0.008 - width;
  const yOuter = thickness + archY(1);
  pushStrip(
    [
      [xOuter, yOuter, -depth / 2],
      [xOuter, yOuter, depth / 2],
    ],
    [
      [xOuter, 0.004, -depth / 2],
      [xOuter, 0.004, depth / 2],
    ],
    side === "right"
  );

  const edgeGeom = new THREE.BufferGeometry();
  edgeGeom.setAttribute("position", new THREE.Float32BufferAttribute(ePos, 3));
  edgeGeom.setAttribute("uv", new THREE.Float32BufferAttribute(eUv, 2));
  edgeGeom.setIndex(eIdx);
  edgeGeom.computeVertexNormals();

  return { topGeom, edgeGeom };
}

function createGoldCornerGeometry(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  const len = 0.028;
  const w = 0.008;
  s.moveTo(0, 0);
  s.lineTo(len, 0);
  s.lineTo(len, w);
  s.lineTo(w, w);
  s.lineTo(w, len);
  s.lineTo(0, len);
  s.closePath();

  return new THREE.ExtrudeGeometry(s, {
    depth: 0.011,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.0008,
    bevelThickness: 0.0008,
  });
}

function smoothstepLocal(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

export default function OxbloodBook({
  bookProgressRef,
  bookViewMode,
  isInspecting = false,
  onInspect,
}: {
  bookProgressRef: React.MutableRefObject<number>;
  bookViewMode: BookViewMode;
  isInspecting?: boolean;
  onInspect?: () => void;
}) {
  const worldPivotRef = useRef<THREE.Group>(null!);
  const tiltPivotRef = useRef<THREE.Group>(null!);
  const spineGroupRef = useRef<THREE.Group>(null!);
  const leftCoverPivotRef = useRef<THREE.Group>(null!);
  const rightCoverPivotRef = useRef<THREE.Group>(null!);
  const ribbonRef = useRef<THREE.Mesh>(null!);
  const leftHtmlRef = useRef<HTMLDivElement>(null!);
  const rightHtmlRef = useRef<HTMLDivElement>(null!);

  const [frontMap, backMap, leatherBump, pageEdgeMap] = useTexture([
    "/textures/book-front-map.png",
    "/textures/book-back-map.png",
    "/textures/book-leather-bump.png",
    "/textures/book-pages-edge.png",
  ]);

  useMemo(() => {
    frontMap.colorSpace = THREE.SRGBColorSpace;
    frontMap.anisotropy = 8;
    backMap.colorSpace = THREE.SRGBColorSpace;
    backMap.anisotropy = 8;
    pageEdgeMap.colorSpace = THREE.SRGBColorSpace;
    pageEdgeMap.wrapS = THREE.RepeatWrapping;
    pageEdgeMap.repeat.set(2, 1);
  }, [frontMap, backMap, pageEdgeMap]);

  const leftPages = useMemo(() => createArchedPageBlockGeometry("left"), []);
  const rightPages = useMemo(() => createArchedPageBlockGeometry("right"), []);
  const cornerGeom = useMemo(() => createGoldCornerGeometry(), []);

  const ribbonGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.018, -0.155),
      new THREE.Vector3(0.002, 0.017, -0.04),
      new THREE.Vector3(-0.003, 0.016, 0.08),
      new THREE.Vector3(0.007, 0.014, 0.162),
      new THREE.Vector3(0.014, -0.004, 0.192),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.0035, 6, false);
  }, []);

  const smoothedProgress = useRef(0);
  const smoothedOpenFactor = useRef(0);
  const smoothedWorldYaw = useRef(0);

  const smoothedInspectZ = useRef(-0.14);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const targetP = isInspecting ? 1 : bookProgressRef.current;

    smoothedProgress.current = THREE.MathUtils.damp(smoothedProgress.current, targetP, 4.2, delta);
    const bp = smoothedProgress.current;
    const easeBp = bp * bp * (3 - 2 * bp);

    const targetZ = isInspecting ? 0.02 : -0.14;
    smoothedInspectZ.current = THREE.MathUtils.damp(smoothedInspectZ.current, targetZ, 4.5, delta);

    const wantsOpen = bookViewMode === "open" ? 1 : 0;
    const wantsBack = bookViewMode === "back" && bp > 0.45 ? 1 : 0;
    const targetOpen = bp * wantsOpen;
    smoothedOpenFactor.current = THREE.MathUtils.damp(smoothedOpenFactor.current, targetOpen, 4.5, delta);
    const op = smoothedOpenFactor.current;

    const closedCenterOffset = (1 - op) * smoothstepLocal(0.35, 0.9, bp) * (wantsBack > 0.5 ? 0.114 : -0.114);
    const targetYaw = wantsBack * Math.PI;
    smoothedWorldYaw.current = THREE.MathUtils.damp(smoothedWorldYaw.current, targetYaw, 4.2, delta);

    if (worldPivotRef.current && tiltPivotRef.current) {
      worldPivotRef.current.visible = true;
      worldPivotRef.current.scale.setScalar(1);
      worldPivotRef.current.position.set(
        THREE.MathUtils.lerp(-0.56, -0.42 + closedCenterOffset, easeBp),
        THREE.MathUtils.lerp(0.766, 1.22, easeBp),
        THREE.MathUtils.lerp(0.04, smoothedInspectZ.current, easeBp)
      );
      worldPivotRef.current.rotation.y = smoothedWorldYaw.current;

      tiltPivotRef.current.rotation.set(
        THREE.MathUtils.lerp(0, 1.48, easeBp),
        THREE.MathUtils.lerp(0.22, 0.0, easeBp),
        0
      );
    }

    const spread = THREE.MathUtils.smoothstep(op, 0.15, 0.95);
    if (leftCoverPivotRef.current && rightCoverPivotRef.current && spineGroupRef.current) {
      leftCoverPivotRef.current.rotation.z = THREE.MathUtils.lerp(-Math.PI + 0.015, -0.11, spread);
      leftCoverPivotRef.current.position.y = THREE.MathUtils.lerp(0.039, 0.0, spread);
      leftCoverPivotRef.current.position.x = THREE.MathUtils.lerp(0.0, -0.010, spread);
      rightCoverPivotRef.current.rotation.z = THREE.MathUtils.lerp(0, 0.11, spread);
      spineGroupRef.current.position.y = THREE.MathUtils.lerp(0.020, 0.002, spread);
    }

    if (ribbonRef.current) {
      ribbonRef.current.visible = spread > 0.35;
    }

    const contentOpacity = THREE.MathUtils.smoothstep(spread, 0.62, 0.96);
    const opStr = contentOpacity.toFixed(3);
    if (leftHtmlRef.current) {
      leftHtmlRef.current.style.opacity = opStr;
      leftHtmlRef.current.style.pointerEvents = "none";
    }
    if (rightHtmlRef.current) {
      rightHtmlRef.current.style.opacity = opStr;
      rightHtmlRef.current.style.pointerEvents = "none";
    }
  });

  return (
    <group
      ref={worldPivotRef}
      position={[-0.56, 0.766, 0.04]}
      onClick={(e) => {
        if (e.delta <= 5 && onInspect) {
          e.stopPropagation();
          onInspect();
        }
      }}
    >
      <group ref={tiltPivotRef} rotation={[0, 0.22, 0]}>
        {/* ================= ROUNDED OXBLOOD LEATHER SPINE + 5 OUTWARD GOLD BANDS ================= */}
        <group ref={spineGroupRef} position={[0, 0.020, 0]}>
          {/* Curved Leather Spine Shell pointing strictly OUTWARD (-Y) */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.021, 0.021, 0.314, 20, 1, false, -Math.PI * 0.48, Math.PI * 0.96]} />
            <meshPhysicalMaterial
              color="#3c0e14"
              bumpMap={leatherBump}
              bumpScale={0.0015}
              roughness={0.58}
              sheen={0.35}
            />
          </mesh>
          {/* 5 Raised Gold-Trimmed Spine Bands facing strictly OUTWARD (-Y) */}
          {[-0.108, -0.054, 0.0, 0.054, 0.108].map((sz, i) => (
            <mesh key={i} position={[0, 0, sz]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.0205, 0.0024, 10, 20, Math.PI]} />
              <meshStandardMaterial color="#d4a84f" metalness={0.88} roughness={0.24} />
            </mesh>
          ))}
          {/* Cloth Headband & Tailband */}
          {[-0.148, 0.148].map((hz, i) => (
            <mesh key={i} position={[0, -0.002, hz]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.011, 0.011, 0.008, 12]} />
              <meshStandardMaterial color="#9f1239" roughness={0.75} />
            </mesh>
          ))}
        </group>

        {/* ================= RIGHT HALF (BACK COVER + ARCHED RIGHT PAGES + CENTERED HTML) ================= */}
        <group ref={rightCoverPivotRef} position={[0.010, 0, 0]}>
          <mesh position={[0.114, 0.003, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.228, 0.007, 0.314]} />
            <meshPhysicalMaterial
              color="#3d0f15"
              bumpMap={leatherBump}
              bumpScale={0.0015}
              roughness={0.56}
              sheen={0.3}
            />
          </mesh>
          <mesh position={[0.114, -0.0008, 0]} rotation={[Math.PI / 2, 0, Math.PI]}>
            <planeGeometry args={[0.226, 0.312]} />
            <meshPhysicalMaterial
              map={backMap}
              bumpMap={leatherBump}
              bumpScale={0.0014}
              roughness={0.55}
              clearcoat={0.12}
            />
          </mesh>
          <mesh position={[0.112, 0.0068, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.214, 0.298]} />
            <meshStandardMaterial color="#e8dec8" roughness={0.88} />
          </mesh>

          <group position={[0.229, -0.001, -0.158]} rotation={[0, Math.PI, 0]}>
            <mesh geometry={cornerGeom} rotation={[-Math.PI / 2, 0, 0]} castShadow>
              <meshStandardMaterial color="#dfb15b" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>
          <group position={[0.229, -0.001, 0.158]} rotation={[0, Math.PI / 2, 0]}>
            <mesh geometry={cornerGeom} rotation={[-Math.PI / 2, 0, 0]} castShadow>
              <meshStandardMaterial color="#dfb15b" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>

          <mesh geometry={rightPages.topGeom} position={[0, 0.004, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#f8f0dc" roughness={0.86} />
          </mesh>
          <mesh geometry={rightPages.edgeGeom} position={[0, 0.004, 0]} castShadow>
            <meshStandardMaterial map={pageEdgeMap} roughness={0.62} metalness={0.25} />
          </mesh>

          {/* Centered Right Page Content Flush on Right Page Surface */}
          <Html transform position={[0.111, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={0.0205}>
            <div
              ref={rightHtmlRef}
              style={{ opacity: 0 }}
              className="w-[360px] h-[510px] bg-transparent text-slate-900 px-5 py-6 font-sans select-none flex flex-col justify-center gap-5 transition-opacity duration-200"
            >
              <div className="text-center border-b border-amber-900/20 pb-3">
                <p className="text-xs uppercase tracking-[0.22em] text-amber-900 font-bold">
                  Academic Records
                </p>
                <h3 className="text-2xl font-serif font-bold text-amber-950 mt-0.5">
                  Qualifications
                </h3>
              </div>

              {RESUME_DATA.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className="bg-white/75 p-5 rounded-xl border border-amber-900/25 shadow-sm text-center"
                >
                  <div className="flex items-center justify-center gap-2.5 mb-2.5">
                    <span className="text-sm font-mono font-bold px-3 py-1 rounded-full bg-amber-900/15 text-amber-950">
                      {edu.period}
                    </span>
                    <span className="text-sm font-extrabold px-2.5 py-1 rounded-full bg-emerald-700/10 text-emerald-800">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 font-serif leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-slate-700 mt-1.5 leading-snug">{edu.institution}</p>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-amber-900/60 mt-2">
                    Record 0{idx + 1}
                  </p>
                </div>
              ))}
            </div>
          </Html>
        </group>

        {/* ================= LEFT HALF (FRONT COVER + ARCHED LEFT PAGES + CENTERED HTML) ================= */}
        <group ref={leftCoverPivotRef} position={[-0.010, 0, 0]} rotation={[0, 0, -Math.PI + 0.015]}>
          <mesh position={[-0.114, 0.003, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.228, 0.007, 0.314]} />
            <meshPhysicalMaterial
              color="#3d0f15"
              bumpMap={leatherBump}
              bumpScale={0.0015}
              roughness={0.56}
              sheen={0.3}
            />
          </mesh>
          <group position={[-0.114, -0.0008, 0]} rotation={[0, Math.PI, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.226, 0.312]} />
              <meshPhysicalMaterial
                map={frontMap}
                bumpMap={leatherBump}
                bumpScale={0.0014}
                roughness={0.55}
                clearcoat={0.12}
              />
            </mesh>
          </group>
          <mesh position={[-0.112, 0.0068, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.214, 0.298]} />
            <meshStandardMaterial color="#e8dec8" roughness={0.88} />
          </mesh>

          <group position={[-0.229, -0.001, -0.158]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh geometry={cornerGeom} rotation={[-Math.PI / 2, 0, 0]} castShadow>
              <meshStandardMaterial color="#dfb15b" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>
          <group position={[-0.229, -0.001, 0.158]} rotation={[0, 0, 0]}>
            <mesh geometry={cornerGeom} rotation={[-Math.PI / 2, 0, 0]} castShadow>
              <meshStandardMaterial color="#dfb15b" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>

          <mesh geometry={leftPages.topGeom} position={[0, 0.004, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#f8f0dc" roughness={0.86} />
          </mesh>
          <mesh geometry={leftPages.edgeGeom} position={[0, 0.004, 0]} castShadow>
            <meshStandardMaterial map={pageEdgeMap} roughness={0.62} metalness={0.25} />
          </mesh>

          {/* Centered Left Page Content Flush on Left Page Surface */}
          <Html transform position={[-0.111, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={0.0205}>
            <div
              ref={leftHtmlRef}
              style={{ opacity: 0 }}
              className="w-[360px] h-[510px] bg-transparent text-slate-900 px-6 py-7 font-serif select-none flex flex-col justify-between items-center text-center transition-opacity duration-200"
            >
              <div className="pt-2">
                <p className="text-xs font-sans uppercase tracking-[0.24em] text-amber-900 font-bold">
                  Academic Dossier
                </p>
                <h2 className="text-3xl font-bold text-amber-950 mt-2 leading-tight">
                  Education &amp; Credentials
                </h2>
                <div className="w-20 h-0.5 bg-amber-900/40 mx-auto my-4" />
                <p className="text-base text-slate-800 leading-relaxed font-sans">
                  Strong foundation in software engineering, database architecture, distributed systems,
                  and Linux server administration — transitioning directly into full-stack engineering
                  leadership.
                </p>
              </div>

              <div className="w-full p-5 rounded-xl bg-amber-950/10 border border-amber-900/25 font-sans">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-900 font-bold">
                  Verified Graduate
                </p>
                <p className="text-xl font-bold text-slate-900 mt-1">{RESUME_DATA.name}</p>
                <p className="text-sm text-slate-700 mt-0.5">{RESUME_DATA.role}</p>
              </div>
            </div>
          </Html>
        </group>

        {/* ================= CRIMSON SILK RIBBON BOOKMARK ================= */}
        <mesh ref={ribbonRef} geometry={ribbonGeom} castShadow>
          <meshPhysicalMaterial color="#9f1239" roughness={0.36} sheen={0.85} sheenColor="#fda4af" />
        </mesh>
      </group>
    </group>
  );
}
