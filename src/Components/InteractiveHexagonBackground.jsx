import React, { useEffect, useRef } from 'react';

const InteractiveHexagonBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Mouse coordinates with smoothing
    let mouse = { x: -9999, y: -9999, active: false };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave, { passive: true });

    // ============================================================
    // 3D ARCHITECTURAL HEXAGON HONEYCOMB PARAMETERS (MATCHING ADOBE STOCK)
    // ============================================================
    // Radius of hexagon: R = 44px
    const R = 44;
    const r = (Math.sqrt(3) / 2) * R; // ~38.1px (half-height)

    // Flat top/bottom hexagonal spacing:
    // dx = 1.5 * R = 66px
    // dy = 2 * r = sqrt(3) * R = 76.2px
    const dx = 1.5 * R;
    const dy = 2 * r;

    // Hover Radius: generous cluster around cursor
    const hoverRadius = 220;
    const maxLift = 22; // 3D extrusion height in pixels

    // Vertices of a hexagon with horizontal top & bottom edges
    // Centered at (0, 0):
    // 0: (-R/2, -r)  [top-left]
    // 1: ( R/2, -r)  [top-right]
    // 2: ( R,    0)  [right]
    // 3: ( R/2,  r)  [bottom-right]
    // 4: (-R/2,  r)  [bottom-left]
    // 5: (-R,    0)  [left]
    const getHexVertices = (cx, cy) => [
      { x: cx - R / 2, y: cy - r },
      { x: cx + R / 2, y: cy - r },
      { x: cx + R,     y: cy     },
      { x: cx + R / 2, y: cy + r },
      { x: cx - R / 2, y: cy + r },
      { x: cx - R,     y: cy     },
    ];

    let animId;

    const render = () => {
      // 1. PURE 100% FLAT WHITE SCREEN
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // 2. RENDER REAL 3D EXTRUDED ARCHITECTURAL TILES ONLY NEAR CURSOR
      if (mouse.active) {
        const minCol = Math.max(0, Math.floor((mouse.x - hoverRadius - R * 2) / dx));
        const maxCol = Math.min(Math.ceil(width / dx) + 1, Math.ceil((mouse.x + hoverRadius + R * 2) / dx));
        const minRow = Math.max(0, Math.floor((mouse.y - hoverRadius - dy * 2) / dy));
        const maxRow = Math.min(Math.ceil(height / dy) + 1, Math.ceil((mouse.y + hoverRadius + dy * 2) / dy));

        // Collect all active tiles in range to sort by Y (painter's algorithm for correct 3D overlap)
        const activeTiles = [];

        for (let col = minCol; col <= maxCol; col++) {
          for (let row = minRow; row <= maxRow; row++) {
            const cx = col * dx;
            const cy = row * dy + ((col % 2) * r);

            const dist = Math.hypot(cx - mouse.x, cy - mouse.y);

            if (dist < hoverRadius) {
              const norm = 1 - dist / hoverRadius; // 1 at mouse center, 0 at edge
              // Natural stepped elevation
              const lift = Math.pow(norm, 1.3) * maxLift;
              activeTiles.push({ cx, cy, lift, norm });
            }
          }
        }

        // Sort tiles from top to bottom so lower extruded tiles correctly overlap shadows
        activeTiles.sort((a, b) => a.cy - b.cy);

        // Render each 3D Extruded Hexagon
        for (let i = 0; i < activeTiles.length; i++) {
          const { cx, cy, lift, norm } = activeTiles[i];
          if (lift < 0.5) continue;

          // Top cap is elevated upwards by lift pixels
          const topCy = cy - lift;

          const baseV = getHexVertices(cx, cy);
          const topV = getHexVertices(cx, topCy);

          ctx.save();

          // -----------------------------------------------------------
          // STEP A: SOFT 3D CONTACT DROP SHADOW ON FLOOR & NEIGHBORS
          // -----------------------------------------------------------
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(topV[0].x, topV[0].y);
          for (let j = 1; j < 6; j++) ctx.lineTo(topV[j].x, topV[j].y);
          ctx.closePath();

          ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
          ctx.shadowBlur = lift * 1.2 + 4;
          ctx.shadowOffsetX = lift * 0.45;
          ctx.shadowOffsetY = lift * 0.95;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.fill();
          ctx.restore();

          // -----------------------------------------------------------
          // STEP B: 3D EXTRUDED SIDE WALLS (ISOMETRIC TOP-LEFT SHADING)
          // -----------------------------------------------------------
          // Wall 1: Bottom Horizontal Face (Vertices 3 to 4) - Deepest shadow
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

          // Wall 2: Bottom-Right Face (Vertices 2 to 3) - Medium-dark shadow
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

          // Wall 3: Bottom-Left Face (Vertices 4 to 5) - Medium shadow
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

          // -----------------------------------------------------------
          // STEP C: CLEAN PORCELAIN WHITE TOP CAP FACE
          // -----------------------------------------------------------
          ctx.beginPath();
          ctx.moveTo(topV[0].x, topV[0].y);
          for (let j = 1; j < 6; j++) ctx.lineTo(topV[j].x, topV[j].y);
          ctx.closePath();

          // Subtle studio lighting gradient across top cap (light from top-left)
          const topGrad = ctx.createLinearGradient(topV[0].x, topV[0].y, topV[3].x, topV[3].y);
          topGrad.addColorStop(0, '#ffffff');
          topGrad.addColorStop(0.7, '#f8fafc');
          topGrad.addColorStop(1, '#f1f5f9');
          ctx.fillStyle = topGrad;
          ctx.fill();

          // -----------------------------------------------------------
          // STEP D: BEVEL HIGHLIGHT & SHADOW SEAM (NO PENCIL OUTLINE!)
          // -----------------------------------------------------------
          // Crisp Top-Left Bevel Highlight (Light catching top edge)
          ctx.beginPath();
          ctx.moveTo(topV[5].x, topV[5].y);
          ctx.lineTo(topV[0].x, topV[0].y);
          ctx.lineTo(topV[1].x, topV[1].y);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Subtle Bottom-Right Edge Seam
          ctx.beginPath();
          ctx.moveTo(topV[2].x, topV[2].y);
          ctx.lineTo(topV[3].x, topV[3].y);
          ctx.lineTo(topV[4].x, topV[4].y);
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
          ctx.lineWidth = 1.0;
          ctx.stroke();

          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-white"
    />
  );
};

export default InteractiveHexagonBackground;
