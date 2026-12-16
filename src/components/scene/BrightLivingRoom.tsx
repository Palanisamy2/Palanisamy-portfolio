"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface BrightLivingRoomProps {
  walnutMap: THREE.Texture;
  walnutBump: THREE.Texture;
  lightsOn: boolean;
  onToggleLights: () => void;
}

/** Room shell dimensions calibrated to keep all tour & free-roam camera bounds strictly inside. */
const ROOM_MIN_X = -1.92;
const ROOM_MAX_X = 3.24;
const ROOM_MIN_Z = -0.88;
const ROOM_MAX_Z = 3.78;
const ROOM_HEIGHT = 3.25;

const ROOM_WIDTH = ROOM_MAX_X - ROOM_MIN_X;
const ROOM_DEPTH = ROOM_MAX_Z - ROOM_MIN_Z;
const ROOM_CENTER_X = (ROOM_MIN_X + ROOM_MAX_X) / 2;
const ROOM_CENTER_Z = (ROOM_MIN_Z + ROOM_MAX_Z) / 2;

const MODEL_PATHS = {
  pottedPlant04: "/models/room/potted_plant_04/model.gltf",
  anthurium: "/models/room/anthurium_botany_01/model.gltf",
  ceramicVase: "/models/room/ceramic_vase_01/model.gltf",
  brassVase: "/models/room/brass_vase_01/model.gltf",
  modernCeilingLamp: "/models/room/modern_ceiling_lamp_01/model.gltf",
  chandelier: "/models/room/Chandelier_02/model.gltf",
  ceilingFan: "/models/room/ceiling_fan/model.gltf",
  sofa: "/models/room/sofa_03/model.gltf",
  coffeeTable: "/models/room/modern_coffee_table_02/model.gltf",
  displayShelves: "/models/room/wooden_display_shelves_01/model.gltf",
  photoFrame: "/models/room/standing_picture_frame_01/model.gltf",
  wallClock: "/models/room/wall_clock/model.gltf",
  bookSet: "/models/room/decorative_book_set_01/model.gltf",
} as const;

/** Generates a seamless light European oak plank canvas texture pair (diffuse + bump). */
function createOakFloorTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const diffCanvas = document.createElement("canvas");
  diffCanvas.width = w;
  diffCanvas.height = h;
  const dctx = diffCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext("2d")!;

  dctx.fillStyle = "#d9bc94";
  dctx.fillRect(0, 0, w, h);
  bctx.fillStyle = "#c8c8c8";
  bctx.fillRect(0, 0, w, h);

  const plankRows = 8;
  const rowH = h / plankRows;

  // Deterministic pseudo-random helper so SSR/CSR stays crisp
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let r = 0; r < plankRows; r++) {
    const y0 = r * rowH;
    const offset = (r % 3) * (w / 3) + rand() * 80;
    const cols = 3;
    const plankW = w / cols;

    for (let c = -1; c <= cols; c++) {
      const x0 = c * plankW + (offset % plankW);
      const tone = (rand() - 0.5) * 18;
      const baseR = Math.round(218 + tone);
      const baseG = Math.round(186 + tone * 0.85);
      const baseB = Math.round(145 + tone * 0.65);

      dctx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
      dctx.fillRect(x0, y0, plankW - 2, rowH - 2);

      // Subtle oak grain lines
      for (let g = 0; g < 18; g++) {
        const gy = y0 + 4 + rand() * (rowH - 8);
        dctx.strokeStyle = `rgba(148, 108, 66, ${0.05 + rand() * 0.08})`;
        dctx.lineWidth = 1 + rand() * 1.4;
        dctx.beginPath();
        dctx.moveTo(x0, gy);
        dctx.bezierCurveTo(
          x0 + plankW * 0.3,
          gy + (rand() - 0.5) * 6,
          x0 + plankW * 0.7,
          gy + (rand() - 0.5) * 6,
          x0 + plankW - 2,
          gy
        );
        dctx.stroke();

        bctx.strokeStyle = "rgba(155,155,155,0.22)";
        bctx.lineWidth = 1.2;
        bctx.beginPath();
        bctx.moveTo(x0, gy);
        bctx.lineTo(x0 + plankW - 2, gy);
        bctx.stroke();
      }

      // Plank seams
      dctx.fillStyle = "rgba(128, 98, 68, 0.38)";
      dctx.fillRect(x0 + plankW - 2, y0, 2, rowH);
      bctx.fillStyle = "#525252";
      bctx.fillRect(x0 + plankW - 2, y0, 2, rowH);
    }

    dctx.fillStyle = "rgba(128, 98, 68, 0.38)";
    dctx.fillRect(0, y0 + rowH - 2, w, 2);
    bctx.fillStyle = "#525252";
    bctx.fillRect(0, y0 + rowH - 2, w, 2);
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3.2, 3.2);
  map.anisotropy = 8;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3.2, 3.2);

  return { map, bump };
}

