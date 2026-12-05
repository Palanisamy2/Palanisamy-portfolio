import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SPIRAL_RINGS = Array.from({ length: 14 });

export default function HeroSection({ theme }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const isDark = theme === 'dark';

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className={`relative pt-6 pb-8 sm:pt-10 sm:pb-10 overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#16181c] text-white' : 'bg-[#f3f3f1] text-[#141416]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[calc(100vh-120px)]">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 z-10">
            {/* Subtle top label */}
            <div
              className={`inline-flex items-center gap-2 text-xs font-normal ${
                isDark ? 'text-zinc-400' : 'text-[#71717a]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isDark ? 'bg-zinc-400' : 'bg-[#71717a]'
                }`}
              />
              <span>{PROFILE.badge}</span>
            </div>

            {/* Headline + Spiral Flip-Pad */}
            <div className="space-y-1">
              <h1
                className={`text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.025em] leading-[1.1] ${
                  isDark ? 'text-white' : 'text-[#141416]'
                }`}
              >
                {PROFILE.greeting}
              </h1>
              <p
                className={`text-4xl sm:text-5xl md:text-[56px] font-medium tracking-[-0.025em] leading-[1.1] ${
                  isDark ? 'text-zinc-400' : 'text-[#8e8e93]'
                }`}
              >
                {PROFILE.subGreeting}
              </p>

              {/* 3D Spiral-Bound Flip-Card Role Switcher */}
              <div className="pt-5 pb-2">
                <div
                  onClick={() => setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
                    }
                  }}
                  title="Click to flip role"
                  className="relative inline-block w-full max-w-[470px] -rotate-[1.2deg] cursor-pointer select-none"
                  style={{ perspective: '1000px' }}
                >
                  {/* Spiral Wire Rings along top edge */}
                  <div className="relative z-30 flex items-center justify-between px-5 sm:px-7 -mb-2.5">
                    {SPIRAL_RINGS.map((_, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div className="w-2.5 h-5 rounded-full border-[2.5px] border-[#71717a] bg-gradient-to-b from-[#e4e4e7] to-[#71717a] shadow-sm" />
                      </div>
                    ))}
                  </div>

                  {/* Stacked Card Deck Layers Underneath */}
                  <div className="relative">
                    <div
                      className={`absolute inset-x-1 -bottom-2 h-full rounded-2xl shadow-xl ${
                        isDark ? 'bg-black' : 'bg-[#27272a]'
                      }`}
                    />
                    <div
                      className={`absolute inset-x-0.5 -bottom-1 h-full rounded-2xl border ${
                        isDark
                          ? 'bg-zinc-800 border-white/10'
                          : 'bg-[#d4d4d8] border-black/10'
                      }`}
                    />

                    {/* Active Front Flip Card */}
                    <div
                      className={`relative z-20 rounded-2xl border px-6 sm:px-8 pt-6 pb-5 shadow-[0_18px_38px_rgba(0,0,0,0.16)] overflow-hidden transition-colors duration-300 ${
                        isDark
                          ? 'bg-[#222429] border-white/10'
                          : 'bg-white border-black/10'
                      }`}
                    >
                      <div className="flex items-center justify-between px-0.5 mb-2 opacity-30">
                        {SPIRAL_RINGS.map((_, idx) => (
                          <span
                            key={idx}
                            className={`w-1.5 h-1.5 rounded-full ${
                              isDark ? 'bg-zinc-400' : 'bg-[#52525b]'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="relative h-10 sm:h-12 flex items-center">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={PROFILE.roles[roleIndex]}
                            initial={{ rotateX: -75, opacity: 0, y: -8 }}
                            animate={{ rotateX: 0, opacity: 1, y: 0 }}
                            exit={{ rotateX: 75, opacity: 0, y: 8 }}
                            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                            style={{ transformOrigin: 'top center' }}
                            className={`text-2xl sm:text-[36px] font-semibold tracking-tight whitespace-nowrap ${
                              isDark ? 'text-white' : 'text-[#141416]'
                            }`}
                          >
                            {PROFILE.roles[roleIndex]}
                          </motion.span>
                        </AnimatePresence>
                      </div>

                      <div className="absolute bottom-2 right-4 text-[10px] font-mono text-[#a1a1aa]">
                        0{roleIndex + 1} / 0{PROFILE.roles.length}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-6 pt-3">
              <button
                onClick={() => scrollTo('contact')}
                className={`inline-flex items-center gap-3 text-sm font-medium pl-5 pr-2 py-2 rounded-full transition-all shadow-md group ${
                  isDark
                    ? 'bg-white text-[#141416] hover:bg-zinc-200'
                    : 'bg-[#18181b] text-white hover:bg-[#27272a]'
                }`}
              >
                <span>Start a project</span>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center group-hover:translate-x-0.5 transition-transform ${
                    isDark ? 'bg-[#141416] text-white' : 'bg-white text-[#18181b]'
                  }`}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                onClick={() => scrollTo('doors')}
                className={`text-sm font-medium transition-colors py-2 ${
                  isDark
                    ? 'text-zinc-400 hover:text-white'
                    : 'text-[#71717a] hover:text-[#141416]'
                }`}
              >
                See my work
              </button>
            </div>
          </div>

          {/* Right Column: Cutout Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[390px] aspect-[3/4] flex items-end justify-center">
              <img
                src={PROFILE.portraitUrl}
                alt={PROFILE.fullName}
                className={`w-full h-full object-contain object-bottom select-none transition-all duration-500 ${
                  isDark
                    ? 'rounded-3xl bg-[#1f2228] pt-4 shadow-2xl'
                    : 'mix-blend-multiply'
                }`}
                style={
                  isDark
                    ? undefined
                    : {
                        maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                        WebkitMaskImage:
                          'linear-gradient(to bottom, black 82%, transparent 100%)',
                      }
                }
              />

              <div className="absolute bottom-14 left-6 sm:left-8 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181b] text-white text-[11px] font-medium shadow-lg border border-white/10">
                <span>Fig. 01</span>
                <span className="text-white/40">•</span>
                <span>Team Lead</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div
          className={`mt-4 pt-5 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono tracking-widest uppercase ${
            isDark
              ? 'border-white/[0.08] text-zinc-400'
              : 'border-black/[0.08] text-[#8e8e93]'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <button
            onClick={() => scrollTo('doors')}
            className="hover:opacity-75 transition-opacity"
          >
            SCROLL DOWN TO EXPLORE
          </button>

          <div>{PROFILE.location}</div>
        </div>
      </div>
    </section>
  );
}
