"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { AppleMagicMouse, MacBookProSilver, MagSafePhoneDock } from "./AppleHardware";
import OxbloodBook, { BookViewMode } from "./OxbloodBook";
import { InspectTargetId } from "./inspectTargets";
import { useExperienceMonitorTexture } from "./useExperienceMonitorTexture";
import GlowingAppleLogo from "./GlowingAppleLogo";

export interface PropsMotionState {
  chairYaw: number;
  bookProgress: number;
  phoneAmount: number;
}

/**
 * Generates a concave curved 34" ultrawide panel surface (screen or back shell).
 */
function createCurvedPanelGeometry(
  arcWidth: number,
  height: number,
  radius: number,
  flipNormals = false
): THREE.BufferGeometry {
  const segX = 36;
  const segY = 8;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const maxAngle = arcWidth / radius;
  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY;
    const y = (v - 0.5) * height;
    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX;
      const theta = (u - 0.5) * maxAngle;
      const x = radius * Math.sin(theta);
      const z = radius * (1 - Math.cos(theta));
      positions.push(x, y, z);
      uvs.push(flipNormals ? 1 - u : u, v);
    }
  }

  const stride = segX + 1;
  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = (iy + 1) * stride + ix;
      const d = c + 1;
      if (flipNormals) {
        indices.push(a, d, b);
        indices.push(a, c, d);
      } else {
        indices.push(a, b, d);
        indices.push(a, d, c);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export default function StudioProps({
  motionRef,
  activeProject,
  onSelectProject,
  section,
  bookViewMode,
  isInspectingBook = false,
  isInspectingMonitor = false,
  onInspectTarget,
}: {
  motionRef: React.MutableRefObject<PropsMotionState>;
  activeProject: number;
  onSelectProject: (idx: number) => void;
  section: string;
  bookViewMode: BookViewMode;
  isInspectingBook?: boolean;
  isInspectingMonitor?: boolean;
  onInspectTarget?: (id: InspectTargetId) => void;
}) {
  const chairRef = useRef<THREE.Group>(null!);
  const bookProgressRef = useRef(0);
  const phoneAmountRef = useRef(0);

  const lightbarTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0.05, 0.76, -0.14);
    return obj;
  }, []);

  const [walnutMap, walnutBump, deskmatMap, deskmatBump, ideScreenMap, cityNightMap] = useTexture([
    "/textures/walnut-map.png",
    "/textures/walnut-bump.png",
    "/textures/deskmat-map.png",
    "/textures/deskmat-bump.png",
    "/textures/ide-screen.png",
    "/textures/city-night.png",
  ]);

  useMemo(() => {
    walnutMap.colorSpace = THREE.SRGBColorSpace;
    walnutMap.wrapS = THREE.RepeatWrapping;
    walnutMap.wrapT = THREE.RepeatWrapping;
    walnutMap.repeat.set(2, 1);
    walnutMap.anisotropy = 8;

    walnutBump.wrapS = THREE.RepeatWrapping;
    walnutBump.wrapT = THREE.RepeatWrapping;
    walnutBump.repeat.set(2, 1);

    deskmatMap.colorSpace = THREE.SRGBColorSpace;
    deskmatMap.wrapS = THREE.RepeatWrapping;
    deskmatMap.wrapT = THREE.RepeatWrapping;
    deskmatMap.repeat.set(3, 1.5);

    deskmatBump.wrapS = THREE.RepeatWrapping;
    deskmatBump.wrapT = THREE.RepeatWrapping;
    deskmatBump.repeat.set(3, 1.5);

    ideScreenMap.colorSpace = THREE.SRGBColorSpace;
    ideScreenMap.anisotropy = 8;

    cityNightMap.colorSpace = THREE.SRGBColorSpace;
  }, [walnutMap, walnutBump, deskmatMap, deskmatBump, ideScreenMap, cityNightMap]);

  const experienceScreenMap = useExperienceMonitorTexture();
  const showExperienceOnMonitor =
    (section === "experience" || isInspectingMonitor) && Boolean(experienceScreenMap);
  const activeMonitorMap = showExperienceOnMonitor && experienceScreenMap ? experienceScreenMap : ideScreenMap;

  const ultrawideDisplayGeo = useMemo(() => createCurvedPanelGeometry(0.76, 0.32, 1.65, false), []);
  const ultrawideChassisGeo = useMemo(() => createCurvedPanelGeometry(0.79, 0.345, 1.66, false), []);
  const ultrawideBackGeo = useMemo(() => createCurvedPanelGeometry(0.79, 0.345, 1.675, true), []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const m = motionRef.current;
    phoneAmountRef.current = m.phoneAmount;
    bookProgressRef.current = m.bookProgress;

    if (chairRef.current) {
      chairRef.current.rotation.y = THREE.MathUtils.damp(chairRef.current.rotation.y, m.chairYaw, 6.5, delta);
    }
  });

  return (
    <group>
      {/* ================= MIDNIGHT HOME STUDIO ARCHITECTURE ================= */}
      {/* Matte Slate Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.82} metalness={0.08} />
      </mesh>

      {/* Rear Acoustic Dark Felt Backing Wall */}
      <mesh position={[0, 1.9, -0.88]} receiveShadow>
        <boxGeometry args={[6.8, 3.8, 0.05]} />
        <meshStandardMaterial color="#0f141e" roughness={0.92} />
      </mesh>

      {/* Vertical Walnut Acoustic Slats Behind Setup */}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = -1.80 + i * 0.125;
        return (
          <mesh key={i} position={[x, 1.85, -0.84]} castShadow receiveShadow>
            <boxGeometry args={[0.052, 3.2, 0.032]} />
            <meshStandardMaterial map={walnutMap} bumpMap={walnutBump} bumpScale={0.002} roughness={0.62} />
          </mesh>
        );
      })}

      {/* Warm Amber Upper Architectural LED Cove (Continuous glow behind slats) + Cool Cyan Desk Wash */}
      <mesh position={[0, 1.56, -0.858]}>
        <boxGeometry args={[2.7, 0.016, 0.012]} />
        <meshStandardMaterial color="#ffcf87" emissive="#ff9f38" emissiveIntensity={2.6} />
      </mesh>
      <pointLight position={[0, 1.55, -0.72]} intensity={0.95} distance={2.6} color="#ffaa4d" />

      <mesh position={[0, 0.84, -0.858]}>
        <boxGeometry args={[2.1, 0.014, 0.012]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.6} />
      </mesh>
      <pointLight position={[0, 0.92, -0.72]} intensity={0.55} distance={2.2} color="#38bdf8" />

      {/* Left Architectural Night City Window (Adds Deep Home-Office Spatial Depth!) */}
      <group position={[-1.72, 1.48, 0.15]} rotation={[0, Math.PI / 2, 0]}>
        {/* Blurred Bokeh Night Skyline Backdrop */}
        <mesh position={[0, 0, -0.04]}>
          <planeGeometry args={[2.1, 2.2]} />
          <meshBasicMaterial map={cityNightMap} />
        </mesh>
        {/* Subtle Glass Reflection Overlay */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[2.06, 2.16]} />
          <meshPhysicalMaterial
            color="#0f172a"
            transparent
            opacity={0.22}
            roughness={0.06}
            clearcoat={1.0}
          />
        </mesh>
        {/* Matte-Black Aluminum Window Frame & Mullions */}
        <mesh position={[0, 1.1, 0.02]}>
          <boxGeometry args={[2.2, 0.06, 0.08]} />
          <meshStandardMaterial color="#11151d" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, -1.1, 0.02]}>
          <boxGeometry args={[2.2, 0.08, 0.10]} />
          <meshStandardMaterial color="#11151d" metalness={0.75} roughness={0.3} />
        </mesh>
        {[-1.06, 0, 1.06].map((mx, i) => (
          <mesh key={i} position={[mx, 0, 0.02]}>
            <boxGeometry args={[0.05, 2.22, 0.08]} />
            <meshStandardMaterial color="#11151d" metalness={0.75} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Right & Rear Enclosure Walls */}
      <mesh position={[3.2, 1.9, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 4.0]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.92} />
      </mesh>
      <mesh position={[0, 1.9, 3.8]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[8, 4.0]} />
        <meshStandardMaterial color="#0a0e16" roughness={0.92} />
      </mesh>

      {/* Floating Walnut Studio Wall Shelf (Right Rear) */}
      <group position={[0.88, 1.66, -0.76]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.74, 0.026, 0.16]} />
          <meshStandardMaterial map={walnutMap} roughness={0.5} />
        </mesh>
        <mesh position={[-0.20, 0.072, 0]} castShadow>
          <cylinderGeometry args={[0.024, 0.036, 0.115, 20]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} />
        </mesh>
        <mesh position={[0.16, 0.058, 0]} castShadow>
          <boxGeometry args={[0.038, 0.092, 0.088]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
        </mesh>
        <mesh position={[0.205, 0.052, 0]} castShadow>
          <boxGeometry args={[0.034, 0.082, 0.082]} />
          <meshStandardMaterial color="#9a3412" roughness={0.6} />
        </mesh>
      </group>

      {/* ================= EXECUTIVE WALNUT DESK & FELT MAT ================= */}
      <group position={[0, 0, -0.32]}>
        <mesh position={[0, 0.732, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.35, 0.056, 1.04]} />
          <meshPhysicalMaterial
            map={walnutMap}
            bumpMap={walnutBump}
            bumpScale={0.0025}
            roughness={0.46}
            clearcoat={0.18}
            clearcoatRoughness={0.4}
          />
        </mesh>
        <mesh position={[0, 0.695, -0.42]} castShadow>
          <boxGeometry args={[2.0, 0.04, 0.12]} />
          <meshStandardMaterial color="#12141a" metalness={0.75} roughness={0.35} />
        </mesh>

        {[-1.04, 1.04].map((lx, idx) => (
          <group key={idx} position={[lx, 0, 0]}>
            {[-0.43, 0.43].map((lz, j) => (
              <group key={j} position={[0, 0, lz]}>
                <mesh position={[0, 0.355, 0]} castShadow receiveShadow>
                  <boxGeometry args={[0.048, 0.70, 0.048]} />
                  <meshStandardMaterial color="#161922" metalness={0.8} roughness={0.28} />
                </mesh>
                <mesh position={[0, 0.006, 0]}>
                  <cylinderGeometry args={[0.028, 0.03, 0.012, 16]} />
                  <meshStandardMaterial color="#c99b52" metalness={0.85} roughness={0.25} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 0.032, 0]} castShadow>
              <boxGeometry args={[0.046, 0.032, 0.91]} />
              <meshStandardMaterial color="#161922" metalness={0.8} roughness={0.28} />
            </mesh>
            <mesh position={[0, 0.695, 0]} castShadow>
              <boxGeometry args={[0.052, 0.024, 0.90]} />
              <meshStandardMaterial color="#161922" metalness={0.8} roughness={0.28} />
            </mesh>
          </group>
        ))}

        <mesh position={[0.04, 0.762, 0.14]} receiveShadow>
          <boxGeometry args={[0.98, 0.004, 0.44]} />
          <meshStandardMaterial map={deskmatMap} bumpMap={deskmatBump} bumpScale={0.0012} roughness={0.94} />
        </mesh>
      </group>

      {/* ================= ERGONOMIC MESH CHAIR (SYNCED YAW AT z=0.42) ================= */}
      <group ref={chairRef} position={[0, 0, 0.42]} rotation={[0, Math.PI, 0]}>
        {[0, 1, 2, 3, 4].map((i) => {
          const ang = (i / 5) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh position={[0, 0.055, 0.145]} rotation={[0.16, 0, 0]} castShadow>
                <boxGeometry args={[0.034, 0.026, 0.28]} />
                <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.26} />
              </mesh>
              <mesh position={[0, 0.024, 0.275]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.024, 0.024, 0.028, 16]} />
                <meshStandardMaterial color="#0f172a" roughness={0.55} />
              </mesh>
            </group>
          );
        })}
        <mesh position={[0, 0.23, 0]} castShadow>
          <cylinderGeometry args={[0.026, 0.032, 0.34, 18]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.405, 0]} castShadow>
          <boxGeometry args={[0.18, 0.045, 0.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.44, 0.03]} castShadow receiveShadow>
          <boxGeometry args={[0.47, 0.055, 0.44]} />
          <meshStandardMaterial color="#151922" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.436, 0.24]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.025, 0.42, 8, 14]} />
          <meshStandardMaterial color="#151922" roughness={0.82} />
        </mesh>

        <group position={[0, 0.44, -0.21]}>
          <mesh position={[0, 0.16, -0.02]} rotation={[-0.14, 0, 0]} castShadow>
            <boxGeometry args={[0.068, 0.34, 0.028]} />
            <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.35} />
          </mesh>
          <group position={[0, 0.42, -0.045]} rotation={[-0.1, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.41, 0.48, 0.018]} />
              <meshStandardMaterial color="#1a202c" roughness={0.9} transparent opacity={0.88} />
            </mesh>
            <mesh position={[0, 0.245, 0]} castShadow>
              <boxGeometry args={[0.43, 0.026, 0.028]} />
              <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.35} />
            </mesh>
            <mesh position={[0, -0.245, 0]} castShadow>
              <boxGeometry args={[0.43, 0.026, 0.028]} />
              <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.35} />
            </mesh>
            {[-0.21, 0.21].map((bx, i) => (
              <mesh key={i} position={[bx, 0, 0]} castShadow>
                <boxGeometry args={[0.024, 0.51, 0.028]} />
                <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.35} />
              </mesh>
            ))}
            <mesh position={[0, -0.10, 0.015]} castShadow>
              <boxGeometry args={[0.37, 0.045, 0.018]} />
              <meshStandardMaterial color="#334155" roughness={0.65} />
            </mesh>
          </group>
        </group>

        {[-0.275, 0.275].map((ax, i) => (
          <group key={i} position={[ax, 0.44, 0.02]}>
            <mesh position={[0, 0.095, 0]} castShadow>
              <boxGeometry args={[0.024, 0.19, 0.036]} />
              <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.195, 0.025]} castShadow>
              <boxGeometry args={[0.068, 0.022, 0.22]} />
              <meshStandardMaterial color="#151922" roughness={0.72} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ================= 34" CURVED ULTRAWIDE MONITOR + ARM + LIGHTBAR ================= */}
      <group
        position={[-0.08, 1.24, -0.52]}
        onClick={(e) => {
          if (e.delta <= 5 && onInspectTarget) {
            e.stopPropagation();
            onInspectTarget("ultrawide");
          }
        }}
      >
        <primitive object={lightbarTarget} />

        {/* Articulated Aluminum Monitor Arm Clamped Safely Behind Curved Monitor */}
        <group position={[0.04, -0.48, -0.22]}>
          {/* Desk Clamp */}
          <mesh position={[0, 0.015, 0]} castShadow>
            <boxGeometry args={[0.075, 0.045, 0.085]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.28} />
          </mesh>
          {/* Vertical Aluminum Pole */}
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.020, 0.44, 18]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.24} />
          </mesh>
          {/* Articulated Swing Arm to VESA Mount */}
          <mesh position={[-0.02, 0.44, 0.075]} rotation={[0.35, 0, 0]} castShadow>
            <boxGeometry args={[0.038, 0.032, 0.16]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
          </mesh>
          {/* VESA Hub (Cleanly behind curved rear shell) */}
          <mesh position={[-0.04, 0.48, 0.155]} castShadow>
            <boxGeometry args={[0.10, 0.10, 0.022]} />
            <meshStandardMaterial color="#11151d" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>

        {/* Curved Ultrawide Bezel Shell + Back Cover */}
        <mesh geometry={ultrawideChassisGeo} position={[0, 0, -0.008]} castShadow>
          <meshStandardMaterial color="#090c12" roughness={0.25} metalness={0.35} />
        </mesh>
        <mesh geometry={ultrawideBackGeo} position={[0, 0, -0.008]} castShadow>
          <meshStandardMaterial color="#161b24" roughness={0.38} metalness={0.55} />
        </mesh>

        {/* Glowing White Mac Logo on Back of Monitor */}
        <GlowingAppleLogo
          position={[0, 0.092, -0.011]}
          rotation={[0, Math.PI, 0]}
          scale={0.056}
          glowIntensity={2.15}
        />

        {/* Curved High-Res Anti-Glare Display Screen (IDE / Experience) */}
        <mesh geometry={ultrawideDisplayGeo} position={[0, 0, -0.006]}>
          <meshBasicMaterial
            key={showExperienceOnMonitor ? "experience-screen" : "ide-screen"}
            map={activeMonitorMap}
            toneMapped={false}
          />
        </mesh>

        {/* BenQ-Style Monitor Light Bar on Top Center Bezel */}
        <group position={[0, 0.182, 0.02]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.46, 18]} />
            <meshStandardMaterial color="#181c24" metalness={0.82} roughness={0.28} />
          </mesh>
          {/* Counterweight Clip */}
          <mesh position={[0, -0.008, -0.018]}>
            <boxGeometry args={[0.065, 0.028, 0.036]} />
            <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
          </mesh>
          {/* Warm LED Strip */}
          <mesh position={[0, -0.011, 0.004]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.42, 0.009]} />
            <meshStandardMaterial color="#ffe4b5" emissive="#ffb85c" emissiveIntensity={3.2} />
          </mesh>
          <spotLight
            position={[0, -0.02, 0.02]}
            target={lightbarTarget}
            angle={0.95}
            penumbra={0.88}
            intensity={3.8}
            distance={2.6}
            color="#ffd194"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0004}
          />
        </group>
      </group>

      {/* ================= APPLE HARDWARE: SILVER MACBOOK PRO, MAGIC MOUSE & MAGSAFE DOCK ================= */}
      <group
        onClick={(e) => {
          if (e.delta <= 5 && onInspectTarget) {
            e.stopPropagation();
            onInspectTarget("macbook");
          }
        }}
      >
        <MacBookProSilver
          section={section}
          activeProject={activeProject}
          onSelectProject={onSelectProject}
        />
      </group>
      <AppleMagicMouse position={[0.33, 0.764, -0.02]} />
      <group
        onClick={(e) => {
          if (e.delta <= 5 && onInspectTarget) {
            e.stopPropagation();
            onInspectTarget("iphone");
          }
        }}
      >
        <MagSafePhoneDock phoneAmountRef={phoneAmountRef} position={[0.49, 0.764, -0.32]} />
      </group>

      {/* ================= STUDIO MONITOR SPEAKERS (LEFT & RIGHT) ================= */}
      {[
        { pos: [-0.68, 0.764, -0.45] as [number, number, number], rotY: 0.32 },
        { pos: [0.68, 0.764, -0.45] as [number, number, number], rotY: -0.32 },
      ].map((spk, idx) => (
        <group key={idx} position={spk.pos} rotation={[0, spk.rotY, 0]}>
          {/* Acoustic Matte Black Enclosure */}
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.145, 0.24, 0.165]} />
            <meshStandardMaterial color="#12151d" roughness={0.55} metalness={0.22} />
          </mesh>
          {/* Brushed Isolation Pad */}
          <mesh position={[0, 0.006, 0]}>
            <boxGeometry args={[0.14, 0.012, 0.16]} />
            <meshStandardMaterial color="#090b10" roughness={0.9} />
          </mesh>
          {/* Copper-Gold Woven Kevlar Main Woofer */}
          <mesh position={[0, 0.095, 0.0835]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.048, 0.044, 0.006, 28]} />
            <meshStandardMaterial color="#b45309" metalness={0.45} roughness={0.42} />
          </mesh>
          <mesh position={[0, 0.095, 0.084]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.048, 0.005, 10, 28]} />
            <meshStandardMaterial color="#090b10" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.095, 0.087]}>
            <sphereGeometry args={[0.014, 16, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.4} />
          </mesh>
          {/* Silk-Dome Tweeter */}
          <mesh position={[0, 0.185, 0.0835]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.004, 24]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
          </mesh>
          {/* Status LED */}
          <mesh position={[0.048, 0.025, 0.084]}>
            <sphereGeometry args={[0.003, 10, 10]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={1.8} />
          </mesh>
        </group>
      ))}

      {/* ================= OVER-EAR STUDIO HEADPHONES ON ALUMINUM STAND ================= */}
      <group
        position={[0.88, 0.764, -0.22]}
        rotation={[0, -0.45, 0]}
        onClick={(e) => {
          if (e.delta <= 5 && onInspectTarget) {
            e.stopPropagation();
            onInspectTarget("headphones");
          }
        }}
      >
        {/* Weighted Aluminum Base */}
        <mesh position={[0, 0.006, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.062, 0.066, 0.012, 28]} />
          <meshPhysicalMaterial color="#cbd5e1" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Vertical Riser Stem */}
        <mesh position={[0, 0.145, 0]} castShadow>
          <cylinderGeometry args={[0.006, 0.007, 0.275, 16]} />
          <meshPhysicalMaterial color="#cbd5e1" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Curved Headband Cradle */}
        <mesh position={[0, 0.282, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.048, 16]} />
          <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.5} />
        </mesh>

        {/* Hanging Over-Ear Studio Headphones */}
        <group position={[0, 0.195, 0]}>
          {/* Padded Arch Headband */}
          <mesh position={[0, 0.015, 0]} castShadow>
            <torusGeometry args={[0.082, 0.011, 14, 32, Math.PI]} />
            <meshStandardMaterial color="#141821" roughness={0.52} metalness={0.3} />
          </mesh>
          {/* Earcups */}
          {[-0.082, 0.082].map((ex, i) => (
            <group key={i} position={[ex, -0.025, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.042, 0.042, 0.022, 24]} />
                <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.65} />
              </mesh>
              <mesh position={[i === 0 ? 0.012 : -0.012, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.034, 0.010, 12, 24]} />
                <meshStandardMaterial color="#1e293b" roughness={0.8} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* ================= CERAMIC ESPRESSO MUG + WALNUT COASTER (LEFT OF MAT) ================= */}
      <group
        position={[-0.56, 0.762, -0.02]}
        onClick={(e) => {
          if (e.delta <= 5 && onInspectTarget) {
            e.stopPropagation();
            onInspectTarget("mug");
          }
        }}
      >
        <mesh position={[0, 0.004, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.062, 0.064, 0.008, 28]} />
          <meshStandardMaterial map={walnutMap} roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.058, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.044, 0.038, 0.10, 32, 1, true]} />
          <meshPhysicalMaterial color="#e8eaed" roughness={0.22} clearcoat={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.038, 0.038, 0.006, 28]} />
          <meshStandardMaterial color="#e8eaed" roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.108, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.042, 0.0035, 10, 32]} />
          <meshPhysicalMaterial color="#e8eaed" roughness={0.2} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, 0.092, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.041, 28]} />
          <meshPhysicalMaterial color="#3b1f0e" roughness={0.12} clearcoat={0.9} />
        </mesh>
        <mesh position={[0.043, 0.058, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.027, 0.0065, 12, 24, Math.PI]} />
          <meshPhysicalMaterial color="#e8eaed" roughness={0.22} clearcoat={0.5} />
        </mesh>
      </group>
      {/* Mug Steam Sparkles kept outside click-target group so 1m Points threshold never intercepts MacBook clicks */}
      <Sparkles
        count={10}
        scale={[0.05, 0.16, 0.05]}
        position={[-0.56, 0.952, -0.02]}
        size={0.85}
        speed={0.35}
        opacity={0.14}
        color="#f8fafc"
      />

      {/* ================= MONSTERA CERAMIC PLANTER ================= */}
      <group position={[-0.96, 0.764, -0.02]}>
        <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.068, 0.052, 0.11, 24]} />
          <meshStandardMaterial color="#1f2937" roughness={0.68} />
        </mesh>
        <mesh position={[0, 0.106, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.062, 20]} />
          <meshStandardMaterial color="#271c15" roughness={0.95} />
        </mesh>
        {[0, 1.1, 2.3, 3.6, 4.9].map((ang, i) => (
          <group key={i} rotation={[0, ang, 0]}>
            <mesh position={[0.045, 0.15 + (i % 2) * 0.025, 0]} rotation={[0.3, 0, -0.65]} castShadow>
              <sphereGeometry args={[0.044, 12, 10]} />
              <meshStandardMaterial color="#166534" roughness={0.52} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ================= DESK REFERENCE BOOK STACK & CLASSIC OXBLOOD FOLIO ================= */}
      <group position={[-0.82, 0.764, -0.24]} rotation={[0, 0.16, 0]}>
        <mesh position={[0, 0.016, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.25, 0.032, 0.33]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.62} />
        </mesh>
        <mesh position={[0.008, 0.016, 0]}>
          <boxGeometry args={[0.24, 0.026, 0.318]} />
          <meshStandardMaterial color="#ede4d3" roughness={0.88} />
        </mesh>
      </group>

      <OxbloodBook
        bookProgressRef={bookProgressRef}
        bookViewMode={bookViewMode}
        isInspecting={isInspectingBook}
        onInspect={() => onInspectTarget?.("book")}
      />
    </group>
  );
}
