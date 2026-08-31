import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sun, Moon, FileDown, ArrowUpRight, Menu, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../contexts/ThemeContext';
import { soundFX } from '../utils/soundFX';

const chapters = [
  { id: 'hero', num: '01', title: 'RenAIssance' },
  { id: 'architecture', num: '02', title: 'Architecture' },
  { id: 'systems', num: '03', title: 'Systems' },
  { id: 'arsenal', num: '04', title: 'Arsenal' },
  { id: 'console', num: '05', title: 'CLI Shell' },
  { id: 'dispatch', num: '06', title: 'Dispatch' },
];

const FloatingHUD = () => {
  const [activeChapter, setActiveChapter] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveChapter(chapters[i].id);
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
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#c5a880', '#eae7e0', '#ffffff'],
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
          className={`pointer-events-auto flex items-center justify-between px-5 md:px-7 py-3 rounded-full transition-all duration-500 w-full max-w-6xl ${
            scrolled
              ? 'bg-[#08090b]/85 backdrop-blur-2xl border border-white/[0.12] shadow-[0_15px_40px_rgba(0,0,0,0.8)]'
              : 'bg-[#0e1014]/60 backdrop-blur-xl border border-white/[0.08] shadow-lg'
          }`}
        >
          {/* LOGO & IDENTITY */}
          <a
            href="#hero"
            onClick={() => soundFX.playClick()}
            className="flex items-center gap-3 group"
          >
            <span className="w-2 h-2 rounded-full bg-[#c5a880] animate-pulse" />
            <div className="flex flex-col leading-none">
              <span className="font-serif font-bold text-sm md:text-base text-white tracking-wider uppercase group-hover:text-[#c5a880] transition-colors">
                PALANISAMY M
              </span>
              <span className="text-[9px] font-mono text-gray-400 tracking-widest hidden sm:block">
                LEAD ARCHITECT // W'26
              </span>
            </div>
          </a>

          {/* CHAPTER NAVIGATION PILLS (DESKTOP) */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] p-1 rounded-full">
            {chapters.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onMouseEnter={() => soundFX.playHover()}
                  onClick={() => soundFX.playClick()}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-tech tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? 'bg-[#c5a880] text-black font-bold shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="opacity-60 text-[10px] mr-1.5 font-mono">{ch.num}</span>
                  <span>{ch.title}</span>
                </a>
              );
            })}
          </nav>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Audio Toggle */}
            <button
              onClick={handleAudioToggle}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-[#c5a880] hover:border-[#c5a880]/40 transition-all bg-white/[0.02]"
              title={isMuted ? "Unmute audio synthesizer" : "Mute audio synthesizer"}
            >
              {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} className="text-[#c5a880]" />}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => {
                soundFX.playClick();
                toggleTheme();
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-white transition-all bg-white/[0.02]"
              title="Toggle theme"
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
            </button>

            {/* Get Resume Button */}
            <button
              onClick={handleDownloadCV}
              onMouseEnter={() => soundFX.playHover()}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#c5a880] hover:bg-white text-black font-tech font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(197,168,128,0.25)] hover:scale-105"
            >
              <FileDown size={13} />
              <span>Resume</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                soundFX.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-1.5 text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div className="absolute top-[72px] inset-x-4 bg-[#08090b]/98 backdrop-blur-2xl border border-white/[0.12] rounded-3xl p-6 flex flex-col gap-3 shadow-2xl pointer-events-auto lg:hidden">
            {chapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => {
                  soundFX.playClick();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between py-2 text-sm font-tech text-gray-300 hover:text-[#c5a880] border-b border-white/5"
              >
                <span>{ch.num} // {ch.title}</span>
                <ArrowUpRight size={13} className="text-gray-500" />
              </a>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDownloadCV();
              }}
              className="w-full py-3 mt-2 rounded-full bg-[#c5a880] text-black font-tech font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              Download Executive Resume (PDF)
            </button>
          </div>
        )}
      </header>
    </>
  );
};

export default FloatingHUD;
