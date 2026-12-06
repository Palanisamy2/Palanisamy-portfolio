"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import StudioRig, { SectionKey } from "./scene/StudioRig";
import { BookViewMode } from "./scene/OxbloodBook";

export type { SectionKey, BookViewMode };

export default function DeskScene({
  section,
  scrollProgressRef,
  bookViewMode,
  onReady,
}: {
  section: SectionKey;
  scrollProgressRef: React.MutableRefObject<number>;
  bookViewMode: BookViewMode;
  onReady?: () => void;
}) {
  return (
    <div className="fixed inset-0 w-full h-screen z-0">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0.92, 1.56, 1.72], fov: 42, near: 0.08, far: 25 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
      >
        <Suspense fallback={null}>
          <StudioRig
            scrollProgressRef={scrollProgressRef}
            section={section}
            bookViewMode={bookViewMode}
            onReady={onReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
