import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import img0 from './assert/image/palanisamy_hero.jpg';
import img1 from './assert/image/palanisamy_walk_casual.jpg';
import img2 from './assert/image/palanisamy_walk_suit.jpg';
import img3 from './assert/image/palanisamy_suit.jpg';
import img4 from './assert/image/palanisamy_laptop.jpg';
import img5 from './assert/image/palanisamy_book.jpg';
import img6 from './assert/image/palanisamy_contact.jpg';

gsap.registerPlugin(ScrollTrigger);

const frameList = [
  { src: img0, title: "Palanisamy M", subtitle: "Full Stack Developer & Pod Lead", tag: "01 // OVERVIEW" },
  { src: img1, title: "Engineering Walk", subtitle: "Walking into Systems Architecture", tag: "02 // ARCHITECTURE" },
  { src: img2, title: "Corporate Leadership", subtitle: "Walking with Executive Briefcase", tag: "03 // POD LEADERSHIP" },
  { src: img3, title: "Executive Stance", subtitle: "Tailored Navy Suit & Briefcase", tag: "03 // WORK EXPERIENCE" },
  { src: img4, title: "Hands-On Coding", subtitle: "Sitting at Desk Typing on Laptop", tag: "04 // PROJECT BUILDS" },
  { src: img5, title: "Continuous Learning", subtitle: "Reading & Swiping Open Textbook", tag: "05 // ACADEMICS" },
  { src: img6, title: "Direct Collaboration", subtitle: "Holding Smartphone Ready to Connect", tag: "06 // DIRECT DISPATCH" },
];

const PhotorealisticScrubCanvas = () => {
  const canvasRef = useRef(null);
  const portalRef = useRef(null);
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const imagesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    // Set internal resolution
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 360;
    const height = 480;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Preload all 7 images
    let loadedCount = 0;
    const loadedImages = frameList.map((f, i) => {
      const img = new Image();
      img.src = f.src;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameList.length) {
          renderFrame(0, 0, 1);
        }
      };
      return img;
    });
    imagesRef.current = loadedImages;

    // Helper to draw smoothly scaled image centered with border radius
    const drawCoverImage = (img, alpha, scale = 1, offsetY = 0) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;
      const imgRatio = imgW / imgH;
      const canvasRatio = width / height;

      let drawW, drawH, drawX, drawY;
      if (canvasRatio > imgRatio) {
        drawW = width * scale;
        drawH = (width / imgRatio) * scale;
      } else {
        drawH = height * scale;
        drawW = (height * imgRatio) * scale;
      }

      drawX = (width - drawW) / 2;
      drawY = (height - drawH) / 2 + offsetY;

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    // Render interpolation between two adjacent frames
    const renderFrame = (idxA, idxB, blend) => {
      ctx.clearRect(0, 0, width, height);

      const imgA = loadedImages[idxA];
      const imgB = loadedImages[idxB];

      if (blend <= 0.01) {
        drawCoverImage(imgA, 1.0, 1.0, 0);
      } else if (blend >= 0.99) {
        drawCoverImage(imgB, 1.0, 1.0, 0);
      } else {
        // Smooth cross-scrubbing between frames
        drawCoverImage(imgA, 1.0 - blend, 1.0 + blend * 0.03, -blend * 10);
        drawCoverImage(imgB, blend, 1.03 - (1.0 - blend) * 0.03, (1.0 - blend) * 10);
      }
    };

    // Bind to GSAP ScrollTrigger across the full page
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress;
        // Total transitions between 7 frames = 6 segments
        const totalSegments = frameList.length - 1;
        const mapped = p * totalSegments;
        const baseIdx = Math.min(Math.floor(mapped), totalSegments - 1);
        const nextIdx = Math.min(baseIdx + 1, totalSegments);
        const blend = mapped - baseIdx;

        setActiveFrameIdx(blend > 0.5 ? nextIdx : baseIdx);
        renderFrame(baseIdx, nextIdx, blend);
      },
    });

    // 3D Parallax Mouse Tilt
    const onMouseMove = (e) => {
      if (!portalRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      portalRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      trigger.kill();
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const activeData = frameList[activeFrameIdx] || frameList[0];

  return (
    <div
      aria-hidden="true"
      className="fixed right-6 lg:right-14 xl:right-20 top-1/2 -translate-y-1/2 pointer-events-none z-0 hidden lg:block select-none"
    >
      {/* Glow Aura behind frame */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 via-cyan-500/15 to-transparent rounded-3xl blur-3xl" />

      {/* Floating Canvas Architectural Portal */}
      <div
        ref={portalRef}
        className="relative w-72 xl:w-80 aspect-[3/4] rounded-3xl overflow-hidden bg-white/70 p-2.5 shadow-[0_25px_65px_rgba(0,0,0,0.09)] border border-slate-200/90 backdrop-blur-xl transition-transform duration-500 ease-out"
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
          />

          {/* Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/20 pointer-events-none" />

          {/* Real-time Dynamic Frame Caption */}
          <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm text-left pointer-events-none">
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-600 font-bold">
                {activeData.tag}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[9px] font-mono text-emerald-600 font-semibold">60FPS SCRUB</span>
              </span>
            </div>
            <h4 className="text-xs font-display font-bold text-slate-900 leading-tight">
              {activeData.title}
            </h4>
            <p className="text-[11px] font-sans text-slate-500 mt-0.5 leading-snug">
              {activeData.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotorealisticScrubCanvas;
