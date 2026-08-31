import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send, Github, Linkedin, MessageSquare, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundFX';
import TiltCard from './TiltCard';

const ContactDispatch = () => {
  const [copied, setCopied] = useState(false);
  const [selectedTier, setSelectedTier] = useState('Enterprise Build');

  const email = "palanisamy20044@gmail.com";
  const phone = "+91 6382726436";
  const location = "Salem, Tamil Nadu, India";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    soundFX.playSuccess();
    
    confetti({
      particleCount: 65,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#c5a880', '#eae7e0', '#ffffff'],
    });

    setTimeout(() => setCopied(false), 3000);
  };

  const projectTiers = [
    { id: 'Enterprise Build', label: 'Enterprise Platform', desc: 'Full-stack distributed architecture, RBAC, high-throughput database' },
    { id: 'MVP / SaaS', label: 'High-Speed MVP', desc: 'Next.js SSR web application, authentication, rapid market launch' },
    { id: 'Pod Lead / Consult', label: 'Team Lead & Pod Architecture', desc: 'Sprint planning, DevOps setup, query optimization & code audits' },
  ];

  return (
    <section
      id="dispatch"
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-white/[0.08] px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center gap-2 mb-4 px-4 py-1 rounded-full bg-white/[0.03] border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#c5a880] uppercase">
              06 // COMMUNICATIONS MATRIX
            </span>
          </div>

          <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-[0.9] mb-6">
            Direct <br />
            <span className="italic font-light text-[#c5a880]">Dispatch</span>
          </h2>

          <p className="max-w-xl text-base font-tech text-gray-300 leading-relaxed">
            Whether you need a dedicated Engineering Team Lead, an enterprise Next.js application, or distributed database tuning, let’s architect something extraordinary.
          </p>
        </div>

        {/* MAIN MATRIX */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* COLUMN 1: SCOPE SELECTOR */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <TiltCard className="h-full" tiltStrength={4}>
              <div className="bg-[#0e1014]/90 rounded-3xl p-8 md:p-12 h-full flex flex-col justify-between border border-white/[0.12] backdrop-blur-2xl shadow-2xl relative overflow-hidden">
                
                <div>
                  <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/[0.08]">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                        DIRECT DISPATCH
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-white mt-1">
                        Project Scope Estimator
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5a880]/10 border border-[#c5a880]/20 text-[#c5a880] text-[10px] font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping" />
                      <span>INTAKE OPEN</span>
                    </div>
                  </div>

                  {/* Tier Selection */}
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block">
                      Select Project Requirement:
                    </span>
                    {projectTiers.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => {
                          soundFX.playClick();
                          setSelectedTier(tier.id);
                        }}
                        className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                          selectedTier === tier.id
                            ? 'bg-[#c5a880]/10 border-[#c5a880] text-white shadow-md'
                            : 'bg-white/[0.02] border-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <div>
                          <span className="text-sm font-tech font-bold block text-white">
                            {tier.label}
                          </span>
                          <span className="text-xs font-tech text-gray-400">
                            {tier.desc}
                          </span>
                        </div>
                        <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full whitespace-nowrap self-start sm:self-auto ${
                          selectedTier === tier.id ? 'bg-[#c5a880] text-black font-bold' : 'bg-white/5 text-gray-400'
                        }`}>
                          {selectedTier === tier.id ? 'SELECTED' : 'CHOOSE'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direct Action Bar */}
                <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center gap-4">
                  <a
                    href={`mailto:${email}?subject=Project Inquiry: ${encodeURIComponent(selectedTier)} - Palanisamy Portfolio`}
                    onClick={() => soundFX.playClick()}
                    className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-[#c5a880] hover:bg-white text-black font-tech font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:scale-[1.02]"
                  >
                    <Send size={15} />
                    <span>Send Dispatch for {selectedTier}</span>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="w-full sm:w-auto px-5 py-4 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-white font-mono text-xs flex items-center justify-center gap-2 transition-colors"
                    title="Copy email"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-[#c5a880]" />
                        <span className="text-[#c5a880]">Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            </TiltCard>
          </div>

          {/* COLUMN 2: CONTACT CHANNELS */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Email Card */}
            <TiltCard tiltStrength={5}>
              <div className="bg-[#0e1014]/90 p-7 rounded-3xl border border-white/[0.08] flex items-center justify-between group shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#c5a880] group-hover:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block">
                      ELECTRONIC MAIL
                    </span>
                    <a
                      href={`mailto:${email}`}
                      className="text-base font-tech font-bold text-white group-hover:text-[#c5a880] transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-gray-500 group-hover:text-white transition-colors" />
              </div>
            </TiltCard>

            {/* Phone & WhatsApp Card */}
            <TiltCard tiltStrength={5}>
              <div className="bg-[#0e1014]/90 p-7 rounded-3xl border border-white/[0.08] flex items-center justify-between group shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#eae7e0] group-hover:scale-110 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block">
                      TELEPHONE / WHATSAPP
                    </span>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-base font-tech font-bold text-white group-hover:text-[#c5a880] transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-gray-500 group-hover:text-white transition-colors" />
              </div>
            </TiltCard>

            {/* Location Card */}
            <TiltCard tiltStrength={5}>
              <div className="bg-[#0e1014]/90 p-7 rounded-3xl border border-white/[0.08] flex items-center justify-between group shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#c5a880] group-hover:scale-110 transition-transform">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block">
                      LOCATION
                    </span>
                    <span className="text-base font-tech font-bold text-white">
                      {location}
                    </span>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#c5a880] animate-ping" />
              </div>
            </TiltCard>

            {/* Profiles Pill Box */}
            <div className="bg-[#0e1014]/90 p-6 rounded-3xl border border-white/[0.08] flex items-center justify-between shadow-xl">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                PROFILES & REPOSITORIES
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Palanisamy2"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick()}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white text-gray-400 hover:text-black flex items-center justify-center transition-all"
                  title="GitHub"
                >
                  <Github size={17} />
                </a>
                <a
                  href="https://www.linkedin.com/in/palanisamy-m-23a5a72b7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick()}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#c5a880] text-gray-400 hover:text-black flex items-center justify-center transition-all"
                  title="LinkedIn"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href={`mailto:${email}`}
                  onClick={() => soundFX.playClick()}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#eae7e0] text-gray-400 hover:text-black flex items-center justify-center transition-all"
                  title="Direct Dispatch"
                >
                  <MessageSquare size={17} />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactDispatch;
