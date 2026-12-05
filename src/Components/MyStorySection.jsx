import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export default function MyStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TIMELINE[activeIndex];

  const prevStep = () =>
    setActiveIndex((prev) => (prev - 1 + TIMELINE.length) % TIMELINE.length);
  const nextStep = () =>
    setActiveIndex((prev) => (prev + 1) % TIMELINE.length);

  return (
    <section
      id="story"
      className="relative bg-[#111113] text-white py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Year Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>My story</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Let&apos;s go back in time.
            </h2>

            {/* Giant Animated Year */}
            <div className="pt-2 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.year}
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -28, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-7xl sm:text-8xl font-bold tracking-tighter text-white leading-none"
                >
                  {current.year}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Period Label */}
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              {current.period}
            </div>

            {/* Stepper Controls */}
            <div className="pt-2 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={prevStep}
                  aria-label="Previous milestone"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-zinc-300 hover:bg-white hover:text-[#111113] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextStep}
                  aria-label="Next milestone"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-zinc-300 hover:bg-white hover:text-[#111113] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <span className="text-xs font-mono text-zinc-400">
                0{activeIndex + 1} / 0{TIMELINE.length}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / TIMELINE.length) * 100}%` }}
              />
            </div>

            <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 pt-2">
              Click any milestone to inspect
            </p>
          </div>

          {/* Right Timeline List */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-8 border-l border-white/10 space-y-8">
            {TIMELINE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.year + idx}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={`relative cursor-pointer rounded-2xl p-6 transition-all duration-300 border ${
                    isActive
                      ? 'bg-[#1c1c1f] border-white/20 shadow-2xl'
                      : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    className={`absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full border-2 transition-all ${
                      isActive
                        ? 'bg-white border-white shadow-[0_0_14px_rgba(255,255,255,0.8)] scale-110'
                        : 'bg-[#111113] border-zinc-600'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      {item.period}
                    </span>
                    <span className="text-xs font-mono font-semibold text-zinc-500">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-zinc-400 mt-1">
                    {item.company}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {item.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
