import React, { useEffect, useRef } from 'react';

const InteractiveHexagonPopupOverlay = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setupCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    setupCanvas();
    window.addEventListener('resize', setupCanvas);

    // ============================================================
    // REGULAR HEXAGON GEOMETRY
    // ============================================================
    const R = 44; // Radius
    const r = (Math.sqrt(3) / 2) * R; // ~38.1px
    const dx = 1.5 * R; // 66px
    const dy = 2 * r; // 76.2px

    const getHexVertices = (cx, cy) => [
      { x: cx - R / 2, y: cy - r },
      { x: cx + R / 2, y: cy - r },
      { x: cx + R,     y: cy     },
      { x: cx + R / 2, y: cy + r },
      { x: cx - R / 2, y: cy + r },
      { x: cx - R,     y: cy     },
    ];

    // Grid of interactive hexagon nodes
    const cols = Math.ceil(width / dx) + 2;
    const rows = Math.ceil(height / dy) + 2;
    const hexNodes = [];

    for (let c = -1; c < cols; c++) {
      for (let rIdx = -1; rIdx < rows; rIdx++) {
        const cx = c * dx;
        const cy = rIdx * dy + ((c % 2) * r);
        hexNodes.push({
          cx,
          cy,
          lift: 0,
          targetLift: 0,
        });
      }
    }

    // Mouse coordinates with spring smoothing
    const mouse = { x: -9999, y: -9999, active: false };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave, { passive: true });

    let animId;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const HOVER_RADIUS = 175;
      const MAX_ELEVATION = 22; // 3D popup height in pixels

      // Update lifts & collect active tiles
      const activeTiles = [];

      for (let i = 0; i < hexNodes.length; i++) {
        const node = hexNodes[i];

        let target = 0;
        if (mouse.active) {
          const dist = Math.hypot(node.cx - mouse.x, node.cy - mouse.y);
          if (dist < HOVER_RADIUS) {
            const norm = 1 - dist / HOVER_RADIUS;
            target = Math.pow(norm, 1.4); // Smooth bell-curve popup
          }
        }

        node.targetLift = target;
        // Spring easing for tactile, bouncy popup feel
        node.lift += (node.targetLift - node.lift) * 0.16;

        if (node.lift > 0.015) {
          activeTiles.push(node);
        }
      }

      // Sort by Y for correct 3D depth layering
      activeTiles.sort((a, b) => a.cy - b.cy);

      // Render only the actively popped-up 3D hexagons
      for (let i = 0; i < activeTiles.length; i++) {
        const node = activeTiles[i];
        const elevation = node.lift * MAX_ELEVATION;

        const baseV = getHexVertices(node.cx, node.cy);
        const topV = getHexVertices(node.cx, node.cy - elevation);

        ctx.save();

        // 1. NEON GLOW PULSE AT BASE SEAMS
        ctx.beginPath();
        ctx.moveTo(baseV[0].x, baseV[0].y);
        for (let j = 1; j < 6; j++) ctx.lineTo(baseV[j].x, baseV[j].y);
        ctx.closePath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.45 * node.lift})`;
        ctx.lineWidth = 3;
        ctx.stroke();

        // 2. SOFT 3D CONTACT DROP SHADOW
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(topV[0].x, topV[0].y);
        for (let j = 1; j < 6; j++) ctx.lineTo(topV[j].x, topV[j].y);
        ctx.closePath();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
        ctx.shadowBlur = elevation * 1.2 + 8;
        ctx.shadowOffsetX = elevation * 0.45;
        ctx.shadowOffsetY = elevation * 0.95;
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();

        // 3. 3D EXTRUDED SIDE WALLS (DIRECTIONAL STUDIO LIGHT FROM TOP-LEFT)
        // Bottom horizontal wall (Deepest shadow)
        ctx.beginPath();
        ctx.moveTo(topV[3].x, topV[3].y);
        ctx.lineTo(topV[4].x, topV[4].y);
        ctx.lineTo(baseV[4].x, baseV[4].y);
        ctx.lineTo(baseV[3].x, baseV[3].y);
        ctx.closePath();
        const gradBottom = ctx.createLinearGradient(topV[3].x, topV[3].y, baseV[3].x, baseV[3].y);
        gradBottom.addColorStop(0, '#cbd5e1');
        gradBottom.addColorStop(1, '#94a3b8');
        ctx.fillStyle = gradBottom;
        ctx.fill();

        // Bottom-Right wall (Medium-dark shadow)
        ctx.beginPath();
        ctx.moveTo(topV[2].x, topV[2].y);
        ctx.lineTo(topV[3].x, topV[3].y);
        ctx.lineTo(baseV[3].x, baseV[3].y);
        ctx.lineTo(baseV[2].x, baseV[2].y);
        ctx.closePath();
        const gradRight = ctx.createLinearGradient(topV[2].x, topV[2].y, baseV[3].x, baseV[3].y);
        gradRight.addColorStop(0, '#e2e8f0');
        gradRight.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = gradRight;
        ctx.fill();

        // Bottom-Left wall (Soft shadow)
        ctx.beginPath();
        ctx.moveTo(topV[4].x, topV[4].y);
        ctx.lineTo(topV[5].x, topV[5].y);
        ctx.lineTo(baseV[5].x, baseV[5].y);
        ctx.lineTo(baseV[4].x, baseV[4].y);
        ctx.closePath();
        const gradLeft = ctx.createLinearGradient(topV[4].x, topV[4].y, baseV[5].x, baseV[5].y);
        gradLeft.addColorStop(0, '#f1f5f9');
        gradLeft.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = gradLeft;
        ctx.fill();

        // 4. CLEAN PORCELAIN WHITE TOP CAP FACE
        ctx.beginPath();
        ctx.moveTo(topV[0].x, topV[0].y);
        for (let j = 1; j < 6; j++) ctx.lineTo(topV[j].x, topV[j].y);
        ctx.closePath();
        const topGrad = ctx.createLinearGradient(topV[0].x, topV[0].y, topV[3].x, topV[3].y);
        topGrad.addColorStop(0, '#ffffff');
        topGrad.addColorStop(0.7, '#f8fafc');
        topGrad.addColorStop(1, '#f1f5f9');
        ctx.fillStyle = topGrad;
        ctx.fill();

        // 5. CRISP BEVEL SPECULAR HIGHLIGHT
        ctx.beginPath();
        ctx.moveTo(topV[5].x, topV[5].y);
        ctx.lineTo(topV[0].x, topV[0].y);
        ctx.lineTo(topV[1].x, topV[1].y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setupCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-1 overflow-hidden"
    />
  );
};

export default InteractiveHexagonPopupOverlay;
