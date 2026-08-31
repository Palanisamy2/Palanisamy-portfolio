import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Search, Sparkles, Database, Server, Cpu, Palette } from 'lucide-react';
import TiltCard from './TiltCard';
import { soundFX } from '../utils/soundFX';

import skillBlue from './assert/image/skill_blue.png';
import skillGreen from './assert/image/skill_green.png';
import skillRed from './assert/image/skill_red.png';
import skillYellow from './assert/image/skill_yellow.png';

const Skills = () => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const skillCategories = [
    {
      id: 'frontend',
      category: 'frontend',
      title: 'Frontend Architecture',
      subtitle: 'Server-Side Rendering & Reactive WebGL',
      skills: ['Next.js (App Router / SSR / SSG)', 'React.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'Three.js / WebGL', 'Core Web Vitals'],
      highlight: 'Server-Side Rendering, 60fps Micro-Animations, Sub-Second LCP',
      image: skillBlue,
      accent: '#c5a880',
    },
    {
      id: 'backend',
      category: 'backend',
      title: 'Backend & APIs',
      subtitle: 'Scalable Microservices & Monoliths',
      skills: ['Node.js', 'Express.js', 'RESTful API Architecture', 'JWT Authentication', 'Role-Based Access Control (RBAC)', 'Asynchronous Queues', 'PHP', 'Java'],
      highlight: 'Idempotent Payment Pipelines, Rate Limiting, Sub-60ms Responses',
      image: skillRed,
      accent: '#d4af37',
    },
    {
      id: 'databases',
      category: 'databases',
      title: 'Distributed Stores & Caching',
      subtitle: 'High-Throughput Relational & In-Memory Stores',
      skills: ['PostgreSQL (Row-Level Locking)', 'Redis (In-Memory Caching & Session Stores)', 'MySQL', 'ClickHouse (OLAP Analytical Queries)', 'Schema Normalization', 'B-tree & GIN Indexing', 'ACID Transactions'],
      highlight: 'Eliminated Race Conditions, 40% DB Read Load Reduction via Redis',
      image: skillYellow,
      accent: '#eae7e0',
    },
    {
      id: 'devops',
      category: 'devops',
      title: 'Linux DevOps & Infrastructure',
      subtitle: 'Zero-Downtime Production Operations',
      skills: ['Linux (Ubuntu/Debian Administration)', 'Nginx (Reverse Proxy, SSL/TLS, HTTP/2)', 'Docker Containers', 'Contabo VPS Hosting', 'PM2 Cluster Mode', 'Git / GitHub CI/CD'],
      highlight: '99.9% Production SLA Uptime, Automated Health Checks',
      image: skillYellow,
      accent: '#c5a880',
    },
    {
      id: 'creative',
      category: 'creative',
      title: 'UI/UX Architecture & Creative Systems',
      subtitle: 'Intuitive Ergonomics & Design Tokens',
      skills: ['Figma', 'Adobe Photoshop', 'Adobe XD', 'Wireframing & Prototyping', 'Design Consultation', 'Mobile First Optimization', 'Branding & Systems'],
      highlight: '120% Client Engagement Boost, Haute Couture & Apple Aesthetics',
      image: skillGreen,
      accent: '#997950',
    },
  ];

  const filteredCategories = skillCategories.filter((cat) => {
    const matchesFilter = filter === 'all' || cat.category === filter;
    const matchesSearch =
      searchQuery === '' ||
      cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      cat.highlight.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-white/[0.08] px-6 md:px-16 xl:px-24"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#c5a880] uppercase">
                04 // DISTRIBUTED ARSENAL
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-[0.9]">
              Technical <br />
              <span className="italic font-light text-[#c5a880]">Blueprint</span>
            </h2>
          </div>

          {/* Interactive Search Bar */}
          <div className="w-full lg:w-96">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stack e.g. Docker, Redis, Next.js..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/[0.02] border border-white/10 focus:border-[#c5a880] text-sm text-white placeholder-gray-500 outline-none backdrop-blur-md transition-all font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-12 pb-4 border-b border-white/[0.08]">
          {[
            { id: 'all', label: 'All Stack' },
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
                  ? 'bg-[#c5a880] text-black shadow-md'
                  : 'bg-white/[0.02] text-gray-400 hover:text-white hover:bg-white/[0.06] border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* BENTO GRID OF SKILLS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={cat.id === 'databases' ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <TiltCard className="h-full" tiltStrength={6}>
                  <div className="bg-[#0e1014]/90 rounded-3xl p-8 h-full flex flex-col justify-between border border-white/[0.08] hover:border-[#c5a880]/40 transition-all duration-500 shadow-xl relative overflow-hidden group">
                    
                    <div>
                      {/* Top Header */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                          MODULE {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        <div
                          className="w-2 h-2 rounded-full shadow-sm bg-[#c5a880]"
                        />
                      </div>

                      <h3 className="text-2xl font-serif font-bold text-white mb-1 group-hover:text-[#c5a880] transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs font-mono text-[#c5a880] mb-6">
                        {cat.subtitle}
                      </p>

                      {/* Skill Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {cat.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs font-tech text-gray-300 hover:text-white hover:border-[#c5a880]/30 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Highlight */}
                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles size={13} className="text-[#c5a880]" />
                        <span className="text-xs font-tech font-medium text-gray-300">
                          {cat.highlight}
                        </span>
                      </div>
                      {cat.image && (
                        <img
                          src={cat.image}
                          alt="tech-icon"
                          className="w-7 h-7 object-contain opacity-35 group-hover:opacity-100 transition-opacity"
                        />
                      )}
                    </div>

                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Skills;
