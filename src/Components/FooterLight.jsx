import React from 'react';
import { ArrowUp, ShieldCheck, Heart } from 'lucide-react';
import { soundFX } from '../utils/soundFX';

const FooterLight = () => {
  const scrollToTop = () => {
    soundFX.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const marqueeText = "PALANISAMY M • FULL STACK DEVELOPER & TEAM LEAD • SALEM TAMIL NADU • 200+ SYSTEMS SHIPPED • 99.9% SLA UPTIME • AVAILABLE FOR HIRE • ";

  return (
    <footer className="relative w-full overflow-hidden bg-slate-900 text-white border-t border-slate-800 z-10 select-none px-6 md:px-16 xl:px-24">
      
      {/* MARQUEE */}
      <div className="py-6 border-b border-slate-800 overflow-hidden whitespace-nowrap flex bg-slate-950/40">
        <div className="inline-block animate-marquee font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-slate-500 hover:text-white transition-colors">
          {marqueeText + marqueeText}
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Col 1 */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-indigo-400 uppercase font-semibold">
              ENGINEERING PORTFOLIO
            </span>
            <h3 className="font-display text-3xl font-extrabold text-white">
              Palanisamy M
            </h3>
            <p className="text-sm font-sans text-slate-400 max-w-sm leading-relaxed">
              Full Stack Developer & Engineering Team Lead at Nutz Technovation. Architecting high-throughput distributed web systems, Next.js applications, and Linux cloud infrastructure.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs font-mono text-emerald-400 font-medium">
              <ShieldCheck size={14} />
              <span>PRODUCTION SLA: 99.9% UPTIME</span>
            </div>
          </div>

          {/* Col 2 */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm font-sans">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                NAVIGATION
              </span>
              <a href="#hero" className="text-slate-400 hover:text-white transition-colors">01 // Home</a>
              <a href="#about" className="text-slate-400 hover:text-white transition-colors">02 // About</a>
              <a href="#experience" className="text-slate-400 hover:text-white transition-colors">03 // Experience</a>
              <a href="#projects" className="text-slate-400 hover:text-white transition-colors">04 // Projects</a>
              <a href="#education" className="text-slate-400 hover:text-white transition-colors">05 // Education</a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                CHANNELS
              </span>
              <a href="https://github.com/Palanisamy2" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/palanisamy-m-23a5a72b7/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors">LinkedIn</a>
              <a href="#skills" className="text-slate-400 hover:text-white transition-colors">Skills Arsenal</a>
              <a href="#contact" className="text-slate-400 hover:text-white transition-colors">Direct Dispatch</a>
            </div>
          </div>

          {/* Col 3 */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-6">
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-3 px-6 py-3.5 rounded-full bg-slate-800 hover:bg-indigo-600 text-white border border-slate-700 transition-all duration-300 self-start md:self-end text-xs font-mono font-bold tracking-wider uppercase shadow-md"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
            </button>

            <div className="text-right text-xs font-mono text-slate-400">
              <span>SALEM, TAMIL NADU, INDIA</span>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Palanisamy M. All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span>Crafted with Three.js & Tailwind CSS</span>
          </div>
        </div>

      </div>

    </footer>
  );
};

export default FooterLight;
