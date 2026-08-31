import React, { useRef } from 'react';
import { FileDown, Layers, Terminal, ArrowDown, ShieldCheck, Activity } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundFX';

const Hero = () => {
  const handleDownloadCV = () => {
    soundFX.playSuccess();
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#c5a880', '#eae7e0', '#d4af37', '#ffffff'],
    });

    const link = document.createElement("a");
    link.href = "/Palanisamy_M_FullStack_Lead_Resume.pdf";
    link.download = "Palanisamy_M_FullStack_Lead_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const metrics = [
    { num: "200+", label: "SYSTEMS SHIPPED", note: "Enterprise & web applications" },
    { num: "99.9%", label: "PRODUCTION SLA", note: "Contabo Linux VPS & Nginx" },
    { num: "<60ms", label: "QUERY LATENCY", note: "Redis cache & PostgreSQL GIN" },
    { num: "+25%", label: "POD VELOCITY", note: "Nutz Technovation Lead" },
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen pt-36 md:pt-44 pb-20 flex flex-col justify-between px-6 md:px-16 xl:px-24 select-none z-10"
    >
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center">
        
        {/* TOP STATUS BADGE */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#c5a880] uppercase">
              WINTER '26 EDITION // PORTFOLIO VOL. IV
            </span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5a880]/10 border border-[#c5a880]/25 text-[#c5a880] text-[11px] font-mono">
            <ShieldCheck size={12} />
            <span>OPEN FOR ENTERPRISE ARCHITECTURE & POD LEAD</span>
          </div>
        </div>

        {/* CINEMATIC EDITORIAL TITLE */}
        <div className="mb-6">
          <span className="text-xs sm:text-sm font-mono tracking-[0.4em] uppercase text-[#c5a880] block mb-2 font-medium">
            COMMERCE & SYSTEMS ARCHITECTURE
          </span>
          <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl xl:text-[9.5rem] font-bold text-white tracking-tight leading-[0.85] select-none">
            The <span className="italic font-light text-[#c5a880]">RenAIssance</span>
          </h1>
        </div>

        {/* DROP CAP NARRATIVE & PROFILE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="text-base sm:text-xl font-tech text-gray-300 leading-relaxed max-w-2xl">
              <span className="float-left text-5xl sm:text-6xl font-serif text-[#c5a880] leading-none pr-3 font-normal">
                P
              </span>
              alanisamy M is an Engineering Team Lead and Full Stack Developer architecting high-throughput <strong className="text-white">Next.js</strong>, <strong className="text-white">Node.js</strong>, and <strong className="text-white">distributed data platforms</strong> (PostgreSQL row-level locking, ClickHouse, Redis). Leading engineering pods at Nutz Technovation with 99.9% uptime on Linux cloud infrastructure.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleDownloadCV}
                onMouseEnter={() => soundFX.playHover()}
                className="flex items-center gap-2 px-7 py-3.5 bg-[#c5a880] hover:bg-white text-black font-tech font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(197,168,128,0.25)] hover:scale-105"
              >
                <FileDown size={15} />
                <span>Download Executive CV</span>
              </button>

              <a
                href="#systems"
                onClick={() => soundFX.playClick()}
                onMouseEnter={() => soundFX.playHover()}
                className="flex items-center gap-2 px-7 py-3.5 bg-white/[0.03] hover:bg-white/10 text-white border border-white/10 font-tech font-bold text-xs uppercase tracking-widest rounded-full transition-all backdrop-blur-md"
              >
                <Layers size={14} className="text-[#c5a880]" />
                <span>Production Systems</span>
              </a>

              <a
                href="#console"
                onClick={() => soundFX.playClick()}
                className="flex items-center gap-1.5 px-4 py-3.5 text-xs font-mono text-gray-400 hover:text-[#c5a880] transition-colors"
              >
                <Terminal size={14} />
                <span>CLI Shell</span>
              </a>
            </div>
          </div>

          {/* TELEMETRY METRIC PILLARS */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {metrics.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#0e1014]/90 p-5 rounded-2xl border border-white/[0.08] backdrop-blur-xl shadow-xl flex flex-col justify-between group hover:border-[#c5a880]/40 transition-all duration-300"
              >
                <span className="text-[9px] font-mono tracking-widest text-gray-400 uppercase">
                  {stat.label}
                </span>
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#f4f3ef] my-1 group-hover:text-[#c5a880] transition-colors">
                  {stat.num}
                </span>
                <span className="text-[11px] font-tech text-gray-400 leading-tight">
                  {stat.note}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* BOTTOM SCROLL INDICATOR */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between pt-8 border-t border-white/[0.08] text-xs font-mono text-gray-400">
        <div className="flex items-center gap-2">
          <Activity size={13} className="text-[#c5a880]" />
          <span className="uppercase tracking-widest text-[11px]">
            SALEM, TAMIL NADU, INDIA // READY FOR Q2/Q3 ENTERPRISE
          </span>
        </div>

        <a
          href="#architecture"
          onClick={() => soundFX.playClick()}
          className="flex items-center gap-2 hover:text-[#c5a880] transition-colors uppercase tracking-widest text-[11px]"
        >
          <span>Scroll to Architecture</span>
          <ArrowDown size={13} className="animate-bounce text-[#c5a880]" />
        </a>
      </div>

    </section>
  );
};

export default Hero;
