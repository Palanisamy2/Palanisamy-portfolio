import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Zap, ArrowUpRight, Server, Database, Layers } from 'lucide-react';
import palanisamyImg from './assert/image/palanisamy_hero.jpg';

const AboutLight = () => {
  const [cardPlaced, setCardPlaced] = useState(false);

  return (
    <section
      id="about"
      className="relative min-h-[90vh] py-28 md:py-36 flex items-center justify-center overflow-hidden z-10 px-6 md:px-16 xl:px-24 select-none bg-white"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* GRID: FLIPPING CARD ON LEFT/CENTER, SIMPLE CONTENT ON RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* 1. THE 3D FLIPPING CARD (FLIPS AS IT PLACES INTO ABOUT PAGE) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, rotateY: 180, scale: 0.85, y: -60 }}
              whileInView={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{
                duration: 1.1,
                ease: [0.16, 1, 0.3, 1], // Smooth Apple-style cubic bezier
              }}
              onAnimationComplete={() => setCardPlaced(true)}
              className="relative w-64 sm:w-72 md:w-80 aspect-[3/4] rounded-[36px] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.16)] border-4 border-white bg-slate-200 cursor-pointer group"
              style={{ transformStyle: 'preserve-3d', perspective: 1200 }}
            >
              {/* Photo Front */}
              <img
                src={palanisamyImg}
                alt="Palanisamy M"
                className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-500"
              />

              {/* Atmospheric Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />

              {/* Status Badge */}
              <div className="absolute bottom-4 inset-x-4 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-md text-left flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-indigo-600 font-bold block mb-0.5">
                    ARCHITECT PROFILE
                  </span>
                  <h3 className="font-display font-bold text-sm text-slate-900">
                    Palanisamy M
                  </h3>
                  <p className="text-[11px] font-sans text-slate-500">
                    Salem, Tamil Nadu, India
                  </p>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
            </motion.div>
          </div>

          {/* 2. SIMPLE, MINIMAL CONTENT (ONLY REVEALS AFTER CARD HAS FLIPPED & PLACED!) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <AnimatePresence>
              {cardPlaced && (
                <motion.div
                  initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {/* Category Pill */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-semibold self-start">
                    <span className="w-2 h-2 rounded-full bg-indigo-600" />
                    <span>02 // ABOUT & CORE FOCUS</span>
                  </div>

                  {/* Clean Simple Title */}
                  <div>
                    <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                      Architecting Systems with <br />
                      <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                        Speed, Scale & Precision.
                      </span>
                    </h2>
                    <p className="mt-3 text-base font-sans text-indigo-600 font-semibold">
                      Engineering Team Lead @ Nutz Technovation Private Limited
                    </p>
                  </div>

                  {/* 3 Simple Core Pillars (Clean & Minimalist, No Clutter!) */}
                  <div className="space-y-3 pt-2">
                    
                    {/* Pillar 1 */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-200 hover:shadow-xs transition-all duration-300 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0 mt-0.5">
                        <Layers size={20} />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-900">
                          Enterprise Full-Stack Architecture
                        </h4>
                        <p className="text-xs font-sans text-slate-500 mt-0.5 leading-relaxed">
                          Building modular ERP platforms and high-speed SSR web apps with Next.js, Node.js, and fine-grained RBAC controls.
                        </p>
                      </div>
                    </div>

                    {/* Pillar 2 */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-200 hover:shadow-xs transition-all duration-300 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0 mt-0.5">
                        <Server size={20} />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-900">
                          Linux DevOps & 99.9% Production SLA
                        </h4>
                        <p className="text-xs font-sans text-slate-500 mt-0.5 leading-relaxed">
                          Configuring production Contabo Linux VPS with Nginx reverse proxies, SSL termination, and PM2 zero-downtime clustering.
                        </p>
                      </div>
                    </div>

                    {/* Pillar 3 */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-200 hover:shadow-xs transition-all duration-300 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                        <Database size={20} />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-900">
                          High-Throughput Caching & Database Optimization
                        </h4>
                        <p className="text-xs font-sans text-slate-500 mt-0.5 leading-relaxed">
                          Optimizing PostgreSQL row-level locks and Redis in-memory caches, slashing repetitive read pressure with sub-60ms API speeds.
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Bottom Quick Metric Pills */}
                  <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                      +25% Pod Velocity
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                      99.9% Uptime SLA
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                      200+ Daily Transactions
                    </span>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutLight;
