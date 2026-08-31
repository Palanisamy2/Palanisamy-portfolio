import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Volume2, VolumeX, Terminal, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { soundFX } from '../utils/soundFX';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };

    // Live IST Clock
    const updateTime = () => {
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
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const handleAudioToggle = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
    if (!muted) soundFX.playClick();
  };

  const navItems = [
    { name: 'Overview', href: '#home' },
    { name: 'Architecture', href: '#about' },
    { name: 'Arsenal', href: '#skills' },
    { name: 'Works', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Terminal', href: '#terminal' },
    { name: 'Inquiry', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-3 md:pt-5 pointer-events-none"
    >
      <div
        className={`pointer-events-auto flex items-center justify-between px-4 md:px-6 py-2.5 rounded-full transition-all duration-500 w-full max-w-7xl ${
          scrolled
            ? 'bg-[#0a0c10]/85 backdrop-blur-2xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.8)]'
            : 'bg-[#0d1017]/60 backdrop-blur-xl border border-white/[0.08] shadow-lg'
        }`}
      >
        {/* LOGO & EDITION BADGE */}
        <a
          href="#home"
          onClick={() => soundFX.playClick()}
          className="flex items-center gap-3 group select-none"
        >
          <div className="w-8 h-8 rounded-lg bg-[#ceef00]/10 border border-[#ceef00]/30 flex items-center justify-center text-[#ceef00] group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(206,239,0,0.2)]">
            <span className="font-mono font-bold text-sm">P</span>
          </div>
          <div className="flex flex-col leading-none">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold tracking-wider text-xs md:text-sm font-tech uppercase">
                PALANISAMY M
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#ceef00]/15 text-[#ceef00] border border-[#ceef00]/30">
                WINTER '26
              </span>
            </div>
            <span className="text-[9px] font-mono text-gray-400 tracking-widest hidden md:block">
              FULL STACK LEAD ARCHITECT
            </span>
          </div>
        </a>

        {/* DESKTOP NAVIGATION LINKS */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onMouseEnter={() => soundFX.playHover()}
              onClick={() => soundFX.playClick()}
              className="text-gray-400 hover:text-white hover:bg-white/5 px-3 py-1.5 rounded-full text-xs font-tech font-medium tracking-wider uppercase transition-all duration-200"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* RIGHT CONTROLS & TELEMETRY */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Live IST Clock */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/5 text-[10px] font-mono text-gray-400">
            <div className="w-1.5 h-1.5 rounded-full bg-[#ceef00] animate-pulse" />
            <span>{currentTime || '00:00:00 IST'}</span>
          </div>

          {/* Sound FX Toggle */}
          <button
            onClick={handleAudioToggle}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-[#ceef00] hover:border-[#ceef00]/40 transition-all bg-white/[0.02]"
            title={isMuted ? "Unmute sound effects" : "Mute sound effects"}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} className="text-[#ceef00]" />}
          </button>

          {/* Theme Switcher */}
          <button
            onClick={() => {
              soundFX.playClick();
              toggleTheme();
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all bg-white/[0.02]"
            title="Toggle theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          {/* Magnetic CTA */}
          <a
            href="#contact"
            onClick={() => soundFX.playClick()}
            className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 bg-[#ceef00] hover:bg-white text-black font-bold text-xs font-tech tracking-wider uppercase rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(206,239,0,0.25)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={13} strokeWidth={2.5} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => {
              soundFX.playClick();
              setIsOpen(!isOpen);
            }}
            className="lg:hidden p-1.5 text-gray-300 hover:text-white"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[68px] inset-x-4 bg-[#0a0c10]/98 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl lg:hidden pointer-events-auto flex flex-col gap-3"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-[10px] font-mono text-[#ceef00] uppercase tracking-widest">
                EDITION WINTER '26 // NAVIGATION
              </span>
              <span className="text-[10px] font-mono text-gray-400">{currentTime}</span>
            </div>

            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => {
                  soundFX.playClick();
                  setIsOpen(false);
                }}
                className="text-white text-base font-tech font-semibold py-2 px-3 rounded-lg hover:bg-white/5 flex items-center justify-between"
              >
                <span>{item.name}</span>
                <ArrowUpRight size={14} className="text-gray-500" />
              </a>
            ))}

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <a
                href="#contact"
                onClick={() => {
                  soundFX.playClick();
                  setIsOpen(false);
                }}
                className="w-full text-center py-3 bg-[#ceef00] text-black font-bold text-xs font-tech tracking-widest uppercase rounded-full shadow-lg"
              >
                Initiate Project Discussion
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
