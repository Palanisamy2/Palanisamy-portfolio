import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sun, Moon, ArrowUpRight, ShieldCheck, Menu, X, Terminal, ExternalLink } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { soundFX } from '../utils/soundFX';

const navLinks = [
  { id: 'hero', num: '01', title: 'RenAIssance', subtitle: 'Overview' },
  { id: 'about', num: '02', title: 'Architecture', subtitle: 'Philosophy' },
  { id: 'projects', num: '03', title: 'Releases', subtitle: 'Flagship Systems' },
  { id: 'skills', num: '04', title: 'Arsenal', subtitle: 'Distributed Stack' },
  { id: 'services', num: '05', title: 'Capabilities', subtitle: 'Offerings' },
  { id: 'terminal', num: '06', title: 'Shell', subtitle: 'Developer CLI' },
  { id: 'contact', num: '07', title: 'Inquiry', subtitle: 'Dispatch' },
];

const SidebarNav = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [currentTime, setCurrentTime] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    // Live IST Clock
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' IST'
      );
    }, 1000);

    // ScrollSpy to track active chapter
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleAudioToggle = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
    if (!muted) soundFX.playClick();
  };

  return (
    <>
      {/* MOBILE TOP BAR (<lg) */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 bg-[#08090b]/90 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2">
          <span className="font-serif font-bold text-lg text-white tracking-wider">PALANISAMY M</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30">W'26</span>
        </a>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAudioToggle}
            className="p-2 rounded-full text-gray-400 hover:text-[#c5a880]"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-[#c5a880]" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-gray-300 hover:text-white"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="absolute top-full inset-x-0 bg-[#08090b]/98 border-b border-white/10 p-6 flex flex-col gap-3 shadow-2xl">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  soundFX.playClick();
                  setMobileOpen(false);
                }}
                className="flex items-center justify-between py-2 text-sm font-tech text-gray-300 hover:text-[#c5a880] border-b border-white/5"
              >
                <span>{item.num} // {item.title}</span>
                <span className="text-xs font-mono text-gray-500">{item.subtitle}</span>
              </a>
            ))}
          </div>
        )}
      </header>

      {/* DESKTOP FIXED SIDEBAR (lg+) - SHOPIFY EDITIONS SIGNATURE */}
      <aside className="hidden lg:flex fixed top-0 bottom-0 left-0 w-72 xl:w-80 z-40 bg-[#08090b]/90 backdrop-blur-2xl border-r border-white/[0.08] p-8 flex-col justify-between select-none">
        
        {/* TOP BRAND BLOCK */}
        <div>
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/10">
            <a href="#hero" onClick={() => soundFX.playClick()} className="group">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#c5a880] block mb-1">
                SHOPIFY EDITIONS // W'26
              </span>
              <h2 className="font-serif text-2xl font-bold text-white tracking-wide group-hover:text-[#c5a880] transition-colors leading-tight">
                The RenAIssance
              </h2>
              <span className="text-[11px] font-tech text-gray-400 block mt-1">
                Portfolio Vol. IV • Palanisamy M
              </span>
            </a>
          </div>

          {/* CHAPTER NAVIGATION LIST */}
          <nav className="space-y-1">
            <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-gray-400 block mb-3">
              INDEX // SECTIONS
            </span>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onMouseEnter={() => soundFX.playHover()}
                  onClick={() => soundFX.playClick()}
                  className={`group flex items-center justify-between py-2 px-3 rounded-xl text-xs transition-all duration-300 ${
                    isActive
                      ? 'bg-white/[0.06] text-white font-semibold border-l-2 border-[#c5a880]'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-mono ${isActive ? 'text-[#c5a880]' : 'text-gray-400'}`}>
                      {link.num}
                    </span>
                    <span className="font-tech tracking-wider">{link.title}</span>
                  </div>

                  <span className="text-[10px] font-mono text-gray-400 group-hover:text-gray-300">
                    {link.subtitle}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* BOTTOM TELEMETRY & CONTROLS */}
        <div className="pt-6 border-t border-white/10 space-y-4">
          
          {/* Status Badge */}
          <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping" />
            <span className="text-gray-300">POD LEAD @ NUTZ TECHNOVATION</span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span>{currentTime || '00:00:00 IST'}</span>
            <span className="text-[10px] text-[#c5a880] font-bold">99.9% UPTIME</span>
          </div>

          {/* Utility Buttons */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handleAudioToggle}
                className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-[#c5a880] hover:border-[#c5a880]/30 transition-all bg-white/[0.02]"
                title={isMuted ? "Unmute audio synthesizer" : "Mute audio synthesizer"}
              >
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} className="text-[#c5a880]" />}
              </button>

              <button
                onClick={() => {
                  soundFX.playClick();
                  toggleTheme();
                }}
                className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-white transition-all bg-white/[0.02]"
                title="Toggle Theme"
              >
                {isDark ? <Sun size={13} /> : <Moon size={13} />}
              </button>
            </div>

            <a
              href="#contact"
              onClick={() => soundFX.playClick()}
              className="px-4 py-1.5 rounded-full bg-[#c5a880] hover:bg-white text-black font-tech font-bold text-[11px] tracking-wider uppercase transition-all duration-300 shadow-md"
            >
              Inquire
            </a>
          </div>

          {/* Copyright */}
          <div className="text-[10px] font-mono text-gray-600 pt-2">
            &copy; {new Date().getFullYear()} Palanisamy M • Salem, India
          </div>

        </div>

      </aside>
    </>
  );
};

export default SidebarNav;
