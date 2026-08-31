import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const chapters = [
  { id: 'home', num: '01', title: 'OVERVIEW' },
  { id: 'about', num: '02', title: 'ARCHITECTURE' },
  { id: 'skills', num: '03', title: 'ARSENAL' },
  { id: 'projects', num: '04', title: 'WORKS' },
  { id: 'services', num: '05', title: 'CAPABILITIES' },
  { id: 'terminal', num: '06', title: 'CLI SHELL' },
  { id: 'contact', num: '07', title: 'INQUIRY' },
];

const ScrollProgressHUD = () => {
  const [activeChapter, setActiveChapter] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(Math.min(100, Math.max(0, (currentScroll / (totalScroll || 1)) * 100)));

      // Detect active section
      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveChapter(chapters[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3 pointer-events-none select-none">
      {/* Vertical Track */}
      <div className="flex flex-col items-end gap-3 pointer-events-auto">
        {chapters.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-3 py-1 cursor-pointer transition-all"
            >
              {/* Text Label on hover or active */}
              <span
                className={`text-[10px] font-mono tracking-widest uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-[#ceef00] opacity-100 translate-x-0'
                    : 'text-gray-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2'
                }`}
              >
                {ch.num} // {ch.title}
              </span>

              {/* Dot / Indicator Bar */}
              <div
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-6 h-1 bg-[#ceef00] shadow-[0_0_12px_#ceef00]'
                    : 'w-2 h-1 bg-white/20 group-hover:bg-white/60'
                }`}
              />
            </a>
          );
        })}
      </div>

      {/* Progress Counter */}
      <div className="mt-4 pt-4 border-t border-white/10 font-mono text-[10px] text-gray-500 flex items-center gap-1.5">
        <span className="text-[#ceef00] font-bold">{Math.round(scrollProgress)}%</span>
        <span>SCROLL</span>
      </div>
    </div>
  );
};

export default ScrollProgressHUD;
