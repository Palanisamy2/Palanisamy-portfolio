import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { DOORS } from '../data/portfolioData';

export default function DoorsSection({ onSelectDoor }) {
  const [hoveredDoorId, setHoveredDoorId] = useState(null);

  return (
    <section
      id="doors"
      className="relative bg-[#1f2326] text-white pt-20 sm:pt-24 pb-0 overflow-hidden"
    >
      {/* Subtle overhead ambient light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 50% 25%, rgba(255,255,255,0.06) 0%, rgba(31,35,38,0) 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Centered Heading */}
        <h2 className="text-center text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-14 sm:mb-20">
          Magic happens behind the doors
        </h2>

        {/* 4 Arched 3D Doors */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 max-w-5xl mx-auto items-end">
          {DOORS.map((door, idx) => {
            const isHovered = hoveredDoorId === door.id;
            const someHovered = hoveredDoorId !== null;
            // For the first door (idx 0), float the text to the right; for doors 1-3, float it to the left (matches screenshot!)
            const showPanelOnRight = idx === 0;

            return (
              <div
                key={door.id}
                onMouseEnter={() => setHoveredDoorId(door.id)}
                onMouseLeave={() => setHoveredDoorId(null)}
                onClick={() => onSelectDoor(door.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDoor(door.id);
                  }
                }}
                className={`door-card group relative cursor-pointer focus:outline-none transition-all duration-500 ${
                  someHovered && !isHovered
                    ? 'lg:opacity-0 lg:pointer-events-none'
                    : 'opacity-100'
                }`}
              >
                {/* Outer Arched Doorframe */}
                <div className="door-perspective relative mx-auto w-[210px] sm:w-[220px] h-[350px] sm:h-[380px] rounded-t-[115px] bg-[#3b4046] p-[10px] pb-0 shadow-[0_25px_60px_rgba(0,0,0,0.65)] border-t border-x border-white/15">
                  {/* Inner Dark Recessed Jamb */}
                  <div className="relative w-full h-full rounded-t-[106px] overflow-hidden bg-[#0a0c0e]">
                    {/* Interior glow */}
                    <div
                      className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-55"
                      style={{
                        background: `radial-gradient(circle at 60% 48%, ${door.doorHighlight}55 0%, transparent 72%)`,
                      }}
                    />

                    {/* Swinging Arched Door Leaf */}
                    <div
                      className="door-leaf relative z-10 w-full h-full rounded-t-[106px] flex flex-col justify-between pt-14 pb-8 px-5 border-t border-r border-white/15 shadow-2xl overflow-hidden"
                      style={{
                        backgroundColor: door.doorColor,
                        backgroundImage:
                          'repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 6px)',
                      }}
                    >
                      {/* Inner Arched Molding Border */}
                      <div className="pointer-events-none absolute inset-3 bottom-4 rounded-t-[94px] border border-black/20" />

                      {/* Brass Nameplate */}
                      <div className="brass-plate relative z-10 mx-auto px-3 py-2 rounded-[4px] text-center w-[86%] mt-4">
                        <span className="block text-[9.5px] font-bold tracking-wider text-[#1a1405] uppercase truncate">
                          {door.plateTitle}
                        </span>
                      </div>

                      {/* White "Click to enter" Pill on Hover (matches screenshot) */}
                      <div className="relative z-20 flex justify-center">
                        <span
                          className={`px-3.5 py-1 rounded-full bg-white text-[#141416] text-[10px] font-semibold shadow-lg transition-all duration-300 ${
                            isHovered
                              ? 'opacity-100 scale-100'
                              : 'opacity-0 scale-90 pointer-events-none'
                          }`}
                        >
                          Click to enter
                        </span>
                      </div>

                      {/* Brass Lever Handle + Keyhole */}
                      <div className="relative z-10 flex flex-col items-end pr-1.5 mb-8">
                        <div className="flex items-center">
                          <div className="w-6 h-1.5 rounded-full bg-gradient-to-r from-[#f3e5ab] to-[#b8860b] shadow-md" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#d4af37] -ml-1 border border-amber-900/40" />
                        </div>
                        <div className="w-1.5 h-2.5 rounded-full bg-[#d4af37]/80 mt-1.5 mr-0.5 border border-black/30" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clean Borderless Floating Info Block beside Hovered Door (matches screenshot) */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, x: showPanelOnRight ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: showPanelOnRight ? -16 : 16 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className={`hidden lg:block absolute top-1/2 -translate-y-1/2 z-40 w-[330px] pointer-events-none ${
                        showPanelOnRight
                          ? 'left-[calc(100%+48px)]'
                          : 'right-[calc(100%+48px)]'
                      }`}
                    >
                      <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                        {door.title}
                      </h3>
                      <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 mt-1.5">
                        {door.navLabel} • PRODUCTION SYSTEMS
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {door.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-center gap-2.5 text-sm text-zinc-200"
                          >
                            <CheckCircle2 className="w-4 h-4 text-white/80 shrink-0" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Mobile/Tablet Tap Caption */}
                <div className="mt-3 mb-4 text-center lg:hidden">
                  <span className="text-xs font-medium text-zinc-300">
                    Tap to enter {door.plateTitle}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Continuous Baseboard & Floor Trim */}
      <div className="relative w-full h-3 bg-[#2c3036] border-t border-white/10" />
      <div className="relative w-full h-12 bg-gradient-to-b from-[#171a1d] to-[#111113]" />
    </section>
  );
}