/** Generates a bright sunlit morning sky & warm outdoor bokeh tree canopy texture for the left window. */
function createSunlitWindowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0, "#7ec4f8");
  skyGrad.addColorStop(0.55, "#cbe8fb");
  skyGrad.addColorStop(1, "#fff6e5");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft warm morning sun halo
  const sun = ctx.createRadialGradient(340, 120, 14, 340, 120, 220);
  sun.addColorStop(0, "rgba(255, 252, 232, 0.96)");
  sun.addColorStop(0.35, "rgba(255, 240, 195, 0.52)");
  sun.addColorStop(1, "rgba(255, 240, 195, 0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 512, 512);

  // Distant clean Nordic apartments silhouette
  ctx.fillStyle = "rgba(214, 226, 238, 0.65)";
  ctx.fillRect(30, 310, 110, 202);
  ctx.fillRect(160, 280, 130, 232);
  ctx.fillRect(320, 325, 160, 187);

  // Bright sunlit garden foliage in lower foreground
  const blobs: Array<[number, number, number, string]> = [
    [70, 445, 78, "rgba(116, 173, 102, 0.72)"],
    [165, 460, 88, "rgba(139, 192, 112, 0.78)"],
    [290, 450, 80, "rgba(104, 162, 92, 0.68)"],
    [430, 435, 92, "rgba(148, 198, 120, 0.75)"],
  ];
  for (const [bx, by, br, col] of blobs) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Generates a soft woven Nordic ivory bouclé rug texture. */
function createWovenRugTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#eae4d8";
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? "rgba(210, 200, 184, 0.45)" : "rgba(255, 252, 246, 0.45)";
    ctx.fillRect(0, y, 512, 2);
  }
  for (let x = 0; x < 512; x += 6) {
    ctx.fillStyle = "rgba(196, 186, 170, 0.22)";
    ctx.fillRect(x, 0, 2, 512);
  }
  // Subtle geometric border stripe
  ctx.strokeStyle = "rgba(176, 152, 124, 0.38)";
  ctx.lineWidth = 10;
  ctx.strokeRect(22, 22, 468, 468);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Helper to clone a GLTF scene safely, set shadow flags cleanly, and filter named meshes. */
function usePreparedGLTF(
  path: string,
  opts?: { hideNames?: string[]; onlyNames?: string[]; castShadow?: boolean }
): THREE.Object3D {
  const { scene } = useGLTF(path);
  const castShadow = opts?.castShadow ?? false;
  return useMemo(() => {
    const clone = scene.clone(true);
    const hideSet = opts?.hideNames ? new Set(opts.hideNames) : null;
    const onlySet = opts?.onlyNames ? new Set(opts.onlyNames) : null;
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        if (hideSet?.has(obj.name)) {
          obj.visible = false;
        }
        if (onlySet && !onlySet.has(obj.name)) {
          obj.visible = false;
        }
        obj.castShadow = castShadow;
        obj.receiveShadow = true;
      }
    });
    return clone;
  }, [scene, castShadow, opts?.hideNames, opts?.onlyNames]);
}

/**
 * DR2: Fluted Glass Light-Oak Interior Door with architectural casing, matte black hardware,
 * and gentle click-to-ajar hinge animation.
 */
