import React from 'react';
import { useInView } from 'react-intersection-observer';
import { Users, Server, Database, Cpu, CheckCircle2, ArrowUpRight } from 'lucide-react';
import palanisamyImg from './assert/image/palanisamy-img.png';
import TiltCard from './TiltCard';
import { soundFX } from '../utils/soundFX';

const Architecture = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const corePillars = [
    {
      icon: Users,
      title: "Pod Leadership & Velocity",
      desc: "Leading full-stack engineering pods at Nutz Technovation. Spearheading sprint planning, task prioritization, architectural decisions, and PR reviews resulting in a 25% improvement in deployment velocity.",
    },
    {
      icon: Server,
      title: "Linux DevOps & 99.9% SLA",
      desc: "Administering and configuring production Contabo Linux VPS hosting multi-tenant services. Implemented Nginx reverse proxies with SSL termination, PM2 process clustering, and automated health checks.",
    },
    {
      icon: Database,
      title: "Distributed Data Stores & Caching",
      desc: "Formulating Redis caching strategies and optimized database indices (B-tree / GIN) across PostgreSQL and MySQL instances, reducing repetitive DB calls by 40% with sub-60ms API response latency.",
    },
    {
      icon: Cpu,
      title: "Clean Modular Architecture",
      desc: "Architecting modular full-stack solutions using Next.js (App Router / SSR) and Node/Express, enforcing clean code patterns, automated error handling, and robust type safety.",
    },
  ];

  return (
    <section
      id="architecture"
      ref={ref}
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-white/[0.08] px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#c5a880] uppercase">
                02 // SYSTEM ARCHITECTURE & LEADERSHIP
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-[0.9]">
              Engineering <br />
              <span className="italic font-light text-[#c5a880]">Excellence</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base font-tech text-gray-300 leading-relaxed">
              <span className="float-left text-5xl font-serif text-[#c5a880] leading-none pr-3 font-normal">
                W
              </span>
              ith 4+ years of dedicated engineering evolution — from creative design prototypes to leading enterprise engineering pods — I specialize in turning complex architectural challenges into resilient, sub-50ms digital platforms.
            </p>
          </div>
        </div>

        {/* BENTO ARCHITECTURE SHOWCASE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* COLUMN 1: BIOMETRIC DOSSIER CARD */}
          <div className="lg:col-span-5 flex flex-col">
            <TiltCard className="h-full" tiltStrength={5}>
              <div className="bg-[#0e1014]/90 rounded-3xl p-6 md:p-8 h-full flex flex-col justify-between border border-white/[0.12] backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
                
                {/* Laser scan line on hover */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#c5a880] to-transparent opacity-0 group-hover:opacity-100 group-hover:top-full transition-all duration-1000 ease-in-out pointer-events-none" />

                {/* Card Titlebar */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] text-[10px] font-mono text-gray-400">
                  <span>BIO-DOSSIER // PALANISAMY M</span>
                  <span className="text-[#c5a880] flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping" /> VERIFIED LEAD
                  </span>
                </div>

                {/* Image Frame */}
                <div className="relative my-6 aspect-[4/5] rounded-2xl overflow-hidden border border-white/[0.08] bg-black/60">
                  <img
                    src={palanisamyImg}
                    alt="Palanisamy M"
                    className="w-full h-full object-cover object-top grayscale contrast-125 brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-transparent to-transparent opacity-85" />
                  
                  {/* Badge Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#08090b]/85 backdrop-blur-md border border-white/10">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-white font-bold">Palanisamy M</span>
                      <span className="text-[#c5a880]">Salem, India</span>
                    </div>
                    <span className="text-[10px] font-tech text-gray-400 block mt-0.5">
                      Engineering Team Lead @ Nutz Technovation
                    </span>
                  </div>
                </div>

                {/* Engagement & Metric Footer */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
                  <div>
                    <span className="text-3xl font-serif font-bold text-[#eae7e0]">+120%</span>
                    <p className="text-[10px] font-tech text-gray-400 uppercase tracking-wider leading-tight mt-1">
                      Avg Client Engagement Increase
                    </p>
                  </div>
                  <div>
                    <span className="text-3xl font-serif font-bold text-[#c5a880]">4+ Yrs</span>
                    <p className="text-[10px] font-tech text-gray-400 uppercase tracking-wider leading-tight mt-1">
                      Continuous Engineering Mastery
                    </p>
                  </div>
                </div>

              </div>
            </TiltCard>
          </div>

          {/* COLUMN 2: 4 PRODUCTION PILLARS */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
              {corePillars.map((pillar, idx) => (
                <TiltCard key={idx} tiltStrength={4}>
                  <div className="bg-[#0e1014]/90 p-6 md:p-8 rounded-3xl h-full flex flex-col justify-between border border-white/[0.08] hover:border-[#c5a880]/40 transition-all duration-300 group shadow-xl">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#c5a880] mb-6 group-hover:scale-110 group-hover:bg-[#c5a880]/15 transition-all duration-300">
                        <pillar.icon size={20} />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-[#c5a880] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-xs md:text-sm font-tech text-gray-400 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] font-mono text-gray-500">
                      <CheckCircle2 size={12} className="text-[#c5a880]" />
                      <span>PRODUCTION VERIFIED</span>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>

            {/* Architecture Consultation Banner */}
            <div className="bg-[#0e1014]/90 p-6 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#c5a880] shadow-[0_0_12px_#c5a880]" />
                <span className="text-xs md:text-sm font-tech text-gray-300">
                  Ready to architect or lead your next distributed platform?
                </span>
              </div>
              <a
                href="#dispatch"
                onClick={() => soundFX.playClick()}
                className="px-5 py-2 rounded-full bg-[#c5a880] hover:bg-white text-black font-tech font-bold text-xs uppercase tracking-wider transition-all self-start sm:self-auto whitespace-nowrap"
              >
                Initiate Inquiry
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Architecture;
