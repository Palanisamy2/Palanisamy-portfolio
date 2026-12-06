"use client";

import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { RESUME_DATA } from "@/data/resume";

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

const KEY_ROWS = [
  { z: -0.058, count: 14, w: 0.017, gap: 0.0202, h: 0.010 }, // Function row
  { z: -0.042, count: 14, w: 0.0175, gap: 0.0205, h: 0.0155 },
  { z: -0.023, count: 14, w: 0.0175, gap: 0.0205, h: 0.0155 },
  { z: -0.004, count: 13, w: 0.0185, gap: 0.0218, h: 0.0155 },
  { z: 0.015, count: 12, w: 0.0195, gap: 0.0232, h: 0.0155 },
];

export function MacBookProSilver({
  section,
  activeProject,
  onSelectProject,
}: {
  section: string;
  activeProject: number;
  onSelectProject: (idx: number) => void;
}) {
  const { camera } = useThree();
  const screenGroupRef = useRef<THREE.Group>(null!);
  const htmlRef = useRef<HTMLDivElement>(null!);
  const screenPos = useMemo(() => new THREE.Vector3(), []);
  const screenFwd = useMemo(() => new THREE.Vector3(), []);
  const toCam = useMemo(() => new THREE.Vector3(), []);

  const baseChassisGeo = useMemo(() => createRoundedSlabGeometry(0.432, 0.286, 0.0125, 0.014, 0.0018), []);
  const lidShellGeo = useMemo(() => createRoundedSlabGeometry(0.432, 0.282, 0.0055, 0.013, 0.0012), []);

  const keys = useMemo(() => {
    const list: Array<{ x: number; z: number; w: number; h: number }> = [];
    KEY_ROWS.forEach((row) => {
      const span = (row.count - 1) * row.gap;
      for (let i = 0; i < row.count; i++) {
        list.push({ x: -span / 2 + i * row.gap, z: row.z, w: row.w, h: row.h });
      }
    });
    // Spacebar + command/option modifiers
    list.push({ x: 0, z: 0.034, w: 0.112, h: 0.0165 });
    list.push({ x: -0.082, z: 0.034, w: 0.028, h: 0.0165 });
    list.push({ x: 0.082, z: 0.034, w: 0.028, h: 0.0165 });
    list.push({ x: -0.122, z: 0.034, w: 0.025, h: 0.0165 });
    list.push({ x: 0.122, z: 0.034, w: 0.025, h: 0.0165 });
    return list;
  }, []);

  useFrame(() => {
    if (screenGroupRef.current && htmlRef.current) {
      screenGroupRef.current.getWorldPosition(screenPos);
      screenGroupRef.current.getWorldDirection(screenFwd);
      toCam.subVectors(camera.position, screenPos).normalize();
      const frontVis = THREE.MathUtils.smoothstep(screenFwd.dot(toCam), 0.05, 0.25);
      // Only show interactive HTML screen cleanly when in Home, Skills, or Projects
      const sectionAllow = section === "skills" || section === "projects" || section === "home" ? 1 : 0;
      const vis = frontVis * sectionAllow;
      htmlRef.current.style.opacity = vis.toFixed(3);
      htmlRef.current.style.pointerEvents = vis > 0.7 ? "auto" : "none";
    }
  });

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

      {/* Backlit Chiclet Magic Keyboard + Touch ID Ring */}
      {keys.map((k, idx) => (
        <mesh key={idx} position={[k.x, 0.0145, 0.095 + k.z]}>
          <boxGeometry args={[k.w, 0.0024, k.h]} />
          <meshStandardMaterial
            color="#11151d"
            emissive="#f8fafc"
            emissiveIntensity={0.14}
            roughness={0.52}
          />
        </mesh>
      ))}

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
        {/* Polished Dark-Chrome Apple Emblem Badge on Back Lid */}
        <mesh position={[0, 0.145, -0.0032]}>
          <circleGeometry args={[0.019, 28]} />
          <meshStandardMaterial color="#272e3a" metalness={0.96} roughness={0.08} />
        </mesh>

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

        {/* Active Retina Screen Surface + Interactive OS */}
        <group ref={screenGroupRef} position={[0, 0.140, 0.0042]}>
          <mesh>
            <planeGeometry args={[0.408, 0.256]} />
            <meshStandardMaterial color="#080c15" emissive="#1e293b" emissiveIntensity={0.42} roughness={0.1} />
          </mesh>
          <Html transform position={[0, 0, 0.001]} scale={0.0255}>
            <div
              ref={htmlRef}
              className="w-[640px] h-[402px] bg-[#070b14] text-slate-100 p-5 rounded-lg border border-sky-400/30 shadow-2xl font-sans select-none overflow-hidden transition-opacity duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                  <span className="ml-2 text-xs text-slate-300 font-mono tracking-tight">
                    palanisamy@macbook-pro:~/{section}
                  </span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 font-mono">
                  ● PROD ONLINE
                </span>
              </div>

              {section === "projects" ? (
                <div className="flex-1 flex flex-col justify-between pt-3">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex gap-2">
                      {RESUME_DATA.projects.map((proj, idx) => (
                        <button
                          key={proj.title}
                          onClick={() => onSelectProject(idx)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                            activeProject === idx
                              ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20"
                              : "bg-slate-900 text-slate-200 border border-white/15 hover:bg-slate-800"
                          }`}
                        >
                          {proj.title.split(" ").slice(0, 2).join(" ")}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs text-slate-300 font-mono font-bold">
                      0{activeProject + 1} / 0{RESUME_DATA.projects.length}
                    </span>
                  </div>

                  <div className="bg-slate-900/90 p-4 rounded-xl border border-white/15 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-amber-400 font-bold">
                        {RESUME_DATA.projects[activeProject].tag}
                      </span>
                      <h3 className="text-xl font-extrabold text-white mt-0.5 leading-snug">
                        {RESUME_DATA.projects[activeProject].title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 my-2.5">
                        {RESUME_DATA.projects[activeProject].stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-[11px] font-semibold font-mono rounded bg-cyan-500/15 text-cyan-200 border border-cyan-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ul className="space-y-1.5 text-slate-200 text-xs leading-relaxed">
                      {RESUME_DATA.projects[activeProject].highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-amber-400 font-bold">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-between pt-3">
                  <div className="flex items-baseline justify-between mb-2">
                    <h2 className="text-xl font-extrabold text-white">
                      Core Technical <span className="text-amber-400">Stack &amp; Infra</span>
                    </h2>
                    <span className="text-[11px] font-mono text-slate-300">Full-Stack • DevOps</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 flex-1">
                    {RESUME_DATA.skills.map((group) => (
                      <div key={group.category} className="bg-slate-900/85 p-3 rounded-xl border border-white/15 flex flex-col justify-center">
                        <h3 className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider mb-2">
                          {group.category}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 text-[11px] font-semibold rounded bg-slate-800 text-white border border-white/10"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Html>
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
 * iPhone 16 Pro on Weighted Brushed Aluminum MagSafe Charging Dock.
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
      dockedPhoneRef.current.position.set(0, 0.095 + liftT * 0.08, 0.015 + liftT * 0.05);
      screenMatRef.current.emissiveIntensity = 0.55 + Math.sin(t * 1.6) * 0.12;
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

      {/* Docked iPhone 16 Pro (Lifts cleanly when entering Contact) */}
      <group ref={dockedPhoneRef} position={[0, 0.095, 0.015]} rotation={[-0.25, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.072, 0.148, 0.0085]} />
          <meshStandardMaterial color="#27272a" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh position={[0.016, 0.048, -0.0052]}>
          <boxGeometry args={[0.028, 0.030, 0.004]} />
          <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0.0046]}>
          <planeGeometry args={[0.066, 0.140]} />
          <meshStandardMaterial
            ref={screenMatRef}
            color="#070d18"
            emissive="#0ea5e9"
            emissiveIntensity={0.55}
            roughness={0.12}
          />
        </mesh>
      </group>
    </group>
  );
}
