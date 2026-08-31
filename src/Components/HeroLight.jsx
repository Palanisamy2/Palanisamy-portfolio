import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Home, ChevronRight } from 'lucide-react';
import { soundFX } from '../utils/soundFX';
import palanisamyPhoto from './assert/image/palanisamy_hero.jpg';
import InteractiveHexagonBackground from './InteractiveHexagonBackground';

const HeroLight = () => {
  const [timeStr, setTimeStr] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const shakeTimeoutRef = useRef(null);

  // Springs for interactive 3D mouse shake & tilt on center photo
  const springX = useSpring(0, { stiffness: 220, damping: 20 });
  const springY = useSpring(0, { stiffness: 220, damping: 20 });
  const rotateX = useTransform(springY, [-1, 1], [14, -14]);
  const rotateY = useTransform(springX, [-1, 1], [-16, 16]);

  // Live India Time (GMT+5:30)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      };
      setTimeStr(new Intl.DateTimeFormat('en-GB', options).format(now));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Mouse Movement & Velocity Detection for Shake
  useEffect(() => {
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;

      // Shake velocity detection
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const velocity = Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;

      if (velocity > 14) {
        setIsShaking(true);
        clearTimeout(shakeTimeoutRef.current);
        shakeTimeoutRef.current = setTimeout(() => setIsShaking(false), 240);
      }

      // Add gentle micro-jitter on active mouse move
      const jitter = (Math.random() - 0.5) * 0.06;
      springX.set(normX + jitter);
      springY.set(normY + jitter);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(shakeTimeoutRef.current);
    };
  }, [springX, springY]);

  const scrollTo = (id) => {
    soundFX.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden select-none"
    >
      {/* 1. INTERACTIVE ANIMATED 3D HEXAGONAL RELIEF BACKGROUND WITH GAP GRADIENTS */}
      <InteractiveHexagonBackground />

      {/* Subtle top/bottom gradient fade for flawless integration */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none z-[1]" />

      {/* 2. CENTER STAGE: PALANI [PHOTO] SAMY */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        
        {/* LEFT SIDE: "Award Winning Creative Leader" / "PALANI" */}
        <div className="flex-1 text-center md:text-right flex flex-col items-center md:items-end">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-slate-500 font-sans text-xs sm:text-sm md:text-base tracking-normal font-normal mb-2"
          >
            Full Stack Lead & Architect
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-[#1b1e22] leading-none"
          >
            PALANI
          </motion.h1>
        </div>

        {/* CENTER: VERTICAL ROUNDED PHOTO CARD WITH MOUSE SHAKE & 3D TILT */}
        <div className="flex-shrink-0 flex justify-center my-2 md:my-0">
          <motion.div
            style={{
              x: useTransform(springX, [-1, 1], [-18, 18]),
              y: useTransform(springY, [-1, 1], [-18, 18]),
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }}
            animate={isShaking ? {
              rotateZ: [-1.5, 1.5, -1, 1, 0],
              transition: { duration: 0.22, ease: 'easeInOut' }
            } : { rotateZ: 0 }}
            className="relative w-56 sm:w-64 md:w-72 lg:w-80 aspect-[3/4] rounded-[36px] overflow-hidden shadow-[0_25px_65px_rgba(0,0,0,0.16)] border-4 border-white/90 bg-slate-200 cursor-pointer group"
          >
            <img
              src={palanisamyPhoto}
              alt="Palanisamy M"
              className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            {/* Subtle atmospheric vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* RIGHT SIDE: "Designer & Founder" / "SAMY" / Time & Location */}
        <div className="flex-1 text-center md:text-left flex flex-col items-center md:items-start">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-slate-500 font-sans text-xs sm:text-sm md:text-base tracking-normal font-normal mb-2"
          >
            Nutz Technovation Team Lead
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-[#1b1e22] leading-none"
          >
            SAMY
          </motion.h1>
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-slate-500 font-sans text-xs sm:text-sm tracking-normal font-normal mt-4"
          >
            Salem, India — {timeStr || '11:28'} GMT+5:30
          </motion.span>
        </div>

      </div>

      {/* 3. BOTTOM FLOATING CAPSULE NAVIGATION */}
      <nav
        aria-label="Main Navigation Bar"
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 select-none"
      >
        <div className="bg-[#111315]/95 text-white backdrop-blur-xl border border-white/10 px-3.5 py-2.5 rounded-full flex items-center gap-5 sm:gap-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          
          {/* Home Icon */}
          <button
            onClick={() => scrollTo('hero')}
            className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors"
            title="Home"
          >
            <Home size={18} />
          </button>

          {/* Nav Links */}
          <button
            onClick={() => scrollTo('skills')}
            className="text-xs sm:text-sm font-sans font-medium text-slate-300 hover:text-white transition-colors"
          >
            Skills
          </button>

          <button
            onClick={() => scrollTo('about')}
            className="text-xs sm:text-sm font-sans font-medium text-slate-300 hover:text-white transition-colors"
          >
            About
          </button>

          <button
            onClick={() => scrollTo('projects')}
            className="text-xs sm:text-sm font-sans font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-0.5"
          >
            <span>Portfolio</span>
            <ChevronRight size={13} className="text-slate-400" />
          </button>

          <button
            onClick={() => scrollTo('experience')}
            className="text-xs sm:text-sm font-sans font-medium text-slate-300 hover:text-white transition-colors hidden sm:inline"
          >
            Experience
          </button>

          {/* Vibrant Orange Contact Button */}
          <button
            onClick={() => scrollTo('contact')}
            className="bg-[#f97316] hover:bg-[#ea580c] text-white px-5 py-2.5 rounded-full font-sans font-semibold text-xs sm:text-sm shadow-md shadow-orange-950/40 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Contact me
          </button>

        </div>
      </nav>

    </section>
  );
};

export default HeroLight;
