import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp, Server, Database, ShieldCheck, ArrowUpRight } from 'lucide-react';
import TiltCard from './TiltCard';
import palanisamySuit from './assert/image/palanisamy_suit.jpg';

const ExperienceLight = () => {
  const achievements = [
    {
      title: "Pod Leadership & Sprint Planning",
      desc: "Spearheaded sprint planning, task prioritization, architectural guidelines, and peer code reviews for a multi-developer pod, boosting overall sprint completion velocity by 25%.",
      metric: "+25% Pod Velocity",
    },
    {
      title: "Linux Cloud Infrastructure & 99.9% Uptime",
      desc: "Administered Contabo Linux VPS servers hosting multi-tenant services. Configured Nginx reverse proxies with SSL termination, PM2 process clustering, rate limiting, and HTTP/2 headers, maintaining 99.9% production uptime.",
      metric: "99.9% Production SLA",
    },
    {
      title: "Redis In-Memory Caching & Query Optimization",
      desc: "Formulated Redis caching strategies for catalog browsing and session storage. Tuned PostgreSQL and MySQL indices (B-tree / GIN), reducing repetitive database calls by 40% with sub-60ms average API response latency.",
      metric: "<60ms API Latency",
    },
    {
      title: "Docker Database Migration Pipeline",
      desc: "Orchestrated containerized database migration from Microsoft SQL Server to MySQL for enterprise ERP systems, preserving complete relational integrity across massive inventory catalogs.",
      metric: "100% Relational Integrity",
    },
  ];

  const technologies = [
    "Next.js", "React.js", "Node.js", "Express.js", "PostgreSQL",
    "MySQL", "Redis", "Docker", "Linux (Contabo)", "Nginx", "PM2"
  ];

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-slate-200/80 px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-indigo-600 uppercase">
                03 // PROFESSIONAL EXPERIENCE
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
              Engineering Leadership & <br />
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Production Track Record
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base font-sans text-slate-600 leading-relaxed">
            Leading engineering pods to build, deploy, and maintain mission-critical enterprise systems with high-availability cloud infrastructure.
          </p>
        </div>

        {/* EXPERIENCE TIMELINE CARD */}
        <TiltCard tiltStrength={3}>
          <div className="bg-white/95 rounded-3xl p-8 md:p-12 border border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl group hover:shadow-2xl transition-all duration-500">
            
            {/* ROLE HEADER & EXECUTIVE SUIT SHOWCASE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-slate-100">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-mono font-semibold mb-3">
                  <Briefcase size={12} />
                  <span>CURRENT ROLE // FULL-TIME LEADERSHIP</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 leading-tight">
                  Full Stack Developer & Engineering Team Lead
                </h3>
                <span className="text-lg sm:text-xl font-sans font-bold text-indigo-600 block mt-1">
                  Nutz Technovation Private Limited
                </span>

                <div className="flex flex-wrap items-center gap-3 mt-4 text-xs font-mono text-slate-500">
                  <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Calendar size={13} className="text-indigo-600" />
                    <span className="font-semibold text-slate-700">Feb 2025 – Present</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                    <MapPin size={13} className="text-indigo-600" />
                    <span>Salem, Tamil Nadu, India</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full font-bold">
                    <span>99.9% Uptime SLA</span>
                  </div>
                </div>
              </div>

              {/* PHOTOREALISTIC SUIT & BRIEFCASE PORTRAIT */}
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="relative w-48 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border-2 border-white bg-slate-100 group">
                  <img
                    src={palanisamySuit}
                    alt="Palanisamy M in Professional Suit with Briefcase"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-mono text-center">
                    EXECUTIVE LEAD // SUIT & BRIEFCASE
                  </div>
                </div>
              </div>
            </div>

            {/* ACHIEVEMENTS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                        {item.metric}
                      </span>
                      <ShieldCheck size={16} className="text-slate-400" />
                    </div>
                    <h4 className="text-base font-display font-bold text-slate-900 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* TECH STACK CHIPS */}
            <div className="pt-6 border-t border-slate-100">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block mb-3 font-semibold">
                CORE PRODUCTION ARSENAL AT NUTZ:
              </span>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-mono text-slate-700 font-medium hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </TiltCard>

      </div>
    </motion.section>
  );
};

export default ExperienceLight;
