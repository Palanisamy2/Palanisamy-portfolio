import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import palanisamyHero from './assert/image/palanisamy_hero.jpg';
import palanisamySuit from './assert/image/palanisamy_suit.jpg';
import palanisamyLaptop from './assert/image/palanisamy_laptop.jpg';
import palanisamyBook from './assert/image/palanisamy_book.jpg';
import palanisamyContact from './assert/image/palanisamy_contact.jpg';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  { id: 'hero', title: 'Developer & Team Lead', subtitle: 'Welcoming Overview', image: palanisamyHero, tag: '01 // OVERVIEW' },
  { id: 'about', title: 'Engineering Mindset', subtitle: 'Architecture & Philosophy', image: palanisamyHero, tag: '02 // PHILOSOPHY' },
  { id: 'experience', title: 'Executive Team Lead', subtitle: 'In Formal Suit with Briefcase', image: palanisamySuit, tag: '03 // WORK EXPERIENCE' },
  { id: 'projects', title: 'Active Engineering', subtitle: 'Sitting at Desk Typing on Laptop', image: palanisamyLaptop, tag: '04 // PROJECT BUILDS' },
  { id: 'education', title: 'Academic Mastery', subtitle: 'Holding & Swiping Open Book', image: palanisamyBook, tag: '05 // ACADEMICS' },
  { id: 'contact', title: 'Direct Communication', subtitle: 'Holding Smartphone Ready to Connect', image: palanisamyContact, tag: '06 // DIRECT DISPATCH' },
];

const HumanNarratorBackground = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    // ScrollSpy to track active chapter smoothly
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.4;
      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveIdx(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Subtle 3D mouse parallax tilt
    const onMouseMove = (e) => {
      if (!cardRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      cardRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg) translateY(${Math.sin(Date.now() * 0.002) * 6}px)`;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const current = chapters[activeIdx] || chapters[0];

  return (
    <div
      ref={containerRef}
      className="fixed right-6 lg:right-16 xl:right-24 top-1/2 -translate-y-1/2 pointer-events-none z-0 hidden lg:block select-none"
    >
      {/* Background Glow Aura */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/15 via-cyan-500/10 to-transparent rounded-full blur-3xl" />

      {/* Photorealistic Human Portal Frame (Never covers content, floats on right side) */}
      <div
        ref={cardRef}
        className="relative w-72 xl:w-80 aspect-[3/4] rounded-3xl overflow-hidden bg-white/60 p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-slate-200/80 backdrop-blur-xl transition-all duration-700 ease-out"
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100">
          {/* Images Stack with Smooth Cross-Fade */}
          {chapters.map((ch, idx) => (
            <img
              key={ch.id}
              src={ch.image}
              alt={ch.title}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-in-out ${
                activeIdx === idx
                  ? 'opacity-100 scale-100 filter-none'
                  : 'opacity-0 scale-105 pointer-events-none'
              }`}
            />
          ))}

          {/* Vignette Overlay for Depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-85" />

          {/* Bottom Live Action Caption */}
          <div className="absolute bottom-4 inset-x-4 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm text-left">
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-600 font-bold">
                {current.tag}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h4 className="text-xs font-display font-bold text-slate-900 leading-tight">
              {current.title}
            </h4>
            <p className="text-[11px] font-sans text-slate-500 mt-0.5 leading-snug">
              {current.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HumanNarratorBackground;
