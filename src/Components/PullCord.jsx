import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function PullCord({ theme, onToggleTheme }) {
  const [pulled, setPulled] = useState(false);

  const handleClick = () => {
    setPulled(true);
    onToggleTheme();
    setTimeout(() => setPulled(false), 380);
  };

  return (
    <button
      onClick={handleClick}
      title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
      aria-label="Pull rope to toggle theme"
      className="fixed top-0 right-5 sm:right-10 z-[60] flex flex-col items-center cursor-pointer group focus:outline-none select-none"
    >
      {/* Rope */}
      <motion.div
        animate={{ height: pulled ? 148 : 112 }}
        transition={{ type: 'spring', stiffness: 420, damping: 16 }}
        className={`w-[2px] transition-colors ${
          theme === 'dark'
            ? 'bg-zinc-400 group-hover:bg-white'
            : 'bg-zinc-500 group-hover:bg-zinc-800'
        }`}
      />
      {/* Wooden/Brass Pull Knob */}
      <motion.div
        animate={{ y: pulled ? 5 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 16 }}
        className="w-3.5 h-6 rounded-full bg-gradient-to-b from-[#c89d66] via-[#8b5e34] to-[#4a3018] shadow-[0_4px_10px_rgba(0,0,0,0.45)] border border-black/25"
      />
    </button>
  );
}
