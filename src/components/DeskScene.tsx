"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import StudioRig, { SectionKey } from "./scene/StudioRig";
import { BookViewMode } from "./scene/OxbloodBook";
import { CameraMode, InspectTargetId } from "./scene/inspectTargets";

export type { SectionKey, BookViewMode, CameraMode, InspectTargetId };

export default function DeskScene({
  section,
  scrollProgressRef,
  bookViewMode,
  cameraMode,
  inspectTarget,
  flyTrigger,
  onInspectTarget,
  onExitInspect,
  onUserInteract,
  onReady,
}: {
  section: SectionKey;
  scrollProgressRef: React.MutableRefObject<number>;
  bookViewMode: BookViewMode;
  cameraMode: CameraMode;
  inspectTarget: InspectTargetId | null;
  flyTrigger: number;
  onInspectTarget: (id: InspectTargetId) => void;
  onExitInspect: () => void;
  onUserInteract: () => void;
  onReady?: () => void;
}) {
  return (
    <div
      className={`fixed inset-0 w-full h-dvh z-0 ${
        cameraMode !== "tour" ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0.92, 1.56, 1.72], fov: 42, near: 0.05, far: 25 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          stencil: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
      >
        <Suspense fallback={null}>
          <StudioRig
            scrollProgressRef={scrollProgressRef}
            section={section}
            bookViewMode={bookViewMode}
            cameraMode={cameraMode}
            inspectTarget={inspectTarget}
            flyTrigger={flyTrigger}
            onInspectTarget={onInspectTarget}
            onExitInspect={onExitInspect}
            onUserInteract={onUserInteract}
            onReady={onReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
