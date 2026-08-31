import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, Database, Server, Cpu, Palette } from 'lucide-react';
import TiltCard from './TiltCard';
import { soundFX } from '../utils/soundFX';

import skillBlue from './assert/image/skill_blue.png';
import skillGreen from './assert/image/skill_green.png';
import skillRed from './assert/image/skill_red.png';
import skillYellow from './assert/image/skill_yellow.png';

const SkillsLight = () => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const arsenal = [
    {
      id: 'frontend',
      category: 'frontend',
      title: 'Frontend & SSR Architecture',
      subtitle: 'Server-Side Rendering & 60fps Micro-Animations',
      skills: ['Next.js (App Router / SSR / SSG)', 'React.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'Three.js / WebGL', 'Core Web Vitals'],
      metrics: 'Sub-second LCP • Dynamic Hydration • SEO Optimization',
      image: skillBlue,
    },
    {
      id: 'backend',
      category: 'backend',
      title: 'Backend & Distributed APIs',
      subtitle: 'Scalable Microservices & Monoliths',
      skills: ['Node.js', 'Express.js', 'RESTful API Architecture', 'JWT Authentication', 'Role-Based Access Control (RBAC)', 'Asynchronous Queues', 'PHP', 'Java'],
      metrics: 'Sub-60ms API Latency • Idempotent Payments • Rate Limiting',
      image: skillRed,
    },
    {
      id: 'databases',
      category: 'databases',
      title: 'Distributed Stores & Caching',
      subtitle: 'High-Throughput Relational & In-Memory Stores',
      skills: ['PostgreSQL (Row-Level Locking)', 'Redis (In-Memory Caching & Session Stores)', 'MySQL', 'ClickHouse (OLAP Analytical Queries)', 'Schema Normalization', 'B-tree & GIN Indexing', 'ACID Transactions'],
      metrics: 'Eliminated Race Conditions • 40% DB Read Load Reduction via Redis',
      image: skillYellow,
    },
    {
      id: 'devops',
      category: 'devops',
      title: 'Linux DevOps & Cloud Hosting',
      subtitle: 'Zero-Downtime Production Operations',
      skills: ['Linux (Ubuntu/Debian Administration)', 'Nginx (Reverse Proxy, SSL/TLS, HTTP/2)', 'Docker Containers', 'Contabo VPS Hosting', 'PM2 Cluster Mode', 'Git / GitHub CI/CD'],
      metrics: '99.9% Production SLA Uptime • Automated Health Checks',
      image: skillYellow,
    },
    {
      id: 'creative',
      category: 'creative',
      title: 'UI/UX Architecture & Creative Systems',
      subtitle: 'Ergonomic Usability & Design Tokens',
      skills: ['Figma', 'Adobe Photoshop', 'Adobe XD', 'Wireframing & Prototyping', 'Design Consultation', 'Mobile First Optimization', 'Branding & Systems'],
      metrics: '120% Client Engagement Boost • Modern Studio Aesthetics',
      image: skillGreen,
    },
  ];

  const filtered = arsenal.filter((item) => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.metrics.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-slate-200/80 px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-indigo-600 uppercase">
                06 // DISTRIBUTED TECHNICAL ARSENAL
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
              Technical Stack & <br />
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Architecture Blueprint
              </span>
            </h2>
          </div>

          {/* Search Box */}
          <div className="w-full lg:w-96">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stack e.g. Next.js, Redis, Docker..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm text-slate-800 placeholder-slate-400 outline-none shadow-xs transition-all font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400 hover:text-slate-700"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* CATEGORY TABS */}
        <div className="flex flex-wrap gap-2.5 mb-12 pb-4 border-b border-slate-200">
          {[
            { id: 'all', label: 'All Arsenal' },
            { id: 'frontend', label: 'Frontend & SSR' },
            { id: 'backend', label: 'Backend & APIs' },
            { id: 'databases', label: 'Distributed Stores' },
            { id: 'devops', label: 'DevOps & Linux' },
            { id: 'creative', label: 'Design & UI/UX' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundFX.playClick();
                setFilter(tab.id);
              }}
              className={`px-4 py-2 rounded-full text-xs font-tech font-bold uppercase tracking-wider transition-all duration-300 ${
                filter === tab.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cat, idx) => (
            <div
              key={cat.id}
              className={cat.id === 'databases' ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <TiltCard className="h-full" tiltStrength={3}>
                <div className="bg-white/95 rounded-3xl p-8 h-full flex flex-col justify-between border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-indigo-300 transition-all duration-500 group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold">
                        MODULE {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                      <div className="w-2 h-2 rounded-full bg-indigo-600" />
                    </div>

                    <h3 className="text-xl font-display font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs font-mono text-indigo-600 mb-6 font-semibold">
                      {cat.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {cat.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-sans text-slate-700 font-medium hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles size={14} className="text-indigo-600" />
                      <span className="text-xs font-sans text-slate-600 font-medium">
                        {cat.metrics}
                      </span>
                    </div>
                    {cat.image && (
                      <img
                        src={cat.image}
                        alt="tech"
                        className="w-6 h-6 object-contain opacity-40 group-hover:opacity-100 transition-opacity"
                      />
                    )}
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>

      </div>
    </motion.section>
  );
};

export default SkillsLight;
