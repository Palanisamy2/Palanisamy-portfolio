import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Zap, Layers, ArrowUpRight } from 'lucide-react';
import { soundFX } from '../utils/soundFX';
import TiltCard from './TiltCard';
import palanisamyLaptop from './assert/image/palanisamy_laptop.jpg';

const ProjectsLight = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'ab-mobiles',
      num: '01',
      title: "AB Mobiles ERP",
      subtitle: "Multi-Module Enterprise Resource Planning Platform",
      badge: "Production System",
      category: "enterprise",
      metrics: "4 Verticals Consolidated • Docker MSSQL→MySQL Migration",
      description: "Architected and developed an enterprise multi-module ERP platform consolidating 4 distinct business verticals (Wholesale, Retail, Service, Accessories) under centralized data management. Implemented fine-grained Role-Based Access Control (RBAC) and isolated module access controls, ensuring zero unauthorized cross-department data leakage across distributed branches. Engineered a Docker-orchestrated legacy database migration pipeline from Microsoft SQL Server to MySQL, maintaining complete relational integrity across high-volume inventory and transaction records.",
      technologies: ["Next.js", "React.js", "Node.js", "Express.js", "MySQL", "Docker", "Nginx", "Linux Contabo"],
      liveUrl: "https://github.com/Palanisamy2",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Nginx reverse proxy and PM2 cluster management on Contabo Linux infrastructure balancing concurrent employee usage across retail counters and wholesale warehouses.",
    },
    {
      id: 'comez',
      num: '02',
      title: "Comez E-Commerce",
      subtitle: "Scalable High-Throughput E-Commerce Platform",
      badge: "Live Production",
      category: "enterprise",
      metrics: "35% Faster FCP • 200+ Daily Transactions • Redis Caching",
      description: "Engineered an end-to-end e-commerce platform with Server-Side Rendering (SSR) via Next.js, optimizing SEO rankings and improving First Contentful Paint (FCP) by 35%. Integrated Redis in-memory caching for catalog browsing, product search, and session stores, drastically reducing repetitive read pressure on PostgreSQL and supporting 200+ daily active customer transactions. Developed secure RESTful checkout and order processing APIs with transactional consistency and idempotent payment handling.",
      technologies: ["Next.js", "React.js", "Node.js", "Express.js", "PostgreSQL", "Redis", "Linux", "Nginx"],
      liveUrl: "https://github.com/Palanisamy2",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Configured production Nginx reverse proxy on Contabo Linux servers, incorporating rate limiting, Gzip compression, and HTTP/2 headers to enhance page speed and security.",
    },
    {
      id: 'sportswander',
      num: '03',
      title: "SportsWander",
      subtitle: "Turf Venue & Sports Event Booking Platform",
      badge: "Live Production",
      category: "enterprise",
      metrics: "Row-Level Locking • Zero Race Conditions • JWT Role Verification",
      description: "Engineered a venue scheduling and turf reservation system managing concurrent time-slot bookings with PostgreSQL row-level locking to eliminate double-booking race conditions. Built comprehensive event organizer management workflows, enabling tournament creators to register venues, generate fixtures, and track real-time attendee admissions. Designed secure RESTful API endpoints with JWT authentication and middleware-based role verification for venue owners and athletes.",
      technologies: ["Next.js", "React.js", "Node.js", "Express.js", "PostgreSQL", "Linux", "Nginx", "Contabo"],
      liveUrl: "https://github.com/Palanisamy2",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Maintained deployment on Linux VPS, tuning connection pooling in PostgreSQL to handle high-traffic spikes during weekend peak booking hours without server degradation.",
    },
    {
      id: 'tn-tourism',
      num: '04',
      title: "Tamil Nadu Tourism",
      subtitle: "State-Wide Dynamic Exploration Engine",
      badge: "Live Web App",
      category: "fullstack",
      metrics: "Dynamic Route Mapping • Attraction Insights • Relational DB",
      description: "Interactive trip planner and tourism gateway featuring dynamic destination mapping, hotel recommendations, and attraction insights. Developed with custom relational database structures and responsive UI. Integrates rich regional directories, custom filters, and itinerary generators for tourists and explorers.",
      technologies: ["JavaScript", "PHP", "MySQL", "CSS3", "HTML5"],
      liveUrl: "https://palanisamy2.github.io/Trip-project/trip/index.html",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Built with structured PHP and MySQL relational queries providing instant filtering across dozens of districts and cultural landmarks.",
    },
    {
      id: 'digital-portfolio',
      num: '05',
      title: "Digital Portfolio V4 & Tools",
      subtitle: "Interactive 3D Experience & Algorithmic Calculator",
      badge: "Creative Engineering",
      category: "frontend",
      metrics: "Three.js WebGL • 60fps Micro-Kinematics • Synthetic Audio",
      description: "Ultra-modern, high-performance web experience featuring an interactive Three.js 3D Cyber-Bot, Web Audio API synthetic micro-haptics, and custom terminal shell. Also includes the Precision Calculator utility engine built with pure logic-driven algorithmic arithmetic.",
      technologies: ["React", "Three.js", "Tailwind CSS", "GSAP", "Lenis", "Framer Motion"],
      liveUrl: "https://palanisamy2.github.io/palani-portfolio/portfolio-palanisamy/index.html",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Multi-state 3D WebGL character kinematics, fluid cursor tracking, and modular clean component architecture.",
    },
  ];

  const filtered = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <motion.section
      id="projects"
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
                04 // FLAGSHIP SYSTEMS & PROJECTS
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
              Featured Software & <br />
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Production Releases
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base font-sans text-slate-600 leading-relaxed mb-3">
              A showcase of scalable enterprise ERP systems, Next.js e-commerce engines, and booking platforms deployed on Linux cloud servers.
            </p>
            <a
              href="https://github.com/Palanisamy2"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFX.playClick()}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <span>View GitHub Repositories</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* CATEGORY TABS */}
        <div className="flex flex-wrap gap-2.5 mb-12 pb-4 border-b border-slate-200">
          {[
            { id: 'all', label: 'All Releases' },
            { id: 'enterprise', label: 'Enterprise Production' },
            { id: 'fullstack', label: 'Full Stack Web Apps' },
            { id: 'frontend', label: 'Frontend & 3D Tools' },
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

        {/* ACTIVE WORKSPACE SPOTLIGHT (HUMAN TYPING ON LAPTOP) */}
        <div className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-md border-2 border-white flex-shrink-0 bg-slate-100">
              <img
                src={palanisamyLaptop}
                alt="Palanisamy typing code on laptop"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-mono font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>ACTIVE WORKSPACE // NEXT.JS & POSTGRESQL</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">
                Architecting & Typing Production Code Daily
              </h3>
              <p className="text-xs sm:text-sm font-sans text-slate-600 max-w-xl mt-1">
                Every platform below was personally designed, coded, and deployed — managing complex SQL migrations, in-memory Redis caches, and responsive user interfaces.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
              <span className="text-lg font-display font-bold text-slate-900 block">200+</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase">Commits / Mo</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
              <span className="text-lg font-display font-bold text-indigo-600 block">&lt;60ms</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase">Query Speed</span>
            </div>
          </div>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtered.map((proj, idx) => (
            <div
              key={proj.id}
              className={proj.category === 'enterprise' && idx === 0 ? 'lg:col-span-2' : ''}
            >
              <TiltCard className="h-full" tiltStrength={3}>
                <div className="bg-white/95 rounded-3xl p-8 md:p-10 h-full flex flex-col justify-between border border-slate-200 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-2xl hover:border-indigo-300 transition-all duration-500 group">
                  
                  <div>
                    {/* Top Meta */}
                    <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-100">
                          {proj.badge}
                        </span>
                        <span className="text-xs font-mono text-slate-500 font-medium">
                          RELEASE // {proj.num}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundFX.playClick()}
                            className="p-2 rounded-full bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 transition-colors"
                            title="Source Code"
                          >
                            <Github size={15} />
                          </a>
                        )}
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundFX.playClick()}
                            className="p-2 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white transition-all"
                            title="Launch Live Application"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-sans text-indigo-600 font-semibold mb-4">
                      {proj.subtitle}
                    </p>

                    {/* Metrics Banner */}
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 mb-5 flex items-center gap-2">
                      <Zap size={14} className="text-amber-500 flex-shrink-0" />
                      <span className="text-xs font-mono text-slate-700 font-semibold">
                        {proj.metrics}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed mb-5">
                      {proj.description}
                    </p>

                    {/* Highlight Box */}
                    <div className="p-3.5 rounded-xl bg-indigo-50/70 border-l-4 border-indigo-600 mb-6 text-xs font-sans text-slate-700 leading-relaxed">
                      <strong className="text-indigo-900 font-mono text-[10px] uppercase tracking-wider block mb-0.5 font-bold">
                        SYSTEM ARCHITECTURE HIGHLIGHT:
                      </strong>
                      {proj.highlight}
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-[10px] font-mono text-slate-600 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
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

export default ProjectsLight;
