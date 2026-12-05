import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { DOORS, PROFILE } from '../data/portfolioData';

export default function ContactFooter({ onSelectDoor }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openDoor = (doorId) => {
    onSelectDoor(doorId);
    scrollTo('doors');
  };

  return (
    <footer
      id="contact"
      className="bg-[#0c0c0e] text-white pt-24 pb-12 px-5 sm:px-8 border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Big CTA Block */}
        <div className="max-w-2xl pb-16 border-b border-white/[0.08]">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-white">
            Got a project?
            <br />
            Let&apos;s build it together.
          </h2>

          <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
            I&apos;m taking on full-stack engineering, system architecture, and technical leadership engagements. Tell me what you&apos;re building and I&apos;ll get back to you within a day.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}?subject=Project%20Inquiry%20%E2%80%94%20Palanisamy%20M`}
              className="inline-flex items-center gap-2 bg-white text-[#0c0c0e] text-sm font-semibold px-6 py-3 rounded-full hover:bg-zinc-200 transition-colors shadow-lg"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => {
                onSelectDoor(null);
                scrollTo('doors');
              }}
              className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/15 text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-white/[0.12] transition-colors"
            >
              See my work
            </button>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors px-3 py-2"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Email copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 4-Column Footer Links */}
        <div className="py-12 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm border-b border-white/[0.08]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-4">
              In a nutshell
            </div>
            <ul className="space-y-2.5 text-zinc-300">
              {DOORS.map((door) => (
                <li key={door.id}>
                  <button
                    onClick={() => openDoor(door.id)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {door.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-4">
              Work
            </div>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <button
                  onClick={() => openDoor('full-stack')}
                  className="hover:text-white transition-colors text-left"
                >
                  AB Mobiles ERP
                </button>
              </li>
              <li>
                <button
                  onClick={() => openDoor('full-stack')}
                  className="hover:text-white transition-colors text-left"
                >
                  Comez E-Commerce
                </button>
              </li>
              <li>
                <button
                  onClick={() => openDoor('full-stack')}
                  className="hover:text-white transition-colors text-left"
                >
                  SportsWander
                </button>
              </li>
              <li>
                <button
                  onClick={() => openDoor('architecture')}
                  className="hover:text-white transition-colors text-left"
                >
                  MSSQL → MySQL Migration
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-4">
              Explore
            </div>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <button
                  onClick={() => scrollTo('home')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectDoor(null);
                    scrollTo('doors');
                  }}
                  className="hover:text-white transition-colors"
                >
                  The Doors
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('story')}
                  className="hover:text-white transition-colors"
                >
                  My Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-4">
              Connect
            </div>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {PROFILE.phone}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <span>&copy; {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</span>
          <span>Salem, Tamil Nadu, India</span>
        </div>
      </div>
    </footer>
  );
}
