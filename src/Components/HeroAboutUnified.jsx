import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Home, ChevronRight, Layers, Server, Database } from 'lucide-react';
import { soundFX } from '../utils/soundFX';
import palanisamyPhoto from './assert/image/palanisamy_hero.jpg';

const HeroAboutUnified = () => {
  const containerRef = useRef(null);
  const [timeStr, setTimeStr] = useState('');
  const [windowH, setWindowH] = useState(typeof window !== 'undefined' ? window.innerHeight : 850);
  const [windowW, setWindowW] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  // Live India Time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now)
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowH(window.innerHeight);
      setWindowW(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mouse parallax springs for 8K background
  const bgSpringX = useSpring(0, { stiffness: 120, damping: 22 });
  const bgSpringY = useSpring(0, { stiffness: 120, damping: 22 });
  const bgTranslateX = useTransform(bgSpringX, [-1, 1], [-15, 15]);
  const bgTranslateY = useTransform(bgSpringY, [-1, 1], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      bgSpringX.set(normX);
      bgSpringY.set(normY);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [bgSpringX, bgSpringY]);

  // Track scroll position of this container (from 0 to containerHeight)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 24 });

  const isDesktop = windowW >= 1024;

  // ============================================================
  // CARD TRAVEL & 3D FLIP DYNAMICS:
  // - On Home (progress = 0): Center x = 0, y = 0, rotateY = 0 (NO FLIP ON HOME)
  // - As you scroll (0.02 < progress < 0.5): Travels exactly 1 viewport height into About!
  // - In About (progress >= 0.5): Docks on the left side of the About page, full page visible!
  // ============================================================
  // Y position: moves from Hero center (0) down to About center (windowH)
  const cardY = useTransform(smoothProgress, [0, 0.5], [0, windowH]);

  // X position: moves from center (0) to left column (-290px on desktop)
  const cardX = useTransform(smoothProgress, [0, 0.5], [0, isDesktop ? -290 : 0]);

  // 3D Flip: FLIPS ONLY AS YOU SCROLL (0deg -> 360deg), completing as it docks!
  const cardRotateY = useTransform(smoothProgress, [0.05, 0.48], [0, 360]);

  // About Content:
  // COMPLETELY HIDDEN until the card lands in About, then smoothly fades in!
  const aboutContentOpacity = useTransform(smoothProgress, [0.42, 0.5], [0, 1]);
  const aboutContentX = useTransform(smoothProgress, [0.42, 0.5], [35, 0]);

  const scrollTo = (id) => {
    soundFX.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative w-full bg-white select-none">

      {/* ============================================================
          SECTION 1: HERO LANDING PAGE WITH 8K ULTRA-HIGH RESOLUTION 3D ARCHITECTURAL WALL
          ============================================================ */}
      <section
        id="hero"
        className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-white"
      >
        {/* 8K CRYSTAL-CLEAR 3D ARCHITECTURAL WALL BACKGROUND (ZERO WATERMARK, ZERO BLUR) */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <motion.div
            style={{
              x: bgTranslateX,
              y: bgTranslateY,
            }}
            animate={{
              scale: [1.03, 1.05, 1.03],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full"
          >
            <img
              src="/hexagon_wall_8k.jpg"
              alt="8K 3D Architectural Hexagon Wall"
              className="w-full h-full object-cover filter contrast-[1.02] brightness-[1.01]"
            />
          </motion.div>
        </div>

        {/* Center Trio Stage: Mathematically Symmetrical 3-Column Grid */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 items-center">

          {/* LEFT: "Full Stack Lead & Architect" / "PALANI" (With generous right padding so it NEVER cuts off!) */}
          <div className="md:col-span-4 text-center md:text-right pr-0 md:pr-8 lg:pr-12 flex flex-col items-center md:items-end">
            <span className="text-slate-500 font-sans text-xs sm:text-sm md:text-base tracking-normal font-normal mb-2">
              Full Stack Lead & Architect
            </span>
            <h1 className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-[#1b1e22] leading-none">
              PALANI
            </h1>
          </div>

          {/* CENTER: EXACT SPACER SLOT FOR THE CARD (Matching width so PALANI and SAMY have identical margins) */}
          <div className="md:col-span-4 flex justify-center my-4 md:my-0">
            <div className="w-56 sm:w-64 md:w-72 lg:w-76 aspect-[3/4] opacity-0 pointer-events-none" />
          </div>

          {/* RIGHT: "Nutz Technovation Team Lead" / "SAMY" (With equal left padding) */}
          <div className="md:col-span-4 text-center md:text-left pl-0 md:pl-8 lg:pl-12 flex flex-col items-center md:items-start">
            <span className="text-slate-500 font-sans text-xs sm:text-sm md:text-base tracking-normal font-normal mb-2">
              Nutz Technovation Team Lead
            </span>
            <h1 className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-[#1b1e22] leading-none">
              SAMY
            </h1>
            <span className="text-slate-500 font-sans text-xs sm:text-sm tracking-normal font-normal mt-4">
              Salem, India — {timeStr || '11:58'} GMT+5:30
            </span>
          </div>

        </div>

        {/* BOTTOM FLOATING DARK CAPSULE NAVBAR (EXACT AS REFERENCE) */}
        <nav
          aria-label="Main Navigation Bar"
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 select-none"
        >
          <div className="bg-[#111315]/95 text-white backdrop-blur-xl border border-white/10 px-3.5 py-2.5 rounded-full flex items-center gap-5 sm:gap-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">

            <button
              onClick={() => scrollTo('hero')}
              className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors"
              title="Home"
            >
              <Home size={18} />
            </button>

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

            <button
              onClick={() => scrollTo('contact')}
              className="bg-[#f97316] hover:bg-[#ea580c] text-white px-5 py-2.5 rounded-full font-sans font-semibold text-xs sm:text-sm shadow-md shadow-orange-950/40 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Contact me
            </button>

          </div>
        </nav>
      </section>

      {/* ============================================================
          THE PERSISTENT TRAVELING & 3D FLIPPING CARD:
          Centered on Home between PALANI and SAMY.
          Smoothly travels down 1 viewport height and flips 360deg in 3D during scroll!
          Docks directly into the About section.
          ============================================================ */}
      <div className="absolute top-[50vh] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
        <motion.div
          style={{
            x: cardX,
            y: cardY,
            rotateY: cardRotateY,
            transformPerspective: 1200,
          }}
          className="w-56 sm:w-64 md:w-72 lg:w-76 aspect-[3/4] rounded-[36px] overflow-hidden shadow-[0_25px_65px_rgba(0,0,0,0.16)] border-4 border-white/90 bg-slate-200 pointer-events-auto group cursor-pointer"
        >
          <img
            src={palanisamyPhoto}
            alt="Palanisamy M"
            className="w-full h-full object-cover object-top filter contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </div>

      {/* ============================================================
          SECTION 2: ABOUT PAGE (EXACT 100VH FULL PAGE VIEW)
          When the card arrives, the entire About section is centered in the viewport!
          ============================================================ */}
      <section
        id="about"
        className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden z-10 px-6 md:px-16 xl:px-24 bg-white"
      >
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column Spacer (Where the traveling card docks) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-56 sm:w-64 md:w-72 lg:w-76 aspect-[3/4] opacity-0 pointer-events-none" />
            </div>

            {/* Right Column: SIMPLE, MINIMAL ABOUT CONTENT (REVEALED IN FULL WHEN CARD DOCKS) */}
            <motion.div
              style={{
                opacity: aboutContentOpacity,
                x: aboutContentX,
              }}
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >
              {/* Category Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-semibold self-start">
                <span className="w-2 h-2 rounded-full bg-indigo-600" />
                <span>02 // ABOUT & CORE FOCUS</span>
              </div>

              {/* Title */}
              <div>
                <h2 className="font-display text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  Architecting Systems with <br />
                  <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                    Speed, Scale & Precision.
                  </span>
                </h2>
                <p className="mt-3 text-base font-sans text-indigo-600 font-semibold">
                  Engineering Team Lead @ Nutz Technovation Private Limited
                </p>
              </div>

              {/* 3 Simple Core Pillars (Clean, Minimalist, No Clutter) */}
              <div className="space-y-3 pt-2">

                {/* Pillar 1 */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-200 transition-all duration-300 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0 mt-0.5">
                    <Layers size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900">
                      Enterprise Full-Stack Architecture
                    </h4>
                    <p className="text-xs font-sans text-slate-500 mt-0.5 leading-relaxed">
                      Building modular ERP platforms and high-speed SSR web apps with Next.js, Node.js, and fine-grained RBAC controls.
                    </p>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-200 transition-all duration-300 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0 mt-0.5">
                    <Server size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900">
                      Linux DevOps & 99.9% Production SLA
                    </h4>
                    <p className="text-xs font-sans text-slate-500 mt-0.5 leading-relaxed">
                      Configuring production Contabo Linux VPS with Nginx reverse proxies, SSL termination, and PM2 zero-downtime clustering.
                    </p>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-200 transition-all duration-300 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <Database size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900">
                      High-Throughput Caching & Database Optimization
                    </h4>
                    <p className="text-xs font-sans text-slate-500 mt-0.5 leading-relaxed">
                      Optimizing PostgreSQL row-level locks and Redis in-memory caches, slashing repetitive read pressure with sub-60ms API speeds.
                    </p>
                  </div>
                </div>

              </div>

              {/* Quick Metric Badges */}
              <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                  +25% Pod Velocity
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                  99.9% Uptime SLA
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                  200+ Daily Transactions
                </span>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default HeroAboutUnified;