function FlutedGlassOakDoor({
  position,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const hingeRef = useRef<THREE.Group>(null!);

  useFrame((_, rawDelta) => {
    if (!hingeRef.current) return;
    const targetRot = isOpen ? -0.32 : 0;
    hingeRef.current.rotation.y = THREE.MathUtils.damp(
      hingeRef.current.rotation.y,
      targetRot,
      6.0,
      Math.min(rawDelta, 0.05)
    );
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Door frame architrave (left, right, head) */}
      <mesh position={[-0.49, 1.09, 0.015]} castShadow receiveShadow>
        <boxGeometry args={[0.068, 2.18, 0.065]} />
        <meshStandardMaterial color="#d8ba93" roughness={0.55} />
      </mesh>
      <mesh position={[0.49, 1.09, 0.015]} castShadow receiveShadow>
        <boxGeometry args={[0.068, 2.18, 0.065]} />
        <meshStandardMaterial color="#d8ba93" roughness={0.55} />
      </mesh>
      <mesh position={[0, 2.20, 0.015]} castShadow receiveShadow>
        <boxGeometry args={[1.048, 0.072, 0.065]} />
        <meshStandardMaterial color="#d8ba93" roughness={0.55} />
      </mesh>
      {/* Hallway shadow depth behind door opening */}
      <mesh position={[0, 1.09, -0.025]}>
        <planeGeometry args={[0.91, 2.16]} />
        <meshStandardMaterial color="#d8d1c5" roughness={0.9} />
      </mesh>
      {/* Brushed oak threshold */}
      <mesh position={[0, 0.005, 0.015]} receiveShadow>
        <boxGeometry args={[0.92, 0.01, 0.06]} />
        <meshStandardMaterial color="#c4a278" roughness={0.5} />
      </mesh>

      {/* Hinged door leaf */}
      <group
        ref={hingeRef}
        position={[-0.45, 0, 0.015]}
        onClick={(e) => {
          if (e.delta <= 5) {
            e.stopPropagation();
            setIsOpen((prev) => !prev);
          }
        }}
      >
        <group position={[0.45, 0, 0]}>
          {/* Perimeter oak stiles & rails */}
          <mesh position={[-0.38, 1.08, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.14, 2.14, 0.044]} />
            <meshStandardMaterial color="#cfb087" roughness={0.52} />
          </mesh>
          <mesh position={[0.38, 1.08, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.14, 2.14, 0.044]} />
            <meshStandardMaterial color="#cfb087" roughness={0.52} />
          </mesh>
          <mesh position={[0, 2.07, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.16, 0.044]} />
            <meshStandardMaterial color="#cfb087" roughness={0.52} />
          </mesh>
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.34, 0.044]} />
            <meshStandardMaterial color="#cfb087" roughness={0.52} />
          </mesh>
          {/* Mid mullion divider */}
          <mesh position={[0, 1.15, 0]} castShadow>
            <boxGeometry args={[0.62, 0.042, 0.042]} />
            <meshStandardMaterial color="#cfb087" roughness={0.52} />
          </mesh>

          {/* Upper & lower fluted frosted glass panels */}
          {[
            { y: 1.58, h: 0.80 },
            { y: 0.74, h: 0.78 },
          ].map((pane, pIdx) => (
            <group key={pIdx} position={[0, pane.y, 0]}>
              <mesh>
                <boxGeometry args={[0.62, pane.h, 0.016]} />
                <meshPhysicalMaterial
                  color="#eef6fb"
                  roughness={0.22}
                  transmission={0.52}
                  thickness={0.04}
                  clearcoat={0.8}
                />
              </mesh>
              {/* Vertical fluted glass reed strips */}
              {Array.from({ length: 13 }).map((_, rIdx) => (
                <mesh key={rIdx} position={[-0.27 + rIdx * 0.045, 0, 0.009]}>
                  <cylinderGeometry args={[0.011, 0.011, pane.h - 0.02, 8]} />
                  <meshPhysicalMaterial
                    color="#f4f9fc"
                    roughness={0.2}
                    transmission={0.4}
                    opacity={0.78}
                    transparent
                  />
                </mesh>
              ))}
            </group>
          ))}

          {/* Matte Black Architectural Lever Handle & Keyhole Escutcheon */}
          {[0.026, -0.026].map((hz, sIdx) => (
            <group key={sIdx} position={[0.37, 1.02, hz]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.024, 0.024, 0.008, 20]} />
                <meshStandardMaterial color="#1e242d" metalness={0.82} roughness={0.26} />
              </mesh>
              <mesh position={[0, 0, sIdx === 0 ? 0.022 : -0.022]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.008, 0.008, 0.036, 12]} />
                <meshStandardMaterial color="#1e242d" metalness={0.82} roughness={0.26} />
              </mesh>
              <mesh position={[-0.052, 0, sIdx === 0 ? 0.038 : -0.038]} castShadow>
                <boxGeometry args={[0.115, 0.018, 0.014]} />
                <meshStandardMaterial color="#1e242d" metalness={0.85} roughness={0.24} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

/**
 * SW1: Matte White 2-Gang Rocker Light Switch Plate (interactive room light toggle).
 */
function MatteWhiteRockerSwitch({
  position,
  rotation = [0, 0, 0],
  lightsOn,
  onToggle,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  lightsOn: boolean;
  onToggle: () => void;
}) {
  const paddleTilt = lightsOn ? -0.14 : 0.14;
  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => {
        if (e.delta <= 5) {
          e.stopPropagation();
          onToggle();
        }
      }}
    >
      {/* Crisp bevel outer faceplate */}
      <mesh position={[0, 0, 0.004]} castShadow receiveShadow>
        <boxGeometry args={[0.125, 0.092, 0.008]} />
        <meshStandardMaterial color="#f5f6f8" roughness={0.32} metalness={0.04} />
      </mesh>
      {/* Inner frame */}
      <mesh position={[0, 0, 0.008]}>
        <boxGeometry args={[0.088, 0.062, 0.004]} />
        <meshStandardMaterial color="#e5e7eb" roughness={0.4} />
      </mesh>
      {/* Dual rocker paddles */}
      {[-0.022, 0.022].map((px, i) => (
        <group key={i} position={[px, 0, 0.01]} rotation={[paddleTilt, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.036, 0.056, 0.007]} />
            <meshStandardMaterial color="#ffffff" roughness={0.24} />
          </mesh>
          {/* Warm amber LED pilot indicator dot */}
          <mesh position={[0, -0.018, 0.004]}>
            <boxGeometry args={[0.012, 0.003, 0.002]} />
            <meshStandardMaterial
              color={lightsOn ? "#f59e0b" : "#94a3b8"}
              emissive={lightsOn ? "#fbbf24" : "#000000"}
              emissiveIntensity={lightsOn ? 1.8 : 0}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * SW1: Matte White Wall Duplex Power + Dual USB-C Outlet Plate.
 */
function MatteWhitePowerOutlet({
  position,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, 0.004]} castShadow receiveShadow>
        <boxGeometry args={[0.128, 0.086, 0.008]} />
        <meshStandardMaterial color="#f5f6f8" roughness={0.34} />
      </mesh>
      {/* Recessed round AC socket + USB-C module */}
      <mesh position={[-0.024, 0, 0.007]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.021, 0.021, 0.004, 20]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.48} />
      </mesh>
      {[-0.008, 0.008].map((sx, idx) => (
        <mesh key={idx} position={[-0.024 + sx, 0, 0.009]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.0025, 0.0025, 0.004, 10]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      ))}
      {/* USB-A & USB-C port slots */}
      <mesh position={[0.028, 0.011, 0.009]}>
        <boxGeometry args={[0.014, 0.006, 0.003]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0.028, -0.011, 0.009]}>
        <boxGeometry args={[0.010, 0.004, 0.003]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
    </group>
  );
}

/**
 * Streaming Poly Haven living-room furniture, plants, lights, and shelf decor.
 * Isolated behind a nested `<Suspense>` so the core studio & desk render immediately.
 */
function BrightLivingDecor({ lightsOn }: { lightsOn: boolean }) {
  // Load curated Poly Haven CC0 models (shadows enabled only on major grounded furniture)
  const deskSucculent = usePreparedGLTF(MODEL_PATHS.pottedPlant04, {
    hideNames: ["potted_plant_04_ground"],
  });
  const anthuriumMain = usePreparedGLTF(MODEL_PATHS.anthurium, {
    onlyNames: ["anthurium_botany_01_b"],
  });
  const anthuriumSide = usePreparedGLTF(MODEL_PATHS.anthurium, {
    onlyNames: ["anthurium_botany_01_c"],
  });
  const ceramicVase = usePreparedGLTF(MODEL_PATHS.ceramicVase);
  const brassVaseCoffee = usePreparedGLTF(MODEL_PATHS.brassVase);
  const brassVaseShelf = usePreparedGLTF(MODEL_PATHS.brassVase);
  const modernPendant = usePreparedGLTF(MODEL_PATHS.modernCeilingLamp);
  const chandelier = usePreparedGLTF(MODEL_PATHS.chandelier);
  const ceilingFan = usePreparedGLTF(MODEL_PATHS.ceilingFan, { castShadow: true });
  const livingSofa = usePreparedGLTF(MODEL_PATHS.sofa, { castShadow: true });
  const coffeeTable = usePreparedGLTF(MODEL_PATHS.coffeeTable, { castShadow: true });
  const displayShelf = usePreparedGLTF(MODEL_PATHS.displayShelves, { castShadow: true });
  const photoFrame = usePreparedGLTF(MODEL_PATHS.photoFrame);
  const wallClock = usePreparedGLTF(MODEL_PATHS.wallClock);
  const bookSetShelf = usePreparedGLTF(MODEL_PATHS.bookSet);
  const bookSetTable = usePreparedGLTF(MODEL_PATHS.bookSet);

  const fanBladesRef = useRef<THREE.Object3D | null>(null);
  const clockHoursRef = useRef<THREE.Object3D | null>(null);
  const clockMinutesRef = useRef<THREE.Object3D | null>(null);
  const clockSecondsRef = useRef<THREE.Object3D | null>(null);
  const lastClockSecRef = useRef(-1);

  useEffect(() => {
    fanBladesRef.current = ceilingFan.getObjectByName("ceiling_fan_blades") ?? null;
    clockHoursRef.current = wallClock.getObjectByName("wall_clock_hours_hand") ?? null;
    clockMinutesRef.current = wallClock.getObjectByName("wall_clock_minute_hand") ?? null;
    clockSecondsRef.current = wallClock.getObjectByName("wall_clock_second_hand") ?? null;
  }, [ceilingFan, wallClock]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (fanBladesRef.current) {
      fanBladesRef.current.rotation.y += delta * (lightsOn ? 1.45 : 0.35);
    }
    const tickSec = Math.floor(state.clock.elapsedTime);
    if (tickSec !== lastClockSecRef.current) {
      lastClockSecRef.current = tickSec;
      const now = new Date();
      const s = now.getSeconds();
      const m = now.getMinutes() + s / 60;
      const h = (now.getHours() % 12) + m / 60;
      if (clockHoursRef.current) clockHoursRef.current.rotation.z = -(h / 12) * Math.PI * 2;
      if (clockMinutesRef.current) clockMinutesRef.current.rotation.z = -(m / 60) * Math.PI * 2;
      if (clockSecondsRef.current) clockSecondsRef.current.rotation.z = -(s / 60) * Math.PI * 2;
    }
  });

  return (
    <group>
      {/* L7: Center Living-Studio Ceiling Fan Light */}
      <group position={[0.25, ROOM_HEIGHT, 0.65]}>
        <primitive object={ceilingFan} />
      </group>

      {/* L2: Brass Chandelier Over Living Lounge Zone */}
      <group position={[2.08, ROOM_HEIGHT - 0.908 * 0.82, 1.55]} scale={0.82}>
        <primitive object={chandelier} />
      </group>

      {/* L1: Frosted Glass Modern Pendant Above Reading / Shelf Corner */}
      <group position={[-1.44, ROOM_HEIGHT - 1.173 * 0.78, -0.34]} scale={0.78}>
        <primitive object={modernPendant} />
      </group>

      {/* P3: Compact Succulent Aloe Pot on Left Side of Desk */}
      <group position={[-0.96, 0.761, -0.02]} scale={0.88}>
        <primitive object={deskSucculent} />
      </group>

      {/* P5 (Window Corner): Lush Anthurium inside Sleek Ceramic Ribbed Floor Planter */}
      <group position={[-1.56, 0, 1.98]}>
        <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.185, 0.14, 0.42, 24]} />
          <meshStandardMaterial color="#efeae1" roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.40, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.165, 20]} />
          <meshStandardMaterial color="#3b281c" roughness={0.95} />
        </mesh>
        <group position={[0, 0.39, 0]} scale={0.78}>
          <primitive object={anthuriumMain} />
        </group>
      </group>

      {/* P5 (Door Entry Planter): Companion Tropical Foliage Near Door */}
      <group position={[3.01, 0, -0.52]}>
        <mesh position={[0, 0.175, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.145, 0.115, 0.35, 20]} />
          <meshStandardMaterial color="#e5dfd4" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.335, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.13, 18]} />
          <meshStandardMaterial color="#3b281c" roughness={0.95} />
        </mesh>
        <group position={[-1.076 * 0.72, 0.32, 0]} scale={0.72}>
          <primitive object={anthuriumSide} />
        </group>
      </group>

      {/* F4: Warm Plush 3-Seater Living Sofa Against Right Wall */}
      <group position={[2.76, 0, 1.56]} rotation={[0, -Math.PI / 2, 0]} scale={0.82}>
        <primitive object={livingSofa} />
      </group>

      {/* F7: Modern Stone & Geometric Wood Coffee Table */}
      <group position={[1.76, 0, 1.56]} scale={0.76}>
        <primitive object={coffeeTable} />
      </group>

      {/* P8: Brushed Brass Vase on Coffee Table (with Companion Books D7) */}
      <group position={[1.78, 0.28, 1.44]} scale={0.38}>
        <primitive object={brassVaseCoffee} />
      </group>
      <group position={[1.74, 0.28, 1.78]} rotation={[0, 0.35, 0]} scale={0.55}>
        <group position={[-0.256, 0, 0]}>
          <primitive object={bookSetTable} />
        </group>
      </group>

      {/* D1: Natural Pine Cube Display Shelf (Left Wall Behind Window Edge) */}
      <group position={[-1.64, 0, -0.30]} scale={0.92}>
        <primitive object={displayShelf} />
        {/* D7: Book Set Centered inside Row 2 Middle Cubby */}
        <group position={[0.02, 0.788, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.54}>
          <group position={[-0.256, 0, 0]}>
            <primitive object={bookSetShelf} />
          </group>
        </group>
        {/* D5: Standing Photo Frame inside Row 3 Front Cubby */}
        <group position={[0.02, 1.163, 0.34]} rotation={[0, 0.22, 0]} scale={0.92}>
          <primitive object={photoFrame} />
        </group>
        {/* P6: Minimal White Ceramic Vase & P8 Brass Accent Vase on Top of Shelf (y = 1.557) */}
        <group position={[0.0, 1.557, -0.26]} scale={0.72}>
          <primitive object={ceramicVase} />
        </group>
        <group position={[0.02, 1.557, 0.24]} scale={0.34}>
          <primitive object={brassVaseShelf} />
        </group>
      </group>

      {/* D6: Minimalist Round Wall Clock Above Switch Between Slats and Door */}
      <group position={[1.64, 1.94, ROOM_MIN_Z + 0.005]} scale={1.08}>
        <primitive object={wallClock} />
      </group>
    </group>
  );
}

