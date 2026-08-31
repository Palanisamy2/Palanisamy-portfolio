import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Maximize2, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/soundFX';

const DeveloperConsole = () => {
  const [input, setInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: "PALANISAMY ARCHITECTURAL SHELL // VERSION 4.2.0 [WINTER '26 REN-AI-SSANCE]\nType 'help' to inspect available commands or 'hire' to initiate pod collaboration.",
    },
  ]);

  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    soundFX.playKeypress();

    let response = '';
    switch (cleanCmd) {
      case 'help':
        response = `AVAILABLE COMMANDS:
  • about       - Overview & Engineering Philosophy
  • experience  - Team Lead & Production Systems Track Record
  • skills      - Core Technical Arsenal & Distributed Stack
  • projects    - Flagship Enterprise Architecture Case Studies
  • contact     - Direct Communications Matrix (Email, Phone, Profiles)
  • hire        - Request Enterprise Pod Leadership / Full Stack Build
  • clear       - Clear terminal buffer`;
        break;

      case 'about':
        response = `PALANISAMY M // FULL STACK LEAD & ARCHITECT
Based in Salem, Tamil Nadu, India.
Passionate about architecting resilient, sub-50ms distributed web systems, modular monoliths, and Next.js applications. Currently leading full-stack engineering pods at Nutz Technovation Private Limited.`;
        break;

      case 'experience':
        response = `ROLE: Full Stack Developer & Engineering Team Lead
COMPANY: Nutz Technovation Private Limited (Feb 2025 – Present)
METRICS & ACHIEVEMENTS:
  ✓ Pod Leadership: Spearheaded sprint planning, PR reviews, and architectural patterns (+25% deployment velocity).
  ✓ Cloud Infrastructure: Managed multi-tenant Linux Contabo VPS via Nginx reverse proxies & PM2 clusters (99.9% uptime).
  ✓ Query Acceleration: Engineered Redis caching & B-tree/GIN database indices (sub-60ms API response latency, -40% DB load).`;
        break;

      case 'skills':
        response = `TECHNICAL ARSENAL:
  [Frontend]   Next.js (App Router / SSR / SSG), React.js, JavaScript ES6+, TypeScript, Tailwind CSS, Three.js
  [Backend]    Node.js, Express.js, RESTful APIs, JWT, Role-Based Access Control (RBAC), Microservices
  [Databases]  PostgreSQL (Row-Level Locking), MySQL, ClickHouse OLAP, Redis Caching
  [DevOps]     Linux (Ubuntu/Debian Administration), Nginx (SSL, Rate Limiting, HTTP/2), Docker, Contabo VPS, PM2`;
        break;

      case 'projects':
        response = `FEATURED ENTERPRISE CASE STUDIES:
  1. AB Mobiles ERP [Production System]
     Consolidating 4 business verticals (Wholesale, Retail, Service, Accessories) with Docker-orchestrated MSSQL->MySQL migration.
  2. Comez [Live Production E-Commerce]
     Next.js SSR, Redis in-memory cache (+35% FCP boost), transactional idempotent checkout APIs.
  3. SportsWander [Live Turf & Event Reservation]
     PostgreSQL row-level locking race condition prevention & high-traffic connection pooling.`;
        break;

      case 'contact':
        response = `DIRECT CHANNELS:
  • Email:    palanisamy20044@gmail.com
  • Phone:    +91 6382726436
  • LinkedIn: https://linkedin.com/in/palanisamy-m
  • GitHub:   https://github.com/Palanisamy2`;
        break;

      case 'hire':
        response = `READY TO ELEVATE YOUR ARCHITECTURE:
Palanisamy is currently available for Full Stack Lead, Pod Architecture, and Enterprise Consulting.
Direct dispatch: palanisamy20044@gmail.com | WhatsApp: +91 6382726436`;
        soundFX.playSuccess();
        break;

      case 'clear':
        setHistory([]);
        return;

      default:
        response = cleanCmd === '' ? '' : `Command not recognized: '${cleanCmd}'. Type 'help' for options.`;
    }

    setHistory((prev) => [
      ...prev,
      { type: 'user', text: `$ ${cmd}` },
      ...(response ? [{ type: 'response', text: response }] : []),
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput('');
  };

  const runPreset = (cmd) => {
    soundFX.playClick();
    handleCommand(cmd);
  };

  return (
    <section
      id="console"
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-white/[0.08] px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse" />
            <span className="text-xs font-mono text-[#c5a880] uppercase tracking-[0.25em]">
              05 // ARCHITECTURAL CLI SHELL
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold text-white uppercase">
            Developer Console
          </h2>
          <p className="text-xs md:text-sm font-tech text-gray-400 mt-2 max-w-lg mx-auto">
            Direct interface to query Palanisamy's systems track record, engineering architecture, and tech stack.
          </p>
        </div>

        {/* TERMINAL BOX */}
        <div className="rounded-3xl overflow-hidden border border-white/[0.12] bg-[#0e1014]/95 backdrop-blur-2xl shadow-2xl">
          {/* Titlebar */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#13161c] border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#c5a880]" />
              <div className="ml-3 flex items-center gap-2 text-xs font-mono text-gray-400">
                <Terminal size={14} className="text-[#c5a880]" />
                <span>palanisamy@enterprise-core: ~ (zsh)</span>
              </div>
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded text-gray-400 hover:text-white transition-colors"
              title={isExpanded ? "Collapse" : "Expand"}
            >
              {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            </button>
          </div>

          {/* Quick Command Pills */}
          <div className="flex flex-wrap gap-2 px-5 py-2.5 bg-black/40 border-b border-white/[0.06] text-xs font-mono text-gray-400">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 py-1 flex items-center gap-1">
              <Sparkles size={11} className="text-[#c5a880]" /> Triggers:
            </span>
            {['help', 'experience', 'projects', 'skills', 'hire', 'clear'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => runPreset(cmd)}
                className="px-2.5 py-0.5 rounded-full bg-white/[0.03] hover:bg-[#c5a880]/15 hover:text-[#c5a880] hover:border-[#c5a880]/40 border border-white/10 transition-all text-[11px]"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Output Screen */}
          <div
            className={`p-6 font-mono text-sm overflow-y-auto space-y-3 transition-all duration-300 ${
              isExpanded ? 'h-[460px]' : 'h-[260px]'
            }`}
          >
            {history.map((item, i) => (
              <div
                key={i}
                className={`leading-relaxed whitespace-pre-wrap ${
                  item.type === 'system'
                    ? 'text-[#c5a880] text-xs font-semibold'
                    : item.type === 'user'
                    ? 'text-white font-bold'
                    : 'text-gray-300 text-xs md:text-sm pl-3 border-l-2 border-[#c5a880]/30'
                }`}
              >
                {item.text}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Input Line */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center px-5 py-3.5 bg-[#13161c] border-t border-white/[0.08]"
          >
            <span className="text-[#c5a880] font-mono mr-2.5 text-sm font-bold">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type 'help' or any command..."
              className="flex-1 bg-transparent font-mono text-sm text-white placeholder-gray-600 outline-none border-none"
              autoComplete="off"
              spellCheck="false"
            />
            <button
              type="submit"
              className="text-gray-400 hover:text-[#c5a880] transition-colors p-1"
              title="Execute"
            >
              <CornerDownLeft size={15} />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default DeveloperConsole;
