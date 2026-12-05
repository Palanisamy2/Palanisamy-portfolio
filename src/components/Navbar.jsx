import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DOORS, PROFILE } from '../data/portfolioData';

export default function Navbar({ onSelectDoor, activeDoorId, theme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const isDark = theme === 'dark' || Boolean(activeDoorId);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    if (id !== 'contact' && activeDoorId) {
      onSelectDoor(null);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDoorClick = (doorId) => {
    setMobileOpen(false);
    onSelectDoor(doorId);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md border-b transition-colors duration-300 ${
        isDark
          ? 'bg-[#1a1d21]/85 border-white/[0.08] text-white'
          : 'bg-[#f3f3f1]/85 border-black/[0.06] text-[#141416]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pr-16 sm:pr-24 h-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={() => {
            onSelectDoor(null);
            scrollToSection('home');
          }}
          className="text-[15px] font-semibold tracking-tight hover:opacity-75 transition-opacity whitespace-nowrap"
        >
          {PROFILE.name}
        </button>

        {/* Center Navigation */}
        <nav
          className={`hidden lg:flex items-center gap-6 text-[13px] font-medium ${
            isDark ? 'text-zinc-300' : 'text-[#52525b]'
          }`}
        >
          <button
            onClick={() => {
              onSelectDoor(null);
              scrollToSection('home');
            }}
            className={`transition-colors ${
              isDark ? 'hover:text-white' : 'hover:text-[#141416]'
            }`}
          >
            Home
          </button>

          {DOORS.map((door) => (
            <button
              key={door.id}
              onClick={() => handleDoorClick(door.id)}
              className={`transition-colors whitespace-nowrap ${
                activeDoorId === door.id
                  ? isDark
                    ? 'text-white font-semibold underline underline-offset-4'
                    : 'text-[#141416] font-semibold underline underline-offset-4'
                  : isDark
                  ? 'hover:text-white'
                  : 'hover:text-[#141416]'
              }`}
            >
              {door.navLabel}
            </button>
          ))}

          <button
            onClick={() => scrollToSection('story')}
            className={`transition-colors whitespace-nowrap ${
              isDark ? 'hover:text-white' : 'hover:text-[#141416]'
            }`}
          >
            My Story
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className={`transition-colors ${
              isDark ? 'hover:text-white' : 'hover:text-[#141416]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Live Local Time Pill (matches screenshot) */}
        <div className="hidden sm:flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border ${
              isDark
                ? 'bg-white/[0.06] border-white/10 text-zinc-300'
                : 'bg-black/[0.04] border-black/10 text-[#52525b]'
            }`}
          >
            <span className="opacity-70">Local time</span>
            <span className="font-semibold">{timeStr}</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-black/[0.06]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`lg:hidden border-b px-5 py-4 space-y-2 ${
            isDark
              ? 'bg-[#1a1d21] border-white/10 text-white'
              : 'bg-[#f3f3f1] border-black/10 text-[#141416]'
          }`}
        >
          <button
            onClick={() => {
              onSelectDoor(null);
              scrollToSection('home');
            }}
            className="block w-full text-left py-2 text-sm font-medium"
          >
            Home
          </button>
          {DOORS.map((door) => (
            <button
              key={door.id}
              onClick={() => handleDoorClick(door.id)}
              className="block w-full text-left py-2 text-sm font-medium opacity-80 hover:opacity-100"
            >
              {door.navLabel}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('story')}
            className="block w-full text-left py-2 text-sm font-medium opacity-80 hover:opacity-100"
          >
            My Story
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="block w-full text-left py-2 text-sm font-medium opacity-80 hover:opacity-100"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
