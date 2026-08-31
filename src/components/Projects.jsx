import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, ExternalLink, Zap, ChevronRight, Layers, ArrowUpRight } from 'lucide-react';
import { soundFX } from '../utils/soundFX';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progressPct, setProgressPct] = useState(0);

  const projects = [
    {
      id: 'ab-mobiles',
      num: '01',
      title: "AB Mobiles ERP",
      subtitle: "Multi-Module Enterprise Platform",
      badge: "Production System",
      metrics: "4 Verticals Consolidated • Docker MSSQL→MySQL Migration",
      dropCap: "A",
      description: "rchitected and developed an enterprise multi-module ERP platform consolidating 4 distinct business verticals (Wholesale, Retail, Service, Accessories) under centralized data management. Implemented fine-grained Role-Based Access Control (RBAC) and isolated module access controls, ensuring zero unauthorized cross-department data leakage across distributed branches. Engineered a Docker-orchestrated legacy database migration pipeline from Microsoft SQL Server to MySQL, maintaining complete relational integrity across high-volume inventory and transaction records.",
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
      subtitle: "State-Wide Dynamic Exploration Engine",
      badge: "Live Web App",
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
      metrics: "Three.js WebGL • 60fps Kinematics • Web Audio Synthesis",
      dropCap: "U",
      description: "ltra-luxury, high-performance web experience inspired by Shopify Editions Winter '26. Integrates interactive Three.js 3D geometric knot sculpture, Web Audio API synthetic micro-haptics, and custom terminal shell. Also includes the Precision Calculator utility engine built with pure logic-driven algorithmic arithmetic.",
      technologies: ["React", "Three.js", "Tailwind CSS", "GSAP", "Lenis", "Framer Motion"],
      liveUrl: "https://palanisamy2.github.io/palani-portfolio/portfolio-palanisamy/index.html",
      githubUrl: "https://github.com/Palanisamy2",
      highlight: "Cinematic editorial typography pairing, liquid glass HUD navigation, and Da Vinci blueprint aesthetic.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const scrollWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: () => `+=${scrollWidth * 1.25}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            setProgressPct(Math.round(p * 100));
            const activeIdx = Math.min(
              projects.length,
              Math.floor(p * projects.length) + 1
            );
            setCurrentSlide(activeIdx);

            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${p * 100}%`;
            }
          },
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative w-full z-10 border-t border-white/[0.08]">
      
      {/* PINNED CONTAINER WRAPPER */}
      <div ref={triggerRef} className="relative w-full h-screen overflow-hidden flex flex-col justify-between pt-24 lg:pt-16 pb-8 px-6 md:px-16 xl:px-24 select-none">
        
        {/* TOP STATUS BAR & CHAPTER INDICATOR */}
        <div className="relative z-20 flex items-center justify-between text-[11px] font-mono text-gray-400 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
            <span className="text-[#c5a880] tracking-[0.25em] font-semibold uppercase">
              03 // RELEASES & PRODUCTION ARCHITECTURES
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-white font-bold">
              EDITION {currentSlide < 10 ? `0${currentSlide}` : currentSlide} / 05
            </span>
            <div className="w-28 h-1 bg-white/10 rounded-full overflow-hidden hidden sm:block">
              <div
                ref={progressBarRef}
                className="h-full bg-[#c5a880] transition-all duration-150 rounded-full"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* HORIZONTAL SLIDING TRACK */}
        <div className="relative z-10 my-auto w-full overflow-visible">
          <div
            ref={trackRef}
            className="flex gap-8 md:gap-12 items-center will-change-transform pl-2 pr-24"
          >
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="w-[88vw] sm:w-[72vw] md:w-[60vw] lg:w-[50vw] xl:w-[44vw] flex-shrink-0"
              >
                <TiltCard className="h-full" tiltStrength={4}>
                  <div className="bg-[#0e1014]/95 rounded-3xl p-8 md:p-12 h-full flex flex-col justify-between border border-white/[0.12] backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.9)] group hover:border-[#c5a880]/50 transition-all duration-500">
                    
                    <div>
                      {/* Card Header Meta */}
                      <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-white/[0.08]">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30">
                            {proj.badge}
                          </span>
                          <span className="text-xs font-mono text-gray-500">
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
                              className="p-2 rounded-full bg-white/[0.04] hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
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
                              className="p-2 rounded-full bg-[#c5a880]/15 hover:bg-[#c5a880] text-[#c5a880] hover:text-black transition-all"
                              title="Launch Application"
                            >
                              <ExternalLink size={15} />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Title & Subtitle in Classical Serif */}
                      <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-2 group-hover:text-[#c5a880] transition-colors leading-tight">
                        {proj.title}
                      </h3>
                      <p className="text-xs md:text-sm font-mono text-[#c5a880] mb-4">
                        {proj.subtitle}
                      </p>

                      {/* Metrics Pill */}
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] mb-6 flex items-center gap-2">
                        <Zap size={14} className="text-[#c5a880] flex-shrink-0" />
                        <span className="text-xs font-mono text-gray-300 font-medium">
                          {proj.metrics}
                        </span>
                      </div>

                      {/* Description with Drop Cap */}
                      <p className="text-xs md:text-sm font-tech text-gray-300 leading-relaxed mb-6">
                        <span className="float-left text-3xl md:text-4xl font-serif text-[#c5a880] leading-none pr-2 font-normal">
                          {proj.dropCap}
                        </span>
                        {proj.description}
                      </p>

                      {/* Architectural Highlight */}
                      <div className="p-3.5 rounded-xl bg-black/60 border-l-2 border-[#c5a880] mb-6 text-xs font-tech text-gray-400 leading-relaxed">
                        <strong className="text-[#c5a880] font-mono text-[10px] uppercase tracking-wider block mb-0.5">
                          SYSTEM ARCHITECTURE HIGHLIGHT:
                        </strong>
                        {proj.highlight}
                      </div>
                    </div>

                    {/* Tech Tags */}
                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                      {proj.technologies.map((tech, tIdx) => (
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

        {/* BOTTOM HINT */}
        <div className="relative z-20 flex items-center justify-between text-[11px] font-mono text-gray-400 border-t border-white/[0.08] pt-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse" />
            <span className="uppercase tracking-widest">
              PINNED SCROLL SCRUB // KEEP SCROLLING TO GLIDE THROUGH ALL 5 RELEASES
            </span>
          </div>

          <div className="flex items-center gap-1 text-[#c5a880] uppercase tracking-widest">
            <span>DRIVEN BY GSAP SCROLLTRIGGER</span>
            <ChevronRight size={13} />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
