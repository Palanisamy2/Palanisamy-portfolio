import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ProceduralHexagonWave = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfcfcfc); // Crisp clean white background

    // Low FOV (32 deg) for architectural isometric perspective (eliminates wide-angle distortion)
    const camera = new THREE.PerspectiveCamera(
      32,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 20);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      console.warn('WebGL init failed', e);
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // 2. STUDIO ARCHITECTURAL LIGHTING (LIGHT FROM TOP-LEFT MATCHING ADOBE STOCK)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.9);
    sunLight.position.set(10, 16, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.bias = -0.0003;
    sunLight.shadow.radius = 2.0;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.6);
    fillLight.position.set(-12, -8, 8);
    scene.add(fillLight);

    // 3. MATHEMATICALLY PERFECT REGULAR HEXAGON MESH (FLAT-TOPPED)
    const R = 0.82; // Hexagon circumradius
    const hexDepth = 0.45;

    // 6-sided cylinder = True regular hexagon with flat top & bottom
    const hexGeo = new THREE.CylinderGeometry(R, R, hexDepth, 6);
    hexGeo.rotateX(Math.PI / 2); // face camera (+Z)

    // Crisp Architectural Ceramic White Material
    const hexMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.04,
    });

    // Exact Mathematical Tessellation Spacing (ZERO GAPS, PERFECT SNUG HONEYCOMB)
    const deltaX = 1.5 * R;
    const deltaY = Math.sqrt(3) * R;

    // Screen dimensions in Three.js world coordinates at Z = 0
    const vFov = (camera.fov * Math.PI) / 180;
    const visibleH = 2 * Math.tan(vFov / 2) * camera.position.z;
    const visibleW = visibleH * (window.innerWidth / window.innerHeight);

    const cols = Math.ceil(visibleW / deltaX) + 4;
    const rows = Math.ceil(visibleH / deltaY) + 4;
    const totalCount = cols * rows;

    const instancedMesh = new THREE.InstancedMesh(hexGeo, hexMat, totalCount);
    instancedMesh.castShadow = true;
    instancedMesh.receiveShadow = true;
    scene.add(instancedMesh);

    const hexData = [];
    const dummy = new THREE.Object3D();

    const startX = -((cols - 1) * deltaX) / 2;
    const startY = -((rows - 1) * deltaY) / 2;

    let idx = 0;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const x = startX + c * deltaX;
        const y = startY + r * deltaY + ((c % 2) * (deltaY / 2));
        const z = 0;

        dummy.position.set(x, y, z);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(idx, dummy.matrix);

        hexData.push({
          baseX: x,
          baseY: y,
          currentZ: z,
          targetZ: z,
          col: c,
          row: r,
        });

        idx++;
      }
    }
    instancedMesh.instanceMatrix.needsUpdate = true;

    // 4. MOUSE TRACKING WITH SMOOTH PROJECTION
    let mouseWorldX = -9999;
    let mouseWorldY = -9999;
    let targetWorldX = -9999;
    let targetWorldY = -9999;
    let isHovering = false;

    const onMouseMove = (e) => {
      isHovering = true;
      const normX = e.clientX / window.innerWidth - 0.5;
      const normY = -(e.clientY / window.innerHeight - 0.5);

      targetWorldX = normX * visibleW;
      targetWorldY = normY * visibleH;
    };

    const onMouseLeave = () => {
      isHovering = false;
      targetWorldX = -9999;
      targetWorldY = -9999;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave, { passive: true });

    // RESIZE
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', onResize);

    // 5. ANIMATION LOOP (LOCKED 60-120FPS SILKY SMOOTH MOTION)
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Mouse lerp
      if (isHovering) {
        mouseWorldX += (targetWorldX - mouseWorldX) * 0.1;
        mouseWorldY += (targetWorldY - mouseWorldY) * 0.1;
      }

      // Update 3D Hexagon Positions across 100% of screen
      for (let i = 0; i < totalCount; i++) {
        const hex = hexData[i];

        // A. Autonomous Smooth 3D Breathing Wave
        const phase = hex.col * 0.28 + hex.row * 0.22;
        const waveZ = Math.sin(elapsed * 1.1 + phase) * 0.16 + Math.cos(elapsed * 0.8 - phase * 0.6) * 0.08;

        // B. Interactive Mouse Hover Reactivity
        let mouseLift = 0;
        if (isHovering) {
          const dx = hex.baseX - mouseWorldX;
          const dy = hex.baseY - mouseWorldY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 3.5) {
            const norm = Math.cos((dist / 3.5) * (Math.PI * 0.5));
            mouseLift = norm * norm * 0.55;
          }
        }

        hex.targetZ = waveZ + mouseLift;
        hex.currentZ += (hex.targetZ - hex.currentZ) * 0.12;

        dummy.position.set(hex.baseX, hex.baseY, hex.currentZ);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
      }

      instancedMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      hexGeo.dispose();
      hexMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};

export default ProceduralHexagonWave;
