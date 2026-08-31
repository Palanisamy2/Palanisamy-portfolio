import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Curated fitted color themes per chapter (Clean, dynamic ambient glow)
const themes = [
  {
    id: 'hero',
    bg: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #f1f5f9 100%)',
    ambientOrb1: 'rgba(79, 70, 229, 0.16)',
    ambientOrb2: 'rgba(56, 189, 248, 0.14)',
  },
  {
    id: 'about',
    bg: 'linear-gradient(135deg, #f1f5f9 0%, #ecfeff 50%, #f8fafc 100%)',
    ambientOrb1: 'rgba(6, 182, 212, 0.16)',
    ambientOrb2: 'rgba(99, 102, 241, 0.12)',
  },
  {
    id: 'experience',
    bg: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 40%, #ede9fe 100%)',
    ambientOrb1: 'rgba(99, 102, 241, 0.18)',
    ambientOrb2: 'rgba(30, 41, 59, 0.10)',
  },
  {
    id: 'projects',
    bg: 'linear-gradient(135deg, #f8fafc 0%, #f0fdf4 40%, #e0f2fe 100%)',
    ambientOrb1: 'rgba(16, 185, 129, 0.14)',
    ambientOrb2: 'rgba(14, 165, 233, 0.16)',
  },
  {
    id: 'education',
    bg: 'linear-gradient(135deg, #f8fafc 0%, #fefce8 45%, #fff7ed 100%)',
    ambientOrb1: 'rgba(245, 158, 11, 0.16)',
    ambientOrb2: 'rgba(79, 70, 229, 0.10)',
  },
  {
    id: 'skills',
    bg: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 50%, #f1f5f9 100%)',
    ambientOrb1: 'rgba(99, 102, 241, 0.16)',
    ambientOrb2: 'rgba(168, 85, 247, 0.12)',
  },
  {
    id: 'contact',
    bg: 'linear-gradient(135deg, #f8fafc 0%, #f0fdfa 50%, #eff6ff 100%)',
    ambientOrb1: 'rgba(20, 184, 166, 0.18)',
    ambientOrb2: 'rgba(59, 130, 246, 0.14)',
  },
];

const DynamicBackgroundStage = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.4,
      onUpdate: () => {
        const scrollPos = window.scrollY + window.innerHeight * 0.42;
        for (let i = themes.length - 1; i >= 0; i--) {
          const el = document.getElementById(themes[i].id);
          if (el && el.offsetTop <= scrollPos) {
            setCurrentIdx(i);
            break;
          }
        }
      },
    });

    return () => trigger.kill();
  }, []);

  const activeTheme = themes[currentIdx] || themes[0];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Dynamic Framer Motion Background Gradient */}
      <motion.div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        animate={{ background: activeTheme.bg }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* 2. Floating Ambient Glow Orbs with Physics Motion */}
      <motion.div
        className="absolute -top-40 -left-40 w-[650px] h-[650px] rounded-full blur-[120px] pointer-events-none"
        animate={{
          backgroundColor: activeTheme.ambientOrb1,
          x: [0, 40, -30, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          backgroundColor: { duration: 1.2 },
          x: { repeat: Infinity, duration: 18, ease: 'easeInOut' },
          y: { repeat: Infinity, duration: 22, ease: 'easeInOut' },
          scale: { repeat: Infinity, duration: 15, ease: 'easeInOut' },
        }}
      />

      <motion.div
        className="absolute -bottom-40 right-10 w-[700px] h-[700px] rounded-full blur-[130px] pointer-events-none"
        animate={{
          backgroundColor: activeTheme.ambientOrb2,
          x: [0, -50, 40, 0],
          y: [0, 40, -30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          backgroundColor: { duration: 1.2 },
          x: { repeat: Infinity, duration: 20, ease: 'easeInOut' },
          y: { repeat: Infinity, duration: 24, ease: 'easeInOut' },
          scale: { repeat: Infinity, duration: 16, ease: 'easeInOut' },
        }}
      />

      {/* 3. Subtle Animated Blueprint Mesh Grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
};

export default DynamicBackgroundStage;
