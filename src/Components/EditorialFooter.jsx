import React from 'react';
import { ArrowUp, Shield } from 'lucide-react';
import { soundFX } from '../utils/soundFX';

const EditorialFooter = () => {
  const scrollToTop = () => {
    soundFX.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const marqueeText = "THE RENAISSANCE EDITION • PALANISAMY M • ENGINEERING TEAM LEAD • WINTER 2026 • 200+ SYSTEMS SHIPPED • 99.9% PRODUCTION SLA • ";

  return (
    <footer className="relative w-full overflow-hidden bg-[#050608] text-white border-t border-white/[0.08] z-10 select-none px-6 md:px-16 xl:px-24">
      
      {/* CONTINUOUS RUNNING KINETIC MARQUEE */}
      <div className="py-6 border-b border-white/[0.08] overflow-hidden whitespace-nowrap flex bg-white/[0.01]">
        <div className="inline-block animate-marquee font-serif text-2xl sm:text-4xl lg:text-5xl uppercase tracking-wider text-white/20 hover:text-white/60 transition-colors">
          {marqueeText + marqueeText}
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Col 1: Brand & Status */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#c5a880] uppercase">
              WINTER '26 // PUBLICATION COLOPHON
            </span>

            <h3 className="font-serif text-2xl font-bold text-white uppercase tracking-wider">
              Palanisamy M
            </h3>

            <p className="text-xs md:text-sm font-tech text-gray-400 max-w-sm leading-relaxed">
              Engineering Team Lead at Nutz Technovation Private Limited. Architecting high-throughput distributed systems, Next.js web applications, and Linux cloud infrastructure.
            </p>

            <div className="flex items-center gap-2 pt-2 text-[10px] font-mono text-gray-500">
              <Shield size={12} className="text-[#c5a880]" />
              <span>NODE: IN-PRODUCTION // SLA: 99.9% UPTIME</span>
            </div>
          </div>

          {/* Col 2: Navigation Map */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs font-tech">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                CHAPTERS
              </span>
              <a href="#hero" className="text-gray-400 hover:text-white transition-colors">01 // RenAIssance</a>
              <a href="#architecture" className="text-gray-400 hover:text-white transition-colors">02 // Architecture</a>
              <a href="#systems" className="text-gray-400 hover:text-white transition-colors">03 // Systems</a>
              <a href="#arsenal" className="text-gray-400 hover:text-white transition-colors">04 // Arsenal</a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                DISPATCH
              </span>
              <a href="https://github.com/Palanisamy2" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#c5a880] transition-colors">GitHub Repository</a>
              <a href="https://www.linkedin.com/in/palanisamy-m-23a5a72b7/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#c5a880] transition-colors">LinkedIn Profile</a>
              <a href="#console" className="text-gray-400 hover:text-white transition-colors">Developer CLI Shell</a>
              <a href="#dispatch" className="text-gray-400 hover:text-white transition-colors">Executive Inquiry</a>
            </div>
          </div>

          {/* Col 3: Back to Top */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-6">
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-3 px-5 py-3 rounded-full bg-white/[0.04] hover:bg-[#c5a880] text-gray-300 hover:text-black border border-white/10 transition-all duration-300 self-start md:self-end text-xs font-mono font-bold tracking-wider uppercase"
            >
              <span>Back to Zenith</span>
              <ArrowUp size={13} className="group-hover:-translate-y-1 transition-transform" />
            </button>

            <div className="text-right text-[10px] font-mono text-gray-500">
              <span>EDITION: WINTER 2026 // BUILD 4.2.0</span>
            </div>
          </div>

        </div>

        {/* Bottom Metadata */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} Palanisamy M. Crafted in Salem, Tamil Nadu, India.
          </div>

          <div className="flex items-center gap-4">
            <span>DISTRIBUTED ARCHITECTURE</span>
            <span>•</span>
            <span className="text-[#c5a880]">AVAILABLE Q2/Q3</span>
          </div>
        </div>

      </div>

    </footer>
  );
};

export default EditorialFooter;
