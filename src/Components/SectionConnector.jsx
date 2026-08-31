import React from 'react';
import { ArrowDown, Zap } from 'lucide-react';

const SectionConnector = ({ from, to, label }) => {
  return (
    <div className="relative w-full py-8 flex flex-col items-center justify-center z-20 pointer-events-none select-none overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute w-72 h-16 bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent blur-xl" />

      {/* Connecting Flow Thread */}
      <div className="flex flex-col items-center">
        {/* Top connector stem */}
        <div className="w-px h-8 bg-gradient-to-b from-indigo-500/30 to-indigo-600 animate-pulse" />

        {/* Milestone Bridge Pill */}
        <div className="my-1 px-4 py-1.5 rounded-full bg-white/90 border border-indigo-200/80 shadow-[0_4px_16px_rgba(79,70,229,0.08)] backdrop-blur-md flex items-center gap-2">
          <Zap size={11} className="text-amber-500 animate-bounce" />
          <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-slate-700">
            {from} <span className="text-indigo-600 font-extrabold mx-1.5">──▶</span> {to}
          </span>
        </div>

        {/* Bottom connector stem */}
        <div className="w-px h-8 bg-gradient-to-b from-indigo-600 to-indigo-500/30 animate-pulse" />
      </div>
    </div>
  );
};

export default SectionConnector;
