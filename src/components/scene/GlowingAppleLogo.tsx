"use client";

import React, { useMemo } from "react";
import * as THREE from "three";

/**
 * Renders a crisp vector Apple emblem with a soft white emissive glow
 * for the back of the MacBook Pro lid and 34" curved monitor.
 */
export default function GlowingAppleLogo({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 0.04,
  glowIntensity = 2.1,
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  glowIntensity?: number;
}) {
  const { bodyGeo, leafGeo } = useMemo(() => {
    const body = new THREE.Shape();
    body.moveTo(0.0, 0.27);
    body.bezierCurveTo(0.11, 0.35, 0.30, 0.34, 0.39, 0.19);
    body.bezierCurveTo(0.27, 0.11, 0.27, -0.09, 0.42, -0.16);
    body.bezierCurveTo(0.37, -0.35, 0.25, -0.52, 0.13, -0.52);
    body.bezierCurveTo(0.06, -0.52, 0.03, -0.48, 0.0, -0.48);
    body.bezierCurveTo(-0.03, -0.48, -0.06, -0.52, -0.13, -0.52);
    body.bezierCurveTo(-0.26, -0.52, -0.40, -0.32, -0.44, -0.08);
    body.bezierCurveTo(-0.48, 0.18, -0.32, 0.35, -0.14, 0.34);
    body.bezierCurveTo(-0.06, 0.34, -0.02, 0.29, 0.0, 0.27);

    const leaf = new THREE.Shape();
    leaf.moveTo(0.0, 0.34);
    leaf.bezierCurveTo(0.01, 0.49, 0.12, 0.60, 0.23, 0.60);
    leaf.bezierCurveTo(0.24, 0.45, 0.13, 0.34, 0.0, 0.34);

    return {
      bodyGeo: new THREE.ShapeGeometry(body, 28),
      leafGeo: new THREE.ShapeGeometry(leaf, 20),
    };
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={bodyGeo}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={glowIntensity}
          roughness={0.15}
          toneMapped={false}
        />
      </mesh>
      <mesh geometry={leafGeo}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={glowIntensity}
          roughness={0.15}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
