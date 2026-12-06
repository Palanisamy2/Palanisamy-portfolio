"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import DeskScene, { SectionKey, BookViewMode } from "@/components/DeskScene";
import { RESUME_DATA } from "@/data/resume";
import {
  Phone,
  Mail,
  MapPin,
  Github,
  Linkedin,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";

const SECTIONS: SectionKey[] = ["home", "about", "skills", "education", "projects", "contact"];

const SECTION_LABELS: Record<SectionKey, string> = {
  home: "Studio",
  about: "About",
  skills: "Stack",
  education: "Education",
  projects: "Projects",
  contact: "Contact",
};

export default function PortfolioPage() {
  const [section, setSection] = useState<SectionKey>("home");
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookViewMode, setBookViewMode] = useState<BookViewMode>("open");
  const [sceneReady, setSceneReady] = useState(false);
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const rawProgress = Math.min(
        SECTIONS.length - 1,
        Math.max(0, (window.scrollY / maxScroll) * (SECTIONS.length - 1))
      );
      scrollProgressRef.current = rawProgress;

      const idx = Math.min(SECTIONS.length - 1, Math.max(0, Math.round(rawProgress)));
      setActiveIndex((prev) => (prev === idx ? prev : idx));
      setSection((prev) => (prev === SECTIONS[idx] ? prev : SECTIONS[idx]));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = useCallback((idx: number) => {
    const clamped = Math.min(SECTIONS.length - 1, Math.max(0, idx));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = (clamped / (SECTIONS.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  const handleCopy = (field: "phone" | "email", value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    }
  };

  return (
    <main className="relative bg-[#07090f] text-slate-100">
      {/* Subtle Studio Preloader Curtain */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07090f] transition-opacity duration-700 pointer-events-none ${
          sceneReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="w-10 h-10 rounded-full border-2 border-amber-400/25 border-t-amber-400 animate-spin" />
        <p className="mt-4 text-xs font-mono uppercase tracking-[0.25em] text-slate-400">
          Loading 3D Studio
        </p>
      </div>

      {/* Fixed Interactive 3D Workspace */}
      <DeskScene
        section={section}
        scrollProgressRef={scrollProgressRef}
        bookViewMode={bookViewMode}
        onReady={() => setSceneReady(true)}
      />

      {/* Top Floating Navigation Bar */}
      <header className="fixed top-5 inset-x-0 z-30 flex justify-center px-4 pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-1 p-1.5 rounded-full bg-slate-950/75 backdrop-blur-2xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
          <button
            onClick={() => scrollToSection(0)}
            className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-bold tracking-tight mr-1 hover:bg-amber-400/25 transition cursor-pointer"
            title="Back to Studio Home"
          >
            PM
          </button>
          {SECTIONS.map((item, idx) => {
            const isActive = section === item;
            return (
              <button
                key={item}
                onClick={() => scrollToSection(idx)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/25"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {SECTION_LABELS[item]}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Right-Side Minimal Vertical Progress Rail */}
      <aside className="fixed right-5 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-end gap-3 pointer-events-auto">
        {SECTIONS.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={item}
              onClick={() => scrollToSection(idx)}
              className="group flex items-center gap-2.5 cursor-pointer py-0.5"
              title={SECTION_LABELS[item]}
            >
              <span
                className={`text-[10px] font-mono uppercase tracking-widest transition-all duration-300 ${
                  isActive
                    ? "text-amber-400 opacity-100 translate-x-0"
                    : "text-slate-400 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {SECTION_LABELS[item]}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2.5 h-6 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.65)]"
                    : "w-2 h-2 bg-slate-600 group-hover:bg-slate-300"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Scrollable Sections Driving Continuous 3D Choreography */}
      <div className="relative z-10 pointer-events-none">
        {/* 1. HOME */}
        <section className="h-screen flex flex-col justify-end pb-12 md:pb-16 px-6 md:px-16 lg:px-24 bg-gradient-to-t from-[#07090f]/80 via-transparent to-transparent">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-amber-400/25 text-amber-300 text-xs font-mono tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE 3D DEVELOPER STUDIO</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.02]">
              {RESUME_DATA.name}
            </h1>
            <p className="text-base sm:text-xl lg:text-2xl text-slate-300 mt-3 font-medium">
              {RESUME_DATA.role}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-7 pointer-events-auto">
              <button
                onClick={() => scrollToSection(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-400/20 transition cursor-pointer"
              >
                <span>Meet Palanisamy</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => scrollToSection(4)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800/90 backdrop-blur-md border border-white/15 text-slate-200 text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
              >
                <span>View Case Studies</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. ABOUT (Camera orbits to front portrait; Palanisamy & chair swivel cleanly) */}
        <section className="h-screen flex items-center justify-start px-6 md:px-16 lg:px-24">
          <div
            className={`max-w-md w-full p-7 md:p-8 rounded-2xl bg-slate-950/78 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] pointer-events-auto transition-all duration-500 ${
              section === "about" ? "opacity-100 translate-y-0" : "opacity-60 translate-y-2"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
                About Me
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                {RESUME_DATA.period}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white mt-2">{RESUME_DATA.company}</h2>
            <p className="text-sm text-slate-300 leading-relaxed mt-4">{RESUME_DATA.summary}</p>

            <div className="grid grid-cols-3 gap-2.5 mt-6 pt-5 border-t border-white/10">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <p className="text-lg font-bold text-amber-400">3+</p>
                <p className="text-[11px] text-slate-400">Live Platforms</p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <p className="text-lg font-bold text-emerald-400">&lt;60ms</p>
                <p className="text-[11px] text-slate-400">Redis API</p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <p className="text-lg font-bold text-cyan-400">8.3</p>
                <p className="text-[11px] text-slate-400">B.Tech CGPA</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SKILLS (Over-shoulder workstation zoom) */}
        <section className="h-screen flex items-end justify-center pb-3 px-4">
          <div className="pointer-events-auto flex items-center gap-3 px-4 py-2 rounded-full bg-slate-950/80 backdrop-blur-xl border border-white/10 shadow-xl text-xs text-slate-300">
            <button
              onClick={() => scrollToSection(1)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Previous section"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] sm:text-xs">
              <span className="text-amber-400 font-semibold">03 / Stack</span> — Technical Matrix on Display
            </span>
            <button
              onClick={() => scrollToSection(3)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Next section"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 4. EDUCATION (Detailed Oxblood Leather Folio + Front/Open/Back Toggle) */}
        <section className="h-screen flex items-end justify-center pb-3 px-4">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 px-3.5 py-2 rounded-full bg-slate-950/85 backdrop-blur-xl border border-white/15 shadow-2xl text-xs text-slate-300">
            <button
              onClick={() => scrollToSection(2)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Previous section"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] sm:text-xs hidden sm:inline">
              <span className="text-amber-400 font-semibold">04 / Education</span>
            </span>
            <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-full border border-white/10">
              {(
                [
                  { id: "front", label: "Front Cover" },
                  { id: "open", label: "Open Spread" },
                  { id: "back", label: "Back Cover" },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setBookViewMode(mode.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                    bookViewMode === mode.id
                      ? "bg-amber-400 text-slate-950 shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => scrollToSection(4)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Next section"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 5. PROJECTS (Interactive project switcher on 3D MacBook screen) */}
        <section className="h-screen flex items-end justify-center pb-3 px-4">
          <div className="pointer-events-auto flex items-center gap-3 px-4 py-2 rounded-full bg-slate-950/80 backdrop-blur-xl border border-white/10 shadow-xl text-xs text-slate-300">
            <button
              onClick={() => scrollToSection(3)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Previous section"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] sm:text-xs">
              <span className="text-amber-400 font-semibold">05 / Projects</span> — Click tabs directly on the 3D laptop
            </span>
            <button
              onClick={() => scrollToSection(5)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Next section"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 6. CONTACT (Palanisamy talking on smartphone) */}
        <section className="h-screen flex items-center justify-end px-6 md:px-16 lg:px-24">
          <div
            className={`max-w-md w-full p-7 md:p-8 rounded-2xl bg-slate-950/82 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] pointer-events-auto transition-all duration-500 ${
              section === "contact" ? "opacity-100 translate-y-0" : "opacity-60 translate-y-2"
            }`}
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
              Let&apos;s Connect
            </span>
            <h2 className="text-2xl font-bold text-white mt-1.5">Get In Touch</h2>
            <p className="text-xs text-slate-400 mt-1">
              Open for Full Stack Engineering, Team Leadership &amp; System Architecture roles.
            </p>

            <div className="space-y-3 text-sm text-slate-200 mt-6">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                <a href={`tel:${RESUME_DATA.phone.replace(/\s+/g, "")}`} className="flex items-center gap-3 hover:text-amber-300 transition">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{RESUME_DATA.phone}</span>
                </a>
                <button
                  onClick={() => handleCopy("phone", RESUME_DATA.phone)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
                  title="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                <a href={`mailto:${RESUME_DATA.email}`} className="flex items-center gap-3 hover:text-amber-300 transition truncate">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">{RESUME_DATA.email}</span>
                </a>
                <button
                  onClick={() => handleCopy("email", RESUME_DATA.email)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer shrink-0"
                  title="Copy email address"
                >
                  {copiedField === "email" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{RESUME_DATA.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <a
                href={RESUME_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={RESUME_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 text-xs font-bold transition shadow-lg shadow-amber-400/20"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
