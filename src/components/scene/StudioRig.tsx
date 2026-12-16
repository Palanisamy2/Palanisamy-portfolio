"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import RealisticCoderAvatar, { AvatarMotionState } from "./RealisticCoderAvatar";
import StudioProps, { PropsMotionState } from "./StudioProps";
import { BookViewMode } from "./OxbloodBook";
import {
  CameraMode,
  INSPECT_TARGETS,
  InspectTargetId,
} from "./inspectTargets";

export type SectionKey =
  | "home"
  | "about"
  | "experience"
  | "skills"
  | "education"
  | "projects"
  | "contact";

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function smoothWindow(x: number, inStart: number, inEnd: number, outStart: number, outEnd: number): number {
  return smoothstep(inStart, inEnd, x) * (1 - smoothstep(outStart, outEnd, x));
}

const ROOM_CAMERA_BOUNDS = {
  minX: -1.74,
  maxX: 3.05,
  minY: 0.16,
  maxY: 3.02,
  minZ: -0.76,
  maxZ: 3.55,
};

const ROOM_TARGET_BOUNDS = {
  minX: -1.68,
  maxX: 3.00,
  minY: 0.08,
  maxY: 2.95,
  minZ: -0.76,
  maxZ: 3.45,
};

function clampVec3(
  v: THREE.Vector3,
  bounds: { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number }
) {
  v.x = THREE.MathUtils.clamp(v.x, bounds.minX, bounds.maxX);
  v.y = THREE.MathUtils.clamp(v.y, bounds.minY, bounds.maxY);
  v.z = THREE.MathUtils.clamp(v.z, bounds.minZ, bounds.maxZ);
}

