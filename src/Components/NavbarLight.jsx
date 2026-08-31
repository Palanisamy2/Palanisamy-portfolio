import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, FileDown, ArrowUpRight, Menu, X, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundFX';

const navItems = [
  { id: 'hero', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'experience', num: '03', label: 'Experience' },
  { id: 'projects', num: '04', label: 'Projects' },
  { id: 'education', num: '05', label: 'Education' },
  { id: 'skills', num: '06', label: 'Skills' },
  { id: 'contact', num: '07', label: 'Contact' },
];

const NavbarLight = () => {
  const [activeTab, setActiveTab] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudioToggle = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
    if (!muted) soundFX.playClick();
  };

  const handleDownloadCV = () => {
    soundFX.playSuccess();
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#0284c7', '#10b981', '#f59e0b'],
    });

    const link = document.createElement("a");
    link.href = "/Palanisamy_M_FullStack_Lead_Resume.pdf";
    link.download = "Palanisamy_M_FullStack_Lead_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4 md:pt-6 pointer-events-none select-none">
        <div
          className={`pointer-events-auto flex items-center justify-between px-6 py-3.5 rounded-full transition-all duration-500 w-full max-w-6xl ${
            scrolled
              ? 'bg-white/90 backdrop-blur-2xl border border-slate-200 shadow-[0_12px_36px_rgba(0,0,0,0.06)]'
              : 'bg-white/70 backdrop-blur-xl border border-slate-200/80 shadow-sm'
          }`}
        >
          {/* LOGO */}
          <a
            href="#hero"
            onClick={() => soundFX.playClick()}
            className="flex items-center gap-3 group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md font-bold text-xs">
              PM
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-sm md:text-base text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                Palanisamy M
              </span>
              <span className="text-[10px] font-mono text-slate-500 hidden sm:block">
                Full Stack Lead • Salem, TN
              </span>
            </div>
          </a>

          {/* DESKTOP NAV TABS */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/60">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onMouseEnter={() => soundFX.playHover()}
                  onClick={() => soundFX.playClick()}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-tech tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'bg-white text-indigo-600 font-bold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-2.5">
            {/* Audio Toggle */}
            <button
              onClick={handleAudioToggle}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-300 transition-all bg-white shadow-xs"
              title={isMuted ? "Unmute audio" : "Mute audio"}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} className="text-indigo-600" />}
            </button>

            {/* Download Resume Button */}
            <button
              onClick={handleDownloadCV}
              onMouseEnter={() => soundFX.playHover()}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-tech font-bold text-xs tracking-wider transition-all duration-300 shadow-md shadow-indigo-200 hover:scale-105"
            >
              <FileDown size={13} />
              <span>CV (PDF)</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1.5 text-slate-700 hover:text-slate-900"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileOpen && (
          <div className="absolute top-[72px] inset-x-4 bg-white/98 backdrop-blur-2xl border border-slate-200 rounded-3xl p-6 flex flex-col gap-2.5 shadow-2xl pointer-events-auto lg:hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  soundFX.playClick();
                  setMobileOpen(false);
                }}
                className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-tech text-slate-700 hover:text-indigo-600 hover:bg-slate-50 transition-colors border-b border-slate-100"
              >
                <span>{item.num} // {item.label}</span>
                <ArrowUpRight size={14} className="text-slate-400" />
              </a>
            ))}

            <button
              onClick={() => {
                setMobileOpen(false);
                handleDownloadCV();
              }}
              className="w-full py-3 mt-2 rounded-full bg-indigo-600 text-white font-tech font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-200"
            >
              Download Executive Resume (PDF)
            </button>
          </div>
        )}
      </header>
    </>
  );
};

export default NavbarLight;
