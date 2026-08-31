import React, { useState } from 'react';
import { Play, Briefcase, Laptop, BookOpen, Phone, ChevronRight, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { soundFX } from '../utils/soundFX';

const actions = [
  { id: 'hero', label: 'Walk: Overview', icon: Play, target: 'hero' },
  { id: 'experience', label: 'Suit & Briefcase', icon: Briefcase, target: 'experience' },
  { id: 'projects', label: 'Desk & Laptop Typing', icon: Laptop, target: 'projects' },
  { id: 'education', label: 'Study & Flip Book', icon: BookOpen, target: 'education' },
  { id: 'contact', label: 'Smartphone Dispatch', icon: Phone, target: 'contact' },
];

const CharacterActionHUD = () => {
  const [activeAction, setActiveAction] = useState('hero');
  const [isOpen, setIsOpen] = useState(true);

  const handleAction = (item) => {
    soundFX.playClick();
    setActiveAction(item.id);

    const el = document.getElementById(item.target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Character Action HUD"
      className="fixed bottom-6 right-6 z-40 select-none hidden md:block"
    >
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-2 border border-slate-200/80 shadow-[0_15px_35px_rgba(0,0,0,0.08)] flex items-center gap-1.5 transition-all">
        
        {/* Badge */}
        <div className="px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-700">
            WALKABLE 3D ACTIONS
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1">
          {actions.map((act) => {
            const Icon = act.icon;
            const isActive = activeAction === act.id;
            return (
              <button
                key={act.id}
                onClick={() => handleAction(act)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-sans font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title={act.label}
              >
                <Icon size={13} />
                <span className="hidden lg:inline">{act.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </aside>
  );
};

export default CharacterActionHUD;
