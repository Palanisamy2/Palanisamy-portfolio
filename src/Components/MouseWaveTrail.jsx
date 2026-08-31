import React, { useEffect, useRef } from 'react';

const MouseWaveTrail = () => {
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

    // Trail points collection
    const points = [];
    const maxPoints = 35;
    let mouse = { x: width / 2, y: height / 2, moved: false };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.moved = true;

      // Add a point with life and wave phase
      points.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
        maxAge: 40,
        waveOffset: Math.random() * Math.PI * 2,
      });

      if (points.length > maxPoints) {
        points.shift();
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let animId;
    let time = 0;

    const render = () => {
      time += 0.08;
      ctx.clearRect(0, 0, width, height);

      // Update points
      for (let i = 0; i < points.length; i++) {
        points[i].age += 1;
      }

      // Remove dead points
      while (points.length > 0 && points[0].age >= points[0].maxAge) {
        points.shift();
      }

      // Draw Glowing Blue Wave Ribbon
      if (points.length > 2) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Draw multiple layered sine waves for fluid liquid water ribbon effect
        for (let wavePass = 0; wavePass < 2; wavePass++) {
          ctx.beginPath();
          for (let i = 0; i < points.length; i++) {
            const pt = points[i];
            const progress = 1 - pt.age / pt.maxAge;
            const waveAmp = (1 - progress) * 14 * (wavePass === 0 ? 1 : -0.8);
            const waveFreq = time + i * 0.4 + pt.waveOffset;

            // Sine wave perturbation along the movement vector
            const waveX = pt.x + Math.sin(waveFreq) * waveAmp;
            const waveY = pt.y + Math.cos(waveFreq) * waveAmp;

            if (i === 0) {
              ctx.moveTo(waveX, waveY);
            } else {
              // Smooth quadratic bezier curve through points
              const prev = points[i - 1];
              const midX = (prev.x + waveX) / 2;
              const midY = (prev.y + waveY) / 2;
              ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
            }
          }

          // Blue gradient wave stroke
          const grad = ctx.createLinearGradient(
            points[0].x,
            points[0].y,
            points[points.length - 1].x,
            points[points.length - 1].y
          );

          if (wavePass === 0) {
            grad.addColorStop(0, 'rgba(56, 189, 248, 0)'); // Cyan fade
            grad.addColorStop(0.5, 'rgba(79, 70, 229, 0.45)'); // Electric Indigo
            grad.addColorStop(1, 'rgba(2, 132, 199, 0.85)'); // Vibrant Ocean Blue
            ctx.strokeStyle = grad;
            ctx.lineWidth = 14;
            ctx.shadowColor = 'rgba(2, 132, 199, 0.6)';
            ctx.shadowBlur = 18;
          } else {
            grad.addColorStop(0, 'rgba(99, 102, 241, 0)');
            grad.addColorStop(0.6, 'rgba(14, 165, 233, 0.55)');
            grad.addColorStop(1, 'rgba(255, 255, 255, 0.9)'); // Bright crest
            ctx.strokeStyle = grad;
            ctx.lineWidth = 6;
            ctx.shadowColor = 'rgba(56, 189, 248, 0.8)';
            ctx.shadowBlur = 10;
          }

          ctx.stroke();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
    />
  );
};

export default MouseWaveTrail;
