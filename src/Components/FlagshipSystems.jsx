import React, { useState } from 'react';
import { Github, ExternalLink, Zap, Layers, ArrowUpRight } from 'lucide-react';
import { soundFX } from '../utils/soundFX';
import TiltCard from './TiltCard';

const FlagshipSystems = () => {
  const [filter, setFilter] = useState('all');

  const systems = [
    {
      id: 'ab-mobiles',
      num: '01',
      title: "AB Mobiles ERP",
      subtitle: "Multi-Module Enterprise Platform",
      badge: "Production System",
      category: "enterprise",
      metrics: "4 Verticals Consolidated • Docker MSSQL→MySQL Migration",
      dropCap: "A",
      description: "rchitected and developed an enterprise multi-module ERP platform consolidating 4 distinct business verticals (Wholesale, Retail, Service, Accessories) under centralized data management. Implemented fine-grained Role-Based Access Control (RBAC) and isolated module access controls, ensuring zero unauthorized cross-department data leakage across distributed branches. Engineered a Docker-orchestrated legacy database migration pipeline from Microsoft SQL Server to MySQL, maintaining complete relational integrity across high-volume inventory and transaction records.",
      technologies: ["Next.js", "React.js", "Node.js", "Express.js", "MySQL", "Docker", "Nginx", "Linux Contabo"],
      liveUrl: "https://github.com/Palanisamy2",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Nginx reverse proxy and PM2 cluster management on Contabo Linux infrastructure to balance concurrent employee usage across retail counters and wholesale warehouses.",
    },
    {
      id: 'comez',
      num: '02',
      title: "Comez E-Commerce",
      subtitle: "Scalable High-Throughput E-Commerce Platform",
      badge: "Live Production",
      category: "enterprise",
      metrics: "35% Faster FCP • 200+ Daily Transactions • Redis Caching",
      dropCap: "E",
      description: "ngineered an end-to-end e-commerce platform with Server-Side Rendering (SSR) via Next.js, optimizing SEO rankings and improving First Contentful Paint (FCP) by 35%. Integrated Redis in-memory caching for catalog browsing, product search, and session stores, drastically reducing repetitive read pressure on PostgreSQL and supporting 200+ daily active customer transactions. Developed secure RESTful checkout and order processing APIs with transactional consistency and idempotent payment handling.",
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
      dropCap: "E",
      description: "ngineered a venue scheduling and turf reservation system managing concurrent time-slot bookings with PostgreSQL row-level locking to eliminate double-booking race conditions. Built comprehensive event organizer management workflows, enabling tournament creators to register venues, generate fixtures, and track real-time attendee admissions. Designed secure RESTful API endpoints with JWT authentication and middleware-based role verification for venue owners and athletes.",
      technologies: ["Next.js", "React.js", "Node.js", "Express.js", "PostgreSQL", "Linux", "Nginx", "Contabo"],
      liveUrl: "https://github.com/Palanisamy2",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Maintained deployment on Linux VPS, tuning connection pooling in PostgreSQL to handle high-traffic spikes during weekend peak booking hours without server degradation.",
    },
    {
      id: 'tn-tourism',
      num: '04',
      title: "Tamil Nadu Tourism",
      subtitle: "State-Wide Dynamic Regional Exploration Engine",
      badge: "Live Web App",
      category: "fullstack",
      metrics: "Dynamic Route Mapping • Attraction Insights • Relational DB",
      dropCap: "I",
      description: "nteractive trip planner and tourism gateway featuring dynamic destination mapping, hotel recommendations, and attraction insights. Developed with custom relational database structures and responsive UI. Integrates rich regional directories, custom filters, and itinerary generators for tourists and explorers.",
      technologies: ["JavaScript", "PHP", "MySQL", "CSS3", "HTML5"],
      liveUrl: "https://palanisamy2.github.io/Trip-project/trip/index.html",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Built with structured PHP and MySQL relational queries providing instant filtering across dozens of districts and cultural landmarks.",
    },
    {
      id: 'digital-portfolio',
      num: '05',
      title: "Digital Portfolio V4 & Tools",
      subtitle: "Shopify Editions 3D Experience & Algorithmic Calculator",
      badge: "Creative Engineering",
      category: "frontend",
      metrics: "Three.js WebGL • 60fps Kinematics • Web Audio Synthesis",
      dropCap: "U",
      description: "ltra-luxury, high-performance web experience inspired by Shopify Editions Winter '26. Integrates interactive Three.js 3D geometric knot sculpture, Web Audio API synthetic micro-haptics, and custom terminal shell. Also includes the Precision Calculator utility engine built with pure logic-driven algorithmic arithmetic.",
      technologies: ["React", "Three.js", "Tailwind CSS", "GSAP", "Lenis", "Framer Motion"],
      liveUrl: "https://palanisamy2.github.io/palani-portfolio/portfolio-palanisamy/index.html",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Cinematic editorial typography pairing, liquid glass HUD navigation, and Da Vinci blueprint aesthetic.",
    },
  ];

  const filteredSystems = filter === 'all'
    ? systems
    : systems.filter(s => s.category === filter);

  return (
    <section
      id="systems"
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-white/[0.08] px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#c5a880] uppercase">
                03 // FLAGSHIP SYSTEMS & DEPLOYMENTS
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-[0.9]">
              Production <br />
              <span className="italic font-light text-[#c5a880]">Releases</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base font-tech text-gray-300 leading-relaxed mb-4">
              A curated catalog of production ERP platforms, high-throughput e-commerce engines, and booking systems architected and maintained across distributed Linux infrastructures.
            </p>
            <a
              href="https://github.com/Palanisamy2"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFX.playClick()}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#c5a880] hover:text-white transition-colors"
            >
              <span>Explore GitHub Repositories</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* CATEGORY TABS */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-12 pb-4 border-b border-white/[0.08]">
          {[
            { id: 'all', label: 'All Releases' },
            { id: 'enterprise', label: 'Enterprise Production' },
            { id: 'fullstack', label: 'Full Stack Platforms' },
            { id: 'frontend', label: 'Frontend & Tools' },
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

        {/* CARDS LIST */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredSystems.map((item, idx) => (
            <div
              key={item.id}
              className={item.category === 'enterprise' && idx === 0 ? 'lg:col-span-2' : ''}
            >
              <TiltCard className="h-full" tiltStrength={4}>
                <div className="bg-[#0e1014]/95 rounded-3xl p-8 md:p-12 h-full flex flex-col justify-between border border-white/[0.1] backdrop-blur-2xl shadow-2xl hover:border-[#c5a880]/50 transition-all duration-500 group">
                  
                  <div>
                    {/* Header Meta */}
                    <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30">
                          {item.badge}
                        </span>
                        <span className="text-xs font-mono text-gray-500">
                          RELEASE // {item.num}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.githubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundFX.playClick()}
                            className="p-2 rounded-full bg-white/[0.04] hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            title="Source Code"
                          >
                            <Github size={15} />
                          </a>
                        )}
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundFX.playClick()}
                            className="p-2 rounded-full bg-[#c5a880]/15 hover:bg-[#c5a880] text-[#c5a880] hover:text-black transition-all"
                            title="Launch System"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-2 group-hover:text-[#c5a880] transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm font-mono text-[#c5a880] mb-4">
                      {item.subtitle}
                    </p>

                    {/* Metrics Pill */}
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] mb-6 flex items-center gap-2">
                      <Zap size={14} className="text-[#c5a880] flex-shrink-0" />
                      <span className="text-xs font-mono text-gray-300 font-medium">
                        {item.metrics}
                      </span>
                    </div>

                    {/* Description with Drop Cap */}
                    <p className="text-xs md:text-sm font-tech text-gray-300 leading-relaxed mb-6">
                      <span className="float-left text-3xl md:text-4xl font-serif text-[#c5a880] leading-none pr-2 font-normal">
                        {item.dropCap}
                      </span>
                      {item.description}
                    </p>

                    {/* Architecture Highlight */}
                    <div className="p-3.5 rounded-xl bg-black/60 border-l-2 border-[#c5a880] mb-6 text-xs font-tech text-gray-400 leading-relaxed">
                      <strong className="text-[#c5a880] font-mono text-[10px] uppercase tracking-wider block mb-0.5">
                        SYSTEM ARCHITECTURE HIGHLIGHT:
                      </strong>
                      {item.highlight}
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                    {item.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-gray-400"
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
    </section>
  );
};

export default FlagshipSystems;