/**
 * Bright Nordic Sunlight Oak Developer Living Room + Studio
 * Assembles the user-selected pack:
 * T1 (Theme), DR2 (Door), SW1 (Switches & Outlets), P3/P5/P6/P8 (Plants & Vases),
 * L1/L2/L7 (Lights & Ceiling Fan), F4/F7 (Sofa & Coffee Table), D1/D5/D6/D7 (Shelf, Frame, Clock, Books).
 */
export default function BrightLivingRoom({
  walnutMap,
  walnutBump,
  lightsOn,
  onToggleLights,
}: BrightLivingRoomProps) {
  const oakTextures = useMemo(() => createOakFloorTextures(), []);
  const sunlitWindowMap = useMemo(() => createSunlitWindowTexture(), []);
  const wovenRugMap = useMemo(() => createWovenRugTexture(), []);

  const lightMult = lightsOn ? 1 : 0.14;

  return (
    <group>
      {/* ================= T1: NORDIC SUNLIGHT OAK ROOM ARCHITECTURE ================= */}
      {/* Wide-Plank European Light Oak Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[ROOM_CENTER_X, 0, ROOM_CENTER_Z]}
        receiveShadow
      >
        <planeGeometry args={[ROOM_WIDTH + 0.4, ROOM_DEPTH + 0.4]} />
        <meshStandardMaterial
          map={oakTextures.map}
          bumpMap={oakTextures.bump}
          bumpScale={0.0022}
          roughness={0.52}
          metalness={0.04}
        />
      </mesh>

      {/* Matte Warm Cream Ceiling */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[ROOM_CENTER_X, ROOM_HEIGHT, ROOM_CENTER_Z]}
        receiveShadow
      >
        <planeGeometry args={[ROOM_WIDTH + 0.4, ROOM_DEPTH + 0.4]} />
        <meshStandardMaterial color="#f6f3ec" roughness={0.9} />
      </mesh>

      {/* Rear Wall (z = -0.88): Warm Cream Plaster */}
      <mesh position={[ROOM_CENTER_X, ROOM_HEIGHT / 2, ROOM_MIN_Z - 0.025]} receiveShadow>
        <boxGeometry args={[ROOM_WIDTH + 0.2, ROOM_HEIGHT, 0.05]} />
        <meshStandardMaterial color="#f0ebe0" roughness={0.86} />
      </mesh>

      {/* Left Wall (x = -1.92): Warm Cream Surround Around Sunlit Window */}
      <mesh
        position={[ROOM_MIN_X - 0.025, ROOM_HEIGHT / 2, ROOM_CENTER_Z]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[ROOM_DEPTH + 0.2, ROOM_HEIGHT]} />
        <meshStandardMaterial color="#efe9dd" roughness={0.86} />
      </mesh>

      {/* Right Wall (x = 3.24) */}
      <mesh
        position={[ROOM_MAX_X + 0.025, ROOM_HEIGHT / 2, ROOM_CENTER_Z]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[ROOM_DEPTH + 0.2, ROOM_HEIGHT]} />
        <meshStandardMaterial color="#f0ebe0" roughness={0.86} />
      </mesh>

      {/* Front Enclosure Wall Behind Visitor (z = 3.78) */}
      <mesh
        position={[ROOM_CENTER_X, ROOM_HEIGHT / 2, ROOM_MAX_Z + 0.025]}
        rotation={[0, Math.PI, 0]}
        receiveShadow
      >
        <planeGeometry args={[ROOM_WIDTH + 0.2, ROOM_HEIGHT]} />
        <meshStandardMaterial color="#ede8dc" roughness={0.88} />
      </mesh>

      {/* Architectural White Baseboard Skirting Along Walls */}
      <mesh position={[0.04, 0.055, ROOM_MIN_Z + 0.008]} receiveShadow>
        <boxGeometry args={[3.88, 0.11, 0.018]} />
        <meshStandardMaterial color="#f8f6f1" roughness={0.45} />
      </mesh>
      <mesh position={[3.12, 0.055, ROOM_MIN_Z + 0.008]} receiveShadow>
        <boxGeometry args={[0.24, 0.11, 0.018]} />
        <meshStandardMaterial color="#f8f6f1" roughness={0.45} />
      </mesh>
      <mesh position={[ROOM_MIN_X + 0.008, 0.055, ROOM_CENTER_Z]} receiveShadow>
        <boxGeometry args={[0.018, 0.11, ROOM_DEPTH]} />
        <meshStandardMaterial color="#f8f6f1" roughness={0.45} />
      </mesh>
      <mesh position={[ROOM_MAX_X - 0.008, 0.055, ROOM_CENTER_Z]} receiveShadow>
        <boxGeometry args={[0.018, 0.11, ROOM_DEPTH]} />
        <meshStandardMaterial color="#f8f6f1" roughness={0.45} />
      </mesh>
      <mesh position={[ROOM_CENTER_X, 0.055, ROOM_MAX_Z - 0.008]} receiveShadow>
        <boxGeometry args={[ROOM_WIDTH, 0.11, 0.018]} />
        <meshStandardMaterial color="#f8f6f1" roughness={0.45} />
      </mesh>

      {/* Architectural Acoustic Walnut/Oak Slat Feature Wall Behind Desk */}
      {Array.from({ length: 27 }).map((_, i) => {
        const x = -1.78 + i * 0.12;
        return (
          <mesh key={i} position={[x, 1.68, ROOM_MIN_Z + 0.022]} castShadow receiveShadow>
            <boxGeometry args={[0.048, 3.04, 0.032]} />
            <meshStandardMaterial map={walnutMap} bumpMap={walnutBump} bumpScale={0.002} roughness={0.58} />
          </mesh>
        );
      })}
      {/* Soft Warm Cove LED Strip Behind Desk Slats */}
      <mesh position={[-0.22, 1.56, ROOM_MIN_Z + 0.008]}>
        <boxGeometry args={[2.6, 0.014, 0.01]} />
        <meshStandardMaterial
          color="#ffe6ba"
          emissive="#ffba66"
          emissiveIntensity={lightsOn ? 1.45 : 0.15}
        />
      </mesh>
      {/* Consolidated Warm Room Fill Light (Single shared overhead bounce for high GPU FPS) */}
      <pointLight
        position={[1.05, 2.72, 0.95]}
        intensity={1.35 * lightMult}
        distance={7.5}
        color="#ffeed8"
      />

      {/* Sunlit Nordic Garden & Sky Window (Left Wall, x = -1.89) */}
      <group position={[ROOM_MIN_X + 0.03, 1.52, 0.58]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[2.15, 2.15]} />
          <meshBasicMaterial map={sunlitWindowMap} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[2.10, 2.10]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.14} roughness={0.05} clearcoat={1.0} />
        </mesh>
        {/* Crisp White Sash Frame & Oak Deep Window Sill */}
        <mesh position={[0, 1.08, 0.025]} castShadow>
          <boxGeometry args={[2.24, 0.06, 0.08]} />
          <meshStandardMaterial color="#f5f4f0" roughness={0.42} />
        </mesh>
        <mesh position={[0, -1.09, 0.05]} castShadow receiveShadow>
          <boxGeometry args={[2.28, 0.045, 0.15]} />
          <meshStandardMaterial color="#d8ba93" roughness={0.5} />
        </mesh>
        {[-1.08, 0, 1.08].map((mx, i) => (
          <mesh key={i} position={[mx, 0, 0.025]} castShadow>
            <boxGeometry args={[0.052, 2.20, 0.08]} />
            <meshStandardMaterial color="#f5f4f0" roughness={0.42} />
          </mesh>
        ))}
        {/* Sunlit window sill mini brass vase or ceramic bud? Clean clear sill for daylight */}
      </group>

      {/* ================= DR2: FLUTED GLASS OAK ARCHITECTURAL DOOR ================= */}
      <FlutedGlassOakDoor position={[2.48, 0, ROOM_MIN_Z + 0.015]} />

      {/* ================= SW1: MATTE WHITE ROCKER SWITCHES & USB-C OUTLETS ================= */}
      {/* Main room switch beside door */}
      <MatteWhiteRockerSwitch
        position={[1.82, 1.22, ROOM_MIN_Z]}
        lightsOn={lightsOn}
        onToggle={onToggleLights}
      />
      {/* Outlets along left sunlit window wall & right living room wall */}
      <MatteWhitePowerOutlet position={[1.82, 0.34, ROOM_MIN_Z]} />
      <MatteWhitePowerOutlet
        position={[ROOM_MIN_X, 0.27, 0.58]}
        rotation={[0, Math.PI / 2, 0]}
      />
      <MatteWhitePowerOutlet
        position={[ROOM_MAX_X, 0.34, 0.42]}
        rotation={[0, -Math.PI / 2, 0]}
      />
      <MatteWhitePowerOutlet
        position={[ROOM_MAX_X, 0.34, 2.75]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      {/* Textured Nordic Ivory Woven Rug Under Living Zone (Immediate floor anchor) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[2.16, 0.004, 1.56]}
        receiveShadow
      >
        <planeGeometry args={[2.15, 2.65]} />
        <meshStandardMaterial map={wovenRugMap} roughness={0.94} />
      </mesh>

      {/* Non-blocking streamed Poly Haven furniture, plants, lights & shelf props */}
      <Suspense fallback={null}>
        <BrightLivingDecor lightsOn={lightsOn} />
      </Suspense>
    </group>
  );
}