export default function StudioRig({
  scrollProgressRef,
  section,
  bookViewMode,
  cameraMode,
  inspectTarget,
  flyTrigger,
  onInspectTarget,
  onExitInspect,
  onUserInteract,
  onReady,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  section: SectionKey;
  bookViewMode: BookViewMode;
  cameraMode: CameraMode;
  inspectTarget: InspectTargetId | null;
  flyTrigger: number;
  onInspectTarget: (id: InspectTargetId) => void;
  onExitInspect: () => void;
  onUserInteract: () => void;
  onReady?: () => void;
}) {
  const { camera, pointer, size } = useThree();
  const [activeProject, setActiveProject] = useState(0);
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const isFlyingRef = useRef(false);
  const flyKindRef = useRef<"section" | "inspect">("section");
  const prevCameraModeRef = useRef<CameraMode>(cameraMode);
  const keysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (onReady) onReady();
  }, [onReady]);

  // Track WASD / Arrow / Q / E / Space / C keyboard navigation for game-style free roam
  useEffect(() => {
    const isTypingTarget = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || el.isContentEditable;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;
      if (
        [
          "KeyW",
          "KeyA",
          "KeyS",
          "KeyD",
          "KeyQ",
          "KeyE",
          "KeyC",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "ShiftLeft",
          "ShiftRight",
        ].includes(e.code)
      ) {
        keysRef.current.add(e.code);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };

    const handleBlur = () => {
      keysRef.current.clear();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  const { posCurve, lookCurve } = useMemo(() => {
    const camPoints = [
      new THREE.Vector3(0.92, 1.56, 1.72),   // 0.0: Home
      new THREE.Vector3(1.66, 1.44, 0.28),   // 0.5
      new THREE.Vector3(0.92, 1.30, -0.60),  // 1.0: About
      new THREE.Vector3(0.84, 1.34, -0.14),  // 1.5: Glide around right side toward front of desk
      new THREE.Vector3(-0.08, 1.24, 0.16),  // 2.0: Experience (front-on 34" curved ultrawide monitor)
      new THREE.Vector3(0.02, 1.18, 0.18),   // 2.5: Glide down from ultrawide to MacBook Pro
      new THREE.Vector3(0.10, 1.12, 0.18),   // 3.0: Skills
      new THREE.Vector3(-0.22, 1.24, 0.36),  // 3.5
      new THREE.Vector3(-0.42, 1.22, 0.58),  // 4.0: Education
      new THREE.Vector3(-0.20, 1.22, 0.34),  // 4.5
      new THREE.Vector3(0.06, 1.10, 0.15),   // 5.0: Projects
      new THREE.Vector3(0.72, 1.36, 0.92),   // 5.5
      new THREE.Vector3(0.88, 1.36, 1.28),   // 6.0: Contact
    ];

    const lookPoints = [
      new THREE.Vector3(-0.04, 1.10, -0.22), // 0.0: Home
      new THREE.Vector3(0.06, 1.16, 0.16),   // 0.5
      new THREE.Vector3(0.14, 1.14, 0.42),   // 1.0: About
      new THREE.Vector3(0.02, 1.20, -0.34),  // 1.5
      new THREE.Vector3(-0.08, 1.24, -0.52), // 2.0: Experience (ultrawide screen center)
      new THREE.Vector3(-0.04, 1.06, -0.34), // 2.5
      new THREE.Vector3(0.0, 0.91, -0.19),   // 3.0: Skills
      new THREE.Vector3(-0.24, 1.12, -0.14), // 3.5
      new THREE.Vector3(-0.42, 1.21, -0.14), // 4.0: Education
      new THREE.Vector3(-0.18, 1.06, -0.18), // 4.5
      new THREE.Vector3(0.0, 0.91, -0.20),   // 5.0: Projects
      new THREE.Vector3(0.14, 1.12, 0.10),   // 5.5
      new THREE.Vector3(0.28, 1.14, 0.18),   // 6.0: Contact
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
  const inspectGoalPos = useMemo(() => new THREE.Vector3(), []);
  const inspectGoalTarget = useMemo(() => new THREE.Vector3(), []);
  const camRight = useMemo(() => new THREE.Vector3(), []);
  const camForward = useMemo(() => new THREE.Vector3(), []);
  const moveDelta = useMemo(() => new THREE.Vector3(), []);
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

  // Sync OrbitControls target on mount and mode transitions
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) {
      prevCameraModeRef.current = cameraMode;
      return;
    }

    if (prevCameraModeRef.current === "tour" && cameraMode !== "tour") {
      controls.target.copy(smoothedLook.current);
      controls.update();
    } else if (prevCameraModeRef.current !== "tour" && cameraMode === "tour") {
      smoothedLook.current.copy(controls.target);
      isFlyingRef.current = false;
    }
    prevCameraModeRef.current = cameraMode;
  }, [cameraMode]);

  // Trigger smooth fly-to when user selects an inspect target
  useEffect(() => {
    if (cameraMode === "inspect" && inspectTarget) {
      flyKindRef.current = "inspect";
      isFlyingRef.current = true;
    }
  }, [cameraMode, inspectTarget]);

  // Trigger smooth fly-to when user clicks a section / reset in free mode
  useEffect(() => {
    if (flyTrigger > 0 && cameraMode === "free") {
      flyKindRef.current = "section";
      isFlyingRef.current = true;
    }
  }, [flyTrigger, cameraMode]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);

    if (camera instanceof THREE.PerspectiveCamera) {
      const aspect = size.width / Math.max(1, size.height);
      const targetFov = aspect < 0.9 ? THREE.MathUtils.clamp(42 + (0.9 - aspect) * 34, 42, 60) : 42;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }

    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      scrollProgressRef.current,
      3.8,
      delta
    );
    const p = Math.max(0, Math.min(6, smoothedProgress.current));
    const u = p / 6;

    posCurve.getPoint(u, targetPos);
    lookCurve.getPoint(u, targetLook);

    const controls = controlsRef.current;
    const isInteractiveMode = cameraMode !== "tour";

    if (isInteractiveMode && controls) {
      const keys = keysRef.current;
      const forwardInput =
        (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) -
        (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0);
      const strafeInput =
        (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) -
        (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
      const verticalInput =
        (keys.has("KeyE") ? 1 : 0) -
        (keys.has("KeyQ") || keys.has("KeyC") ? 1 : 0);

      const hasMoveInput = forwardInput !== 0 || strafeInput !== 0 || verticalInput !== 0;

      if (hasMoveInput) {
        isFlyingRef.current = false;
        onUserInteract();
        if (cameraMode === "inspect") {
          onExitInspect();
        }

        const speed = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 2.8 : 1.55;
        camera.getWorldDirection(camForward);
        camForward.normalize();
        camRight.crossVectors(camForward, upVec).normalize();

        moveDelta.set(0, 0, 0);
        moveDelta.addScaledVector(camForward, forwardInput);
        moveDelta.addScaledVector(camRight, strafeInput);
        moveDelta.addScaledVector(upVec, verticalInput);

        if (moveDelta.lengthSq() > 0) {
          moveDelta.normalize().multiplyScalar(speed * delta);
          camera.position.add(moveDelta);
          controls.target.add(moveDelta);
        }
      } else if (isFlyingRef.current) {
        if (flyKindRef.current === "inspect" && inspectTarget) {
          const spec = INSPECT_TARGETS[inspectTarget];
          inspectGoalPos.set(...spec.cameraPos);
          inspectGoalTarget.set(...spec.target);
        } else {
          inspectGoalPos.copy(targetPos);
          inspectGoalTarget.copy(targetLook);
        }

        camera.position.x = THREE.MathUtils.damp(camera.position.x, inspectGoalPos.x, 5.2, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, inspectGoalPos.y, 5.2, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, inspectGoalPos.z, 5.2, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, inspectGoalTarget.x, 5.2, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, inspectGoalTarget.y, 5.2, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, inspectGoalTarget.z, 5.2, delta);
        controls.update();

        const progressSettled =
          flyKindRef.current === "inspect" ||
          Math.abs(smoothedProgress.current - scrollProgressRef.current) < 0.02;

        if (
          progressSettled &&
          camera.position.distanceTo(inspectGoalPos) < 0.015 &&
          controls.target.distanceTo(inspectGoalTarget) < 0.015
        ) {
          isFlyingRef.current = false;
        }
      }

      clampVec3(camera.position, ROOM_CAMERA_BOUNDS);
      clampVec3(controls.target, ROOM_TARGET_BOUNDS);
      smoothedLook.current.copy(controls.target);
    } else {
      parallaxOffset.current.x = THREE.MathUtils.damp(parallaxOffset.current.x, pointer.x * 0.032, 3.2, delta);
      parallaxOffset.current.y = THREE.MathUtils.damp(parallaxOffset.current.y, pointer.y * 0.018, 3.2, delta);

      camForward.subVectors(targetLook, targetPos).normalize();
      camRight.crossVectors(camForward, upVec).normalize();

      const interactiveFocus =
        Math.exp(-Math.pow(p - 2, 2) * 3.5) +
        Math.exp(-Math.pow(p - 3, 2) * 3.5) +
        Math.exp(-Math.pow(p - 4, 2) * 3.5) +
        Math.exp(-Math.pow(p - 5, 2) * 3.5);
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

      if (controls) {
        controls.target.copy(smoothedLook.current);
      }
    }

    const aboutWeight = smoothWindow(p, 0.25, 0.90, 1.10, 1.75);
    const eduWeight = smoothWindow(p, 3.30, 3.92, 4.08, 4.70);
    const contactWeight = smoothstep(5.20, 5.92, p);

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

  const activeInspectSpec =
    cameraMode === "inspect" && inspectTarget ? INSPECT_TARGETS[inspectTarget] : null;

  return (
    <>
      <color attach="background" args={["#ebe6dc"]} />

      {/* Bright Nordic Daylight Softbox HDR Environment */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.25}
            color="#fff9ee"
            scale={[5.2, 3.0, 1]}
            position={[0.6, 3.6, 1.4]}
            rotation={[Math.PI / 2.2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.75}
            color="#e0f2fe"
            scale={[4.0, 2.8, 1]}
            position={[-3.4, 2.0, 0.5]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.35}
            color="#fef3c7"
            scale={[3.8, 2.2, 1]}
            position={[3.6, 1.8, 1.2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      {/* Warm Nordic Sunlight + Daylight Window Fill */}
      <ambientLight intensity={0.68} color="#fffbf3" />

      <directionalLight
        position={[-2.6, 2.75, 1.4]}
        intensity={1.85}
        color="#fff4e0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={9}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-1.5}
        shadow-bias={-0.0005}
      />

      {/* Overhead Soft Daylight Bounce Fill */}
      <directionalLight position={[1.8, 2.9, 1.8]} intensity={0.85} color="#f1f5f9" />

      {/* Soft Front Portrait Key Fill */}
      <pointLight position={[0.75, 1.45, -0.55]} intensity={0.65} distance={3.2} color="#fef3c7" />

      {/* Soft Reading Light on Floating Book Covers & Spread */}
      <pointLight position={[-0.42, 1.42, 0.42]} intensity={0.55} distance={1.8} color="#fff6e6" />

      <group
        onClick={(e) => {
          if (e.delta <= 5) {
            e.stopPropagation();
            onInspectTarget("avatar");
          }
        }}
      >
        <RealisticCoderAvatar motionRef={avatarMotionRef} />
      </group>

      <StudioProps
        motionRef={propsMotionRef}
        activeProject={activeProject}
        onSelectProject={setActiveProject}
        section={section}
        bookViewMode={bookViewMode}
        isInspectingBook={cameraMode === "inspect" && inspectTarget === "book"}
        isInspectingMonitor={cameraMode === "inspect" && inspectTarget === "ultrawide"}
        onInspectTarget={onInspectTarget}
      />

      <ContactShadows position={[0, 0.002, 0]} opacity={0.42} scale={7.5} blur={2.4} far={2.4} />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enabled={cameraMode !== "tour"}
        enableDamping
        dampingFactor={0.07}
        enableRotate
        enableZoom
        enablePan={cameraMode === "free"}
        screenSpacePanning
        rotateSpeed={0.82}
        zoomSpeed={0.95}
        panSpeed={0.85}
        minDistance={activeInspectSpec ? activeInspectSpec.minDistance : 0.16}
        maxDistance={activeInspectSpec ? activeInspectSpec.maxDistance : 5.2}
        minPolarAngle={0.02}
        maxPolarAngle={Math.PI - 0.02}
        onStart={() => {
          isFlyingRef.current = false;
          onUserInteract();
        }}
      />
      <EffectComposer>
        <Bloom mipmapBlur luminanceThreshold={1.55} intensity={0.28} />
      </EffectComposer>
    </>
  );
}
