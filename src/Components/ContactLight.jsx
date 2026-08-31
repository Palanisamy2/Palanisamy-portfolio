import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, Github, Linkedin, MessageSquare, ArrowUpRight, Radio } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundFX';
import TiltCard from './TiltCard';
import palanisamyContact from './assert/image/palanisamy_contact.jpg';

const ContactLight = () => {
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
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#4f46e5', '#0284c7', '#10b981', '#f59e0b'],
    });

    setTimeout(() => setCopied(false), 3000);
  };

  const projectTiers = [
    { id: 'Enterprise Build', label: 'Enterprise Platform', desc: 'Full-stack distributed architecture, RBAC, high-throughput database' },
    { id: 'MVP / SaaS', label: 'High-Speed MVP', desc: 'Next.js SSR web application, authentication, rapid market launch' },
    { id: 'Pod Lead / Consult', label: 'Team Lead & Pod Architecture', desc: 'Sprint planning, DevOps setup, query optimization & code audits' },
  ];

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-slate-200/80 px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/70 text-indigo-700 font-mono text-xs font-semibold shadow-xs">
            <Radio size={14} className="animate-pulse text-indigo-600" />
            <span>07 // DIRECT DISPATCH & INQUIRY MATRIX</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
            Let’s Build Something <br />
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Extraordinary Together
            </span>
          </h2>

          <p className="max-w-xl text-base font-sans text-slate-600 leading-relaxed">
            Whether you need a dedicated Engineering Team Lead, an enterprise Next.js application, or distributed database tuning, I'm ready to collaborate.
          </p>
        </div>

        {/* MAIN MATRIX */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* COLUMN 1: SCOPE SELECTOR */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <TiltCard className="h-full" tiltStrength={3}>
              <div className="bg-white/95 rounded-3xl p-8 md:p-12 h-full flex flex-col justify-between border border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl relative overflow-hidden">
                
                <div>
                  <div className="flex items-center justify-between pb-6 mb-8 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
                        DIRECT DISPATCH
                      </span>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                        Project Scope Estimator
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span>INTAKE OPEN</span>
                    </div>
                  </div>

                  {/* Tier Buttons */}
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block font-semibold">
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
                            ? 'bg-indigo-50/70 border-indigo-500 text-slate-900 shadow-sm'
                            : 'bg-slate-50/60 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div>
                          <span className="text-sm font-display font-bold block text-slate-900">
                            {tier.label}
                          </span>
                          <span className="text-xs font-sans text-slate-500">
                            {tier.desc}
                          </span>
                        </div>
                        <span className={`text-[10px] font-mono px-3 py-1 rounded-full whitespace-nowrap self-start sm:self-auto ${
                          selectedTier === tier.id
                            ? 'bg-indigo-600 text-white font-bold'
                            : 'bg-slate-200/80 text-slate-600'
                        }`}>
                          {selectedTier === tier.id ? 'SELECTED' : 'CHOOSE'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-4">
                  <a
                    href={`mailto:${email}?subject=Project Inquiry: ${encodeURIComponent(selectedTier)} - Palanisamy Portfolio`}
                    onClick={() => soundFX.playClick()}
                    className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-tech font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-300 shadow-md shadow-indigo-200 hover:scale-[1.02]"
                  >
                    <Send size={15} />
                    <span>Send Dispatch for {selectedTier}</span>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="w-full sm:w-auto px-6 py-4 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-mono text-xs flex items-center justify-center gap-2 transition-colors"
                    title="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-emerald-600" />
                        <span className="text-emerald-700 font-bold">Email Copied!</span>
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

          {/* COLUMN 2: VERIFIED CHANNELS */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Photorealistic Smartphone Contact Card */}
            <div className="bg-white/95 p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shadow-md border-2 border-white flex-shrink-0 bg-slate-100">
                <img
                  src={palanisamyContact}
                  alt="Palanisamy holding smartphone ready to connect"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 font-bold block mb-1">
                  DIRECT LINE // INSTANT RESPONSE
                </span>
                <h4 className="text-base font-display font-bold text-slate-900 leading-snug">
                  Always Available for Technical Discussions
                </h4>
                <p className="text-xs font-sans text-slate-500 mt-1">
                  Salem, TN • Responds within 1 hour for urgent architectural queries.
                </p>
              </div>
            </div>

            {/* Email Card */}
            <TiltCard tiltStrength={3}>
              <div className="bg-white/95 p-7 rounded-3xl border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                      ELECTRONIC MAIL
                    </span>
                    <a
                      href={`mailto:${email}`}
                      className="text-base font-sans font-bold text-slate-900 group-hover:text-indigo-600 transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
              </div>
            </TiltCard>

            {/* Phone & WhatsApp */}
            <TiltCard tiltStrength={3}>
              <div className="bg-white/95 p-7 rounded-3xl border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                      TELEPHONE / WHATSAPP
                    </span>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-base font-sans font-bold text-slate-900 group-hover:text-emerald-600 transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
              </div>
            </TiltCard>

            {/* Location Card */}
            <TiltCard tiltStrength={3}>
              <div className="bg-white/95 p-7 rounded-3xl border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                      CURRENT LOCATION
                    </span>
                    <span className="text-base font-sans font-bold text-slate-900">
                      {location}
                    </span>
                  </div>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
            </TiltCard>

            {/* Social Links */}
            <div className="bg-white/95 p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
              <span className="text-xs font-mono text-slate-600 font-semibold uppercase tracking-wider">
                GITHUB & LINKEDIN:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Palanisamy2"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick()}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-600 hover:text-white flex items-center justify-center transition-all shadow-xs"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/palanisamy-m-23a5a72b7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick()}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-indigo-600 text-slate-600 hover:text-white flex items-center justify-center transition-all shadow-xs"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${email}`}
                  onClick={() => soundFX.playClick()}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-emerald-600 text-slate-600 hover:text-white flex items-center justify-center transition-all shadow-xs"
                  title="Email"
                >
                  <MessageSquare size={18} />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </motion.section>
  );
};

export default ContactLight;
