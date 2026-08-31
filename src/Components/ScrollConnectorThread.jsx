import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  { id: 'hero', num: '01', title: 'Home' },
  { id: 'about', num: '02', title: 'About' },
  { id: 'experience', num: '03', title: 'Experience' },
  { id: 'projects', num: '04', title: 'Projects' },
  { id: 'education', num: '05', title: 'Education' },
  { id: 'skills', num: '06', title: 'Arsenal' },
  { id: 'contact', num: '07', title: 'Contact' },
];

const ScrollConnectorThread = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathRef = useRef(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);

        // Find active section
        const scrollPos = window.scrollY + window.innerHeight * 0.45;
        for (let i = chapters.length - 1; i >= 0; i--) {
          const el = document.getElementById(chapters[i].id);
          if (el && el.offsetTop <= scrollPos) {
            setActiveIdx(i);
            break;
          }
        }
      },
    });

    return () => trigger.kill();
  }, []);

  const scrollToChapter = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. LEFT-SIDE LUMINOUS CHAPTER RAIL (DESKTOP) */}
      {scrollProgress > 0.05 && (
        <aside
          aria-label="Storyline Milestones"
          className="fixed left-6 xl:left-10 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center select-none pointer-events-auto transition-opacity duration-500"
        >
          {/* Continuous Connecting Energy Beam */}
          <div className="relative w-0.5 h-64 bg-slate-200/90 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-indigo-600 via-cyan-500 to-indigo-600 transition-all duration-150 ease-out"
              style={{ height: `${scrollProgress * 100}%` }}
            />
            {/* Animated Traveling Pulse Ring */}
            <div
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-indigo-600 shadow-[0_0_12px_rgba(79,70,229,0.8)] border border-white"
              style={{ top: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* Milestone Node Dots with Hover Labels */}
          <div className="absolute inset-y-0 flex flex-col justify-between items-center py-1">
            {chapters.map((ch, idx) => {
              const isActive = activeIdx === idx;
              const isPassed = activeIdx >= idx;
              return (
                <button
                  key={ch.id}
                  onClick={() => scrollToChapter(ch.id)}
                  className="group relative flex items-center justify-center p-1.5 focus:outline-none"
                  title={`Go to ${ch.title}`}
                >
                  {/* Node Ring */}
                  <div
                    className={`w-3 h-3 rounded-full transition-all duration-300 border-2 ${
                      isActive
                        ? 'bg-indigo-600 border-white ring-4 ring-indigo-100 scale-125'
                        : isPassed
                        ? 'bg-indigo-400 border-white'
                        : 'bg-white border-slate-300 hover:border-indigo-400'
                    }`}
                  />

                  {/* Flying Chapter Tag on Hover / Active */}
                  <div
                    className={`absolute left-7 px-2.5 py-1 rounded-lg text-[10px] font-mono whitespace-nowrap transition-all duration-300 pointer-events-none shadow-sm ${
                      isActive
                        ? 'bg-slate-900 text-white opacity-100 translate-x-0 font-bold'
                        : 'bg-white text-slate-600 border border-slate-200 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                  >
                    <span className="text-indigo-400 mr-1.5">{ch.num}</span>
                    <span>{ch.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Current Active Badge at Bottom */}
          <div className="mt-4 px-2 py-1 rounded-md bg-white/90 border border-slate-200 shadow-xs text-[9px] font-mono text-slate-500 font-semibold">
            {chapters[activeIdx]?.num} / 07
          </div>
        </aside>
      )}

      {/* 2. TOP SLIM SCROLL PROGRESS BAR */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-500 transition-all duration-100 ease-out shadow-[0_1px_8px_rgba(79,70,229,0.5)]"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
    </>
  );
};

export default ScrollConnectorThread;
