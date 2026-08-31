import React from 'react';
import { useInView } from 'react-intersection-observer';
import { Palette, Code, Server, Database, Shield, Users, CheckCircle2 } from 'lucide-react';
import TiltCard from './TiltCard';
import { soundFX } from '../utils/soundFX';

const Services = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const services = [
    {
      icon: Palette,
      title: "Product Design & UI/UX Systems",
      description: "Crafting modern, intuitive, and visually compelling design architectures in Figma and Adobe Suite. Focused on user ergonomics, responsive design, and design token consistency.",
      deliverables: ["High-fidelity Figma prototypes", "Design system tokens & components", "User journey & usability research"],
    },
    {
      icon: Code,
      title: "Next.js & Frontend Engineering",
      description: "Developing blazing-fast web applications with Next.js (App Router / SSR) and React. Engineered for sub-second Largest Contentful Paint (LCP) and 60fps micro-animations.",
      deliverables: ["Server-Side Rendered (SSR) apps", "Tailwind CSS & WebGL 3D visuals", "Core Web Vitals 95+ audits"],
    },
    {
      icon: Server,
      title: "High-Throughput Backend & APIs",
      description: "Architecting modular monolithic and microservices backend systems with Node.js and Express. Implemented JWT authentication, role-based access control (RBAC), and asynchronous processing.",
      deliverables: ["RESTful API architecture", "Fine-grained RBAC authorization", "Idempotent transactional workflows"],
    },
    {
      icon: Database,
      title: "Distributed Database & Cache Tuning",
      description: "Designing normalized database schemas and tuning queries across PostgreSQL, MySQL, ClickHouse, and Redis. Preventing race conditions via row-level locks and slashing read load by 40%.",
      deliverables: ["PostgreSQL row-level locking", "Redis in-memory caching strategies", "GIN & B-tree index optimization (<60ms)"],
    },
    {
      icon: Shield,
      title: "Linux DevOps & Cloud Hosting",
      description: "Deploying and managing multi-tenant production services on Contabo Linux VPS. Configuring Nginx reverse proxies with SSL termination, PM2 process clustering, and automated health checks.",
      deliverables: ["Contabo Ubuntu/Debian server setups", "Nginx load balancing, rate limiting & Gzip", "99.9% uptime SLA monitoring"],
    },
    {
      icon: Users,
      title: "Pod Leadership & Technical Delivery",
      description: "Spearheading sprint planning, task prioritization, architectural guidelines, and PR code reviews. Demonstrated track record improving engineering pod delivery velocity by 25%.",
      deliverables: ["Agile sprint facilitation & roadmapping", "Automated error handling & type safety", "Incident post-mortems & root cause analysis"],
    },
  ];

  return (
    <section
      id="services"
      ref={ref}
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-white/[0.08] px-6 md:px-16 xl:px-24"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#c5a880] uppercase">
                05 // CAPABILITIES & OFFERINGS
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-[0.9]">
              Tailored <br />
              <span className="italic font-light text-[#c5a880]">Solutions</span>
            </h2>
          </div>

          <p className="max-w-md text-base font-tech text-gray-300 leading-relaxed">
            <span className="float-left text-5xl font-serif text-[#c5a880] leading-none pr-3 font-normal">
              F
            </span>
            rom zero-to-one product design prototypes to enterprise distributed platforms with 99.9% uptime SLAs, I deliver end-to-end engineering excellence for startups and scale-ups.
          </p>
        </div>

        {/* 6-CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <TiltCard key={idx} tiltStrength={5}>
              <div className="bg-[#0e1014]/90 rounded-3xl p-8 md:p-10 h-full flex flex-col justify-between border border-white/[0.08] hover:border-[#c5a880]/40 transition-all duration-500 shadow-xl group">
                
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#c5a880] mb-8 group-hover:scale-110 group-hover:bg-[#c5a880]/15 transition-all duration-300">
                    <svc.icon size={22} strokeWidth={1.5} />
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-white mb-3 group-hover:text-[#c5a880] transition-colors">
                    {svc.title}
                  </h3>

                  <p className="text-xs md:text-sm font-tech text-gray-400 leading-relaxed mb-6">
                    {svc.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="pt-6 border-t border-white/5 space-y-2.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-2">
                    CORE DELIVERABLES:
                  </span>
                  {svc.deliverables.map((del, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs font-tech text-gray-300">
                      <CheckCircle2 size={13} className="text-[#c5a880] mt-0.5 flex-shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>

              </div>
            </TiltCard>
          ))}
        </div>

        {/* BOTTOM ACTION BANNER */}
        <div className="mt-16 bg-[#0e1014]/90 p-8 rounded-3xl border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-2xl">
          <div>
            <h4 className="text-2xl font-serif font-bold text-white mb-1">
              Have an enterprise architecture challenge or pod requirement?
            </h4>
            <p className="text-xs font-tech text-gray-400">
              Direct consultation for full-stack builds, Next.js architecture, and database query tuning.
            </p>
          </div>

          <a
            href="#contact"
            onClick={() => soundFX.playClick()}
            className="px-6 py-3 bg-[#c5a880] hover:bg-white text-black font-tech font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-md whitespace-nowrap"
          >
            Start Project Discussion
          </a>
        </div>

      </div>
    </section>
  );
};

export default Services;
