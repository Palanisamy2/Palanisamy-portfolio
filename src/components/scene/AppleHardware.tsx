"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import GlowingAppleLogo from "./GlowingAppleLogo";
import {
  KB_CENTER_Z,
  KB_DEPTH,
  KB_WIDTH,
  useMacBookKeyboard,
} from "./useMacBookKeyboard";
import {
  MACBOOK_BROWSER_HITBOXES,
  MACBOOK_PROJECT_HITBOXES,
  MB_PLANE_H,
  MB_PLANE_W,
  MacBookBrowserTab,
  useMacBookScreenTexture,
} from "./useMacBookScreenTexture";

function createRoundedSlabGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  bevel: number
): THREE.BufferGeometry {
  const hw = width / 2 - bevel;
  const hh = height / 2 - bevel;
  const r = Math.min(radius, hw * 0.4, hh * 0.4);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, depth - bevel * 2),
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geom.center();
  return geom;
}

/**
 * Generates Apple Magic Mouse arched glossy glass dome shell.
 */
function createMagicMouseDomeGeometry(): THREE.BufferGeometry {
  const segU = 36;
  const segV = 44;
  const positions: number[] = [];
  const indices: number[] = [];

  const rx = 0.0285; // 5.7cm wide
  const rz = 0.0565; // 11.3cm long

  for (let iv = 0; iv <= segV; iv++) {
    const tV = iv / segV; // 0 = outer edge rim, 1 = crown apex
    const radial = 1 - tV;
    // Continuous low-profile Apple arch: 0 at outer rim, peaking cleanly at crown apex
    const archHeight = Math.pow(Math.cos(radial * Math.PI * 0.5), 0.72) * 0.0155;

    for (let iu = 0; iu <= segU; iu++) {
      const theta = (iu / segU) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Superellipse planform matching Magic Mouse sleek silhouette
      const x = rx * radial * cosT * (1 - 0.06 * Math.abs(sinT));
      const z = rz * radial * sinT;
      // Slightly higher arch at palm rear (+z is front, -z is rear toward palm)
      const palmShift = 1 + 0.14 * (-z / rz);
      const y = archHeight * palmShift;
      positions.push(x, y, z);
    }
  }

  const stride = segU + 1;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = (iv + 1) * stride + iu;
      const d = c + 1;
      indices.push(a, d, b);
      indices.push(a, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export function MacBookProSilver({
  section,
  activeProject,
  onSelectProject,
}: {
  section: string;
  activeProject: number;
  onSelectProject: (idx: number) => void;
}) {
  const [browserTab, setBrowserTab] = useState<MacBookBrowserTab>(
    section === "projects" ? "projects" : "stack"
  );

  useEffect(() => {
    if (section === "projects") {
      setBrowserTab("projects");
    } else if (section === "skills") {
      setBrowserTab("stack");
    }
  }, [section]);

  const baseChassisGeo = useMemo(() => createRoundedSlabGeometry(0.432, 0.286, 0.0125, 0.014, 0.0018), []);
  const lidShellGeo = useMemo(() => createRoundedSlabGeometry(0.432, 0.282, 0.0055, 0.013, 0.0012), []);

  const { keys, legendTexture } = useMacBookKeyboard();
  const screenTexture = useMacBookScreenTexture(browserTab, activeProject);

  return (
    <group position={[0, 0.764, -0.18]}>
      {/* Silver Anodized Aluminum Unibody Base */}
      <mesh
        geometry={baseChassisGeo}
        position={[0, 0.007, 0.12]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#d5dae2"
          metalness={0.88}
          roughness={0.21}
          clearcoat={0.14}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Subtle Rubber Feet Underneath */}
      {[
        [-0.17, 0.001, 0.01],
        [0.17, 0.001, 0.01],
        [-0.17, 0.001, 0.23],
        [0.17, 0.001, 0.23],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <cylinderGeometry args={[0.012, 0.012, 0.002, 12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.85} />
        </mesh>
      ))}

      {/* Front Thumb Scoop Notch */}
      <mesh position={[0, 0.0115, 0.261]}>
        <boxGeometry args={[0.088, 0.004, 0.006]} />
        <meshStandardMaterial color="#8f98a8" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Left Side MagSafe 3 + Thunderbolt Ports */}
      {[-0.035, 0.0, 0.025].map((pz, i) => (
        <mesh key={i} position={[-0.2162, 0.007, 0.07 + pz]}>
          <boxGeometry args={[0.0018, 0.0035, i === 0 ? 0.016 : 0.011]} />
          <meshStandardMaterial color="#11151d" roughness={0.5} />
        </mesh>
      ))}
      {/* Right Side HDMI + USB-C + SD Slot */}
      {[-0.03, 0.005, 0.035].map((pz, i) => (
        <mesh key={i} position={[0.2162, 0.007, 0.07 + pz]}>
          <boxGeometry args={[0.0018, 0.0038, i === 2 ? 0.022 : 0.012]} />
          <meshStandardMaterial color="#11151d" roughness={0.5} />
        </mesh>
      ))}

      {/* Recessed Black Keyboard Well */}
      <mesh position={[0, 0.0132, 0.082]}>
        <boxGeometry args={[0.312, 0.0015, 0.118]} />
        <meshStandardMaterial color="#0c0e13" roughness={0.75} />
      </mesh>
      {/* Flanking MacBook Pro Speaker Grilles */}
      {[-0.184, 0.184].map((sx, i) => (
        <mesh key={i} position={[sx, 0.0133, 0.082]}>
          <boxGeometry args={[0.038, 0.0012, 0.118]} />
          <meshStandardMaterial color="#333b48" metalness={0.45} roughness={0.62} />
        </mesh>
      ))}

      {/* Subtle Under-Key White Backlight Bed */}
      <mesh position={[0, 0.01395, KB_CENTER_Z]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[KB_WIDTH - 0.002, KB_DEPTH - 0.002]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive="#e2e8f0"
          emissiveIntensity={0.22}
          roughness={0.8}
        />
      </mesh>

      {/* Real US QWERTY MacBook Magic Keyboard Keycaps */}
      {keys.map((k) => (
        <mesh key={k.id} position={[k.x, 0.0146, k.z]} castShadow>
          <boxGeometry args={[k.w, 0.0024, k.h]} />
          <meshStandardMaterial
            color="#0e121a"
            roughness={0.52}
            metalness={0.12}
          />
        </mesh>
      ))}

      {/* Backlit White Glowing US QWERTY Key Legends */}
      {legendTexture && (
        <mesh position={[0, 0.0159, KB_CENTER_Z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[KB_WIDTH, KB_DEPTH]} />
          <meshStandardMaterial
            map={legendTexture}
            emissiveMap={legendTexture}
            emissive="#ffffff"
            emissiveIntensity={1.65}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Large Force-Touch Silver Glass Trackpad */}
      <mesh position={[0, 0.0134, 0.198]}>
        <boxGeometry args={[0.148, 0.0014, 0.092]} />
        <meshPhysicalMaterial color="#c3c9d3" metalness={0.62} roughness={0.18} clearcoat={0.35} />
      </mesh>

      {/* Black Hinge Clutch */}
      <mesh position={[0, 0.014, -0.018]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.0055, 0.0055, 0.30, 16]} />
        <meshStandardMaterial color="#0f1218" roughness={0.45} metalness={0.4} />
      </mesh>

      {/* Tilted Retina Display Lid */}
      <group position={[0, 0.015, -0.021]} rotation={[-0.22, 0, 0]}>
        <mesh geometry={lidShellGeo} position={[0, 0.142, 0]} castShadow>
          <meshPhysicalMaterial
            color="#d5dae2"
            metalness={0.88}
            roughness={0.20}
            clearcoat={0.16}
            clearcoatRoughness={0.2}
          />
        </mesh>
        {/* Glowing White Apple Logo on Back Lid */}
        <GlowingAppleLogo
          position={[0, 0.145, -0.0036]}
          rotation={[0, Math.PI, 0]}
          scale={0.042}
          glowIntensity={2.2}
        />

        {/* Glossy Black Glass Display Bezel */}
        <mesh position={[0, 0.142, 0.0031]}>
          <planeGeometry args={[0.418, 0.268]} />
          <meshStandardMaterial color="#05070b" roughness={0.12} metalness={0.25} />
        </mesh>

        {/* Signature MacBook Pro Top Center Webcam Notch */}
        <mesh position={[0, 0.269, 0.0038]}>
          <boxGeometry args={[0.036, 0.0085, 0.001]} />
          <meshStandardMaterial color="#030407" roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.269, 0.0045]}>
          <circleGeometry args={[0.0022, 12]} />
          <meshStandardMaterial color="#0f172a" emissive="#10b981" emissiveIntensity={0.85} />
        </mesh>

        {/* Active Retina Screen Surface + Sharp macOS Browser Canvas */}
        <group position={[0, 0.140, 0.0042]}>
          <mesh>
            <planeGeometry args={[MB_PLANE_W, MB_PLANE_H]} />
            {screenTexture ? (
              <meshBasicMaterial map={screenTexture} toneMapped={false} />
            ) : (
              <meshBasicMaterial color="#070b14" toneMapped={false} />
            )}
          </mesh>

          {/* Clickable 3D Browser Tabs (Core Technical Stack / Featured Projects) */}
          {MACBOOK_BROWSER_HITBOXES.map((hb) => (
            <mesh
              key={hb.id}
              position={[hb.rect.x, hb.rect.y, 0.0014]}
              onClick={(e) => {
                if (e.delta <= 5) {
                  e.stopPropagation();
                  setBrowserTab(hb.id);
                }
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "";
              }}
            >
              <planeGeometry args={[hb.rect.w, hb.rect.h]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          ))}

          {/* Clickable 3D Project Switcher Tabs when viewing Projects */}
          {browserTab === "projects" &&
            MACBOOK_PROJECT_HITBOXES.map((hb) => (
              <mesh
                key={hb.idx}
                position={[hb.rect.x, hb.rect.y, 0.0014]}
                onClick={(e) => {
                  if (e.delta <= 5) {
                    e.stopPropagation();
                    onSelectProject(hb.idx);
                  }
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "";
                }}
              >
                <planeGeometry args={[hb.rect.w, hb.rect.h]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
              </mesh>
            ))}
        </group>
      </group>
    </group>
  );
}

/**
 * Glossy White Glass + Silver Aluminum Apple Magic Mouse.
 */
export function AppleMagicMouse({ position = [0.33, 0.764, -0.07] as [number, number, number] }) {
  const domeGeo = useMemo(() => createMagicMouseDomeGeometry(), []);

  return (
    <group position={position} rotation={[0, -0.08, 0]}>
      {/* Brushed Silver Aluminum Lower Wedge Chassis */}
      <mesh position={[0, 0.0035, 0]} scale={[1.0, 0.24, 1.98]} castShadow receiveShadow>
        <cylinderGeometry args={[0.0285, 0.0265, 0.028, 32]} />
        <meshPhysicalMaterial color="#d1d5db" metalness={0.88} roughness={0.22} />
      </mesh>
      {/* Arched Glossy White Glass Multi-Touch Top */}
      <mesh geometry={domeGeo} position={[0, 0.0068, 0]} castShadow>
        <meshPhysicalMaterial
          color="#f8fafc"
          roughness={0.06}
          clearcoat={1.0}
          clearcoatRoughness={0.03}
          ior={1.52}
        />
      </mesh>
      {/* Subtle Dark Bottom Glide Rails */}
      <mesh position={[0, 0.0005, 0]} scale={[0.9, 0.04, 1.85]}>
        <cylinderGeometry args={[0.025, 0.025, 0.01, 24]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
    </group>
  );
}

/**
 * Detailed iPhone 16 Pro Max (77.6mm x 163.0mm x 8.25mm) in Natural/Desert Titanium.
 * +Z is the Super Retina XDR OLED display (Dynamic Island), -Z is the frosted back glass & triple-lens Pro camera plateau.
 */
export function IPhone16ProMax({
  screenMatRef,
  screenEmissive = "#0c1f3a",
  screenIntensity = 0.35,
  inCall = false,
}: {
  screenMatRef?: React.RefObject<THREE.MeshStandardMaterial>;
  screenEmissive?: string;
  screenIntensity?: number;
  inCall?: boolean;
}) {
  const bodyGeo = useMemo(
    () => createRoundedSlabGeometry(0.0776, 0.163, 0.0083, 0.011, 0.0012),
    []
  );
  const screenGeo = useMemo(
    () => createRoundedSlabGeometry(0.073, 0.158, 0.001, 0.009, 0.0002),
    []
  );
  const backGlassGeo = useMemo(
    () => createRoundedSlabGeometry(0.0744, 0.1596, 0.001, 0.0095, 0.0002),
    []
  );
  const cameraIslandGeo = useMemo(
    () => createRoundedSlabGeometry(0.037, 0.037, 0.0028, 0.007, 0.0008),
    []
  );

  // Triple Pro lenses arranged on upper-left camera plateau (viewed from -Z back)
  const lenses: Array<[number, number]> = [
    [-0.0085, 0.009],
    [-0.0085, -0.009],
    [0.0085, 0.0],
  ];

  return (
    <group>
      {/* Brushed Natural/Desert Titanium Frame */}
      <mesh geometry={bodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#a89f91"
          metalness={0.86}
          roughness={0.24}
          clearcoat={0.18}
        />
      </mesh>

      {/* Frosted Matte Titanium Back Glass (-Z) */}
      <mesh geometry={backGlassGeo} position={[0, 0, -0.004]} receiveShadow>
        <meshPhysicalMaterial
          color="#2d2925"
          roughness={0.48}
          metalness={0.22}
          clearcoat={0.25}
          clearcoatRoughness={0.35}
        />
      </mesh>

      {/* Metallic Apple Emblem on Back Glass (-Z) */}
      <GlowingAppleLogo
        position={[0, 0.002, -0.0047]}
        rotation={[0, Math.PI, 0]}
        scale={0.016}
        glowIntensity={0.12}
      />

      {/* Pro Max Triple-Camera Plateau (Upper-Right when viewed from front = -X on back) */}
      <group position={[-0.016, 0.056, -0.0052]}>
        <mesh geometry={cameraIslandGeo} castShadow>
          <meshPhysicalMaterial
            color="#221f1c"
            roughness={0.36}
            metalness={0.35}
            clearcoat={0.4}
          />
        </mesh>

        {lenses.map(([lx, ly], idx) => (
          <group key={idx} position={[lx, ly, -0.0018]}>
            {/* Titanium Camera Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.0076, 0.0079, 0.0026, 24]} />
              <meshStandardMaterial color="#8f8678" metalness={0.9} roughness={0.22} />
            </mesh>
            {/* Dark Sapphire Optical Lens */}
            <mesh position={[0, 0, -0.0011]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0058, 0.0058, 0.0008, 20]} />
              <meshPhysicalMaterial
                color="#050914"
                metalness={0.1}
                roughness={0.04}
                clearcoat={1.0}
              />
            </mesh>
            {/* Tiny Blue-Violet Optical Sensor Coating */}
            <mesh position={[0, 0, -0.0016]} rotation={[0, Math.PI, 0]}>
              <circleGeometry args={[0.0026, 16]} />
              <meshStandardMaterial color="#1e3a8a" metalness={0.4} roughness={0.1} />
            </mesh>
          </group>
        ))}

        {/* True Tone Flash (top right of island from back -> +X, +Y) */}
        <mesh position={[0.009, 0.011, -0.0015]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[0.0032, 16]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.25} />
        </mesh>
        {/* LiDAR Scanner (bottom right of island from back -> +X, -Y) */}
        <mesh position={[0.009, -0.011, -0.0015]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[0.0036, 16]} />
          <meshStandardMaterial color="#090d16" roughness={0.2} />
        </mesh>
      </group>

      {/* Front Super Retina XDR OLED Display (+Z) */}
      <mesh geometry={screenGeo} position={[0, 0, 0.0040]}>
        <meshStandardMaterial
          ref={screenMatRef}
          color="#060b14"
          emissive={screenEmissive}
          emissiveIntensity={screenIntensity}
          roughness={0.14}
        />
      </mesh>

      {/* Dynamic Island Pill (+Z) */}
      <mesh position={[0, 0.068, 0.0046]}>
        <boxGeometry args={[0.021, 0.0058, 0.0004]} />
        <meshStandardMaterial color="#020408" roughness={0.2} />
      </mesh>

      {/* Subtle Active Call Indicator Bar when Held to Ear */}
      {inCall && (
        <mesh position={[0, 0.025, 0.0046]}>
          <circleGeometry args={[0.012, 20]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.45}
            roughness={0.3}
          />
        </mesh>
      )}
    </group>
  );
}

/**
 * iPhone 16 Pro Max on Weighted Brushed Aluminum MagSafe Charging Dock.
 * Docked iPhone smoothly hides as soon as the character lifts it during Contact.
 */
export function MagSafePhoneDock({
  phoneAmountRef,
  position = [0.47, 0.764, -0.34] as [number, number, number],
}: {
  phoneAmountRef: React.MutableRefObject<number>;
  position?: [number, number, number];
}) {
  const dockedPhoneRef = useRef<THREE.Group>(null!);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pa = phoneAmountRef.current;
    if (dockedPhoneRef.current && screenMatRef.current) {
      dockedPhoneRef.current.visible = pa <= 0.22;
      const liftT = THREE.MathUtils.smoothstep(pa, 0.02, 0.22);
      dockedPhoneRef.current.position.set(0, 0.098 + liftT * 0.08, 0.015 + liftT * 0.05);
      screenMatRef.current.emissiveIntensity = 0.42 + Math.sin(t * 1.6) * 0.1;
    }
  });

  return (
    <group position={position} rotation={[0, -0.35, 0]}>
      {/* Weighted Brushed Aluminum Base */}
      <mesh position={[0, 0.005, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.042, 0.046, 0.010, 28]} />
        <meshPhysicalMaterial color="#cbd5e1" metalness={0.88} roughness={0.24} />
      </mesh>
      {/* Angled Aluminum Stem */}
      <mesh position={[0, 0.052, -0.012]} rotation={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.014, 0.098, 0.008]} />
        <meshPhysicalMaterial color="#cbd5e1" metalness={0.88} roughness={0.24} />
      </mesh>
      {/* MagSafe Charging Puck */}
      <group position={[0, 0.095, -0.002]} rotation={[-0.25, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.027, 0.027, 0.006, 24]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.25} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.0033]}>
          <ringGeometry args={[0.016, 0.021, 24]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.65} />
        </mesh>
      </group>

      {/* Docked iPhone 16 Pro Max (Lifts cleanly when entering Contact) */}
      <group ref={dockedPhoneRef} position={[0, 0.098, 0.015]} rotation={[-0.25, 0, 0]}>
        <IPhone16ProMax screenMatRef={screenMatRef} screenEmissive="#0ea5e9" screenIntensity={0.42} />
      </group>
    </group>
  );
}
