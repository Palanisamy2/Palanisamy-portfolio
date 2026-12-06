"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import RealisticCoderAvatar, { AvatarMotionState } from "./RealisticCoderAvatar";
import StudioProps, { PropsMotionState } from "./StudioProps";
import { BookViewMode } from "./OxbloodBook";

export type SectionKey = "home" | "about" | "skills" | "education" | "projects" | "contact";

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function smoothWindow(x: number, inStart: number, inEnd: number, outStart: number, outEnd: number): number {
  return smoothstep(inStart, inEnd, x) * (1 - smoothstep(outStart, outEnd, x));
}

export default function StudioRig({
  scrollProgressRef,
  section,
  bookViewMode,
  onReady,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  section: SectionKey;
  bookViewMode: BookViewMode;
  onReady?: () => void;
}) {
  const { camera, pointer } = useThree();
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    if (onReady) onReady();
  }, [onReady]);

  const { posCurve, lookCurve } = useMemo(() => {
    // Character & Chair sit at z=0.42 (head spans z=0.32..0.52); desk front edge is z=+0.20.
    // All Skills -> Education -> Projects points stay strictly in z <= 0.26 (in front of character)!
    const camPoints = [
      new THREE.Vector3(0.92, 1.56, 1.72),   // 0.0: Home (wide high-tech setup establishing)
      new THREE.Vector3(1.66, 1.44, 0.28),   // 0.5: Orbit midpoint clear of right-side speakers & stand
      new THREE.Vector3(0.92, 1.30, -0.60),  // 1.0: About (unobstructed front-right portrait)
      new THREE.Vector3(1.54, 1.40, -0.02),  // 1.5: Orbit back around right side
      new THREE.Vector3(0.10, 1.12, 0.18),   // 2.0: Skills (crisp front-3/4 zoom on Silver MacBook Pro)
      new THREE.Vector3(-0.22, 1.24, 0.36),  // 2.5: Glide cleanly left-clear of character head
      new THREE.Vector3(-0.42, 1.22, 0.58),  // 3.0: Education (0.72m distance -> entire book clear of top & bottom bars!)
      new THREE.Vector3(-0.20, 1.22, 0.34),  // 3.5: Glide back left-clear of head to MacBook Pro
      new THREE.Vector3(0.06, 1.10, 0.15),   // 4.0: Projects (legible centered workstation view)
      new THREE.Vector3(0.72, 1.36, 0.92),   // 4.5: Pull back as iPhone lifts off MagSafe
      new THREE.Vector3(0.88, 1.36, 1.28),   // 5.0: Contact (phone-to-ear on left, card on right)
    ];

    const lookPoints = [
      new THREE.Vector3(-0.04, 1.10, -0.22), // 0.0: Home
      new THREE.Vector3(0.06, 1.16, 0.16),   // 0.5
      new THREE.Vector3(0.14, 1.14, 0.42),   // 1.0: About (places developer cleanly right of card)
      new THREE.Vector3(0.02, 1.10, -0.04),  // 1.5
      new THREE.Vector3(0.0, 0.91, -0.19),   // 2.0: Skills (MacBook screen center)
      new THREE.Vector3(-0.24, 1.12, -0.14), // 2.5
      new THREE.Vector3(-0.42, 1.21, -0.14), // 3.0: Education (centered nicely between top navbar and bottom toggle pill)
      new THREE.Vector3(-0.18, 1.06, -0.18), // 3.5
      new THREE.Vector3(0.0, 0.91, -0.20),   // 4.0: Projects (MacBook screen center)
      new THREE.Vector3(0.14, 1.12, 0.10),   // 4.5
      new THREE.Vector3(0.28, 1.14, 0.18),   // 5.0: Contact (places developer cleanly left of card)
    ];

    return {
      posCurve: new THREE.CatmullRomCurve3(camPoints, false, "catmullrom", 0.42),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, "catmullrom", 0.42),
    };
  }, []);

  const smoothedProgress = useRef(0);
  const smoothedLook = useRef(new THREE.Vector3(-0.04, 1.10, -0.22));
  const parallaxOffset = useRef(new THREE.Vector2(0, 0));
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const camRight = useMemo(() => new THREE.Vector3(), []);
  const camForward = useMemo(() => new THREE.Vector3(), []);
  const upVec = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  const avatarMotionRef = useRef<AvatarMotionState>({
    bodyYaw: Math.PI,
    headYaw: 0,
    headPitch: -0.12,
    headRoll: 0,
    torsoLean: 0.06,
    relaxAmount: 0,
    phoneAmount: 0,
  });

  const propsMotionRef = useRef<PropsMotionState>({
    chairYaw: Math.PI,
    bookProgress: 0,
    phoneAmount: 0,
  });

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);

    // Slow, steady camera progression across sections
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      scrollProgressRef.current,
      3.2,
      delta
    );
    const p = Math.max(0, Math.min(5, smoothedProgress.current));
    const u = p / 5;

    posCurve.getPoint(u, targetPos);
    lookCurve.getPoint(u, targetLook);

    parallaxOffset.current.x = THREE.MathUtils.damp(parallaxOffset.current.x, pointer.x * 0.032, 3.2, delta);
    parallaxOffset.current.y = THREE.MathUtils.damp(parallaxOffset.current.y, pointer.y * 0.018, 3.2, delta);

    camForward.subVectors(targetLook, targetPos).normalize();
    camRight.crossVectors(camForward, upVec).normalize();

    const interactiveFocus =
      Math.exp(-Math.pow(p - 2, 2) * 3.5) +
      Math.exp(-Math.pow(p - 3, 2) * 3.5) +
      Math.exp(-Math.pow(p - 4, 2) * 3.5);
    const swayScale = THREE.MathUtils.lerp(1.0, 0.2, Math.min(1, interactiveFocus));
    const t = state.clock.elapsedTime;
    const idleSwayX = Math.sin(t * 0.34) * 0.018 * swayScale;
    const idleSwayY = Math.cos(t * 0.26) * 0.01 * swayScale;

    targetPos.addScaledVector(camRight, parallaxOffset.current.x + idleSwayX);
    targetPos.y += parallaxOffset.current.y + idleSwayY;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.x, 3.8, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.y, 3.8, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.z, 3.8, delta);

    smoothedLook.current.x = THREE.MathUtils.damp(smoothedLook.current.x, targetLook.x, 4.0, delta);
    smoothedLook.current.y = THREE.MathUtils.damp(smoothedLook.current.y, targetLook.y, 4.0, delta);
    smoothedLook.current.z = THREE.MathUtils.damp(smoothedLook.current.z, targetLook.z, 4.0, delta);
    camera.lookAt(smoothedLook.current);

    const aboutWeight = smoothWindow(p, 0.25, 0.90, 1.10, 1.75);
    const eduWeight = smoothWindow(p, 2.30, 2.92, 3.08, 3.70);
    const contactWeight = smoothstep(4.20, 4.92, p);

    // In About, swivel body + chair smoothly toward front-right camera [0.92, 1.30, -0.64]
    const yaw = Math.PI - aboutWeight * 0.72 - contactWeight * 0.14;

    avatarMotionRef.current.bodyYaw = yaw;
    avatarMotionRef.current.headYaw = aboutWeight * -0.06 + eduWeight * 0.34 + contactWeight * -0.18;
    avatarMotionRef.current.headPitch = THREE.MathUtils.lerp(-0.10, 0.04, aboutWeight) + contactWeight * 0.06;
    avatarMotionRef.current.headRoll = contactWeight * -0.08;
    avatarMotionRef.current.torsoLean = THREE.MathUtils.lerp(0.06, -0.02, aboutWeight + contactWeight * 0.6);
    avatarMotionRef.current.relaxAmount = aboutWeight;
    avatarMotionRef.current.phoneAmount = contactWeight;

    propsMotionRef.current.chairYaw = yaw;
    propsMotionRef.current.bookProgress = eduWeight;
    propsMotionRef.current.phoneAmount = contactWeight;
  });

  return (
    <>
      <color attach="background" args={["#07090f"]} />
      <fog attach="fog" args={["#07090f", 4.5, 11.5]} />

      {/* Local Studio Softbox HDR Environment */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={1.85}
            color="#fff4e6"
            scale={[4.5, 2.5, 1]}
            position={[0.8, 3.6, 1.5]}
            rotation={[Math.PI / 2.2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.3}
            color="#bae6fd"
            scale={[3.5, 2.2, 1]}
            position={[3.6, 1.8, -1.2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#fdba74"
            scale={[3.2, 2.0, 1]}
            position={[-3.2, 2.2, -1.5]}
            rotation={[0, Math.PI / 2.5, 0]}
          />
        </group>
      </Environment>

      {/* Studio 3-Point + Midnight Window Fill Lighting */}
      <ambientLight intensity={0.32} color="#dbeafe" />

      <directionalLight
        position={[2.0, 2.8, -1.6]}
        intensity={1.45}
        color="#fff2e2"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={7}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2}
        shadow-camera-bottom={-1}
        shadow-bias={-0.0005}
      />

      {/* Cool Midnight Skyline Rim Light from Left Window */}
      <directionalLight position={[-2.2, 2.1, 1.6]} intensity={1.15} color="#38bdf8" />

      {/* Soft Front Portrait Key Fill */}
      <pointLight position={[0.75, 1.45, -0.75]} intensity={0.85} distance={3.0} color="#fef3c7" />

      {/* Warm Reading Light on Floating Book Covers & Spread */}
      <pointLight position={[-0.42, 1.42, 0.42]} intensity={0.65} distance={1.6} color="#fff3df" />

      <RealisticCoderAvatar motionRef={avatarMotionRef} />
      <StudioProps
        motionRef={propsMotionRef}
        activeProject={activeProject}
        onSelectProject={setActiveProject}
        section={section}
        bookViewMode={bookViewMode}
      />

      <ContactShadows position={[0, 0.002, 0]} opacity={0.58} scale={6.5} blur={2.2} far={2.4} />
      <EffectComposer>
        <Bloom mipmapBlur luminanceThreshold={1.45} intensity={0.35} />
      </EffectComposer>
    </>
  );
}
