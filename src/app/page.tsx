"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import DeskScene, {
  SectionKey,
  BookViewMode,
  CameraMode,
  InspectTargetId,
} from "@/components/DeskScene";
import { INSPECT_TARGETS, INSPECT_TARGET_LIST } from "@/components/scene/inspectTargets";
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
  RotateCcw,
  Compass,
  Gamepad2,
  Box,
  X,
  Maximize2,
} from "lucide-react";

const SECTIONS: SectionKey[] = [
  "home",
  "about",
  "experience",
  "skills",
  "education",
  "projects",
  "contact",
];

const SECTION_LABELS: Record<SectionKey, string> = {
  home: "Studio",
  about: "About",
  experience: "Experience",
  skills: "Stack",
  education: "Education",
  projects: "Projects",
  contact: "Contact",
};

export default function PortfolioPage() {
  const [section, setSection] = useState<SectionKey>("home");
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookViewMode, setBookViewMode] = useState<BookViewMode>("open");
  const [cameraMode, setCameraMode] = useState<CameraMode>("free");
  const [inspectTarget, setInspectTarget] = useState<InspectTargetId | null>(null);
  const [flyTrigger, setFlyTrigger] = useState(0);
  const [showSectionOverlay, setShowSectionOverlay] = useState(true);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);

  const scrollProgressRef = useRef(0);
  const cameraModeRef = useRef<CameraMode>(cameraMode);

  useEffect(() => {
    cameraModeRef.current = cameraMode;
    const lockScroll = cameraMode !== "tour";
    document.documentElement.style.overflow = lockScroll ? "hidden" : "";
    document.body.style.overflow = lockScroll ? "hidden" : "";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowExperienceModal(false);
        if (cameraModeRef.current === "inspect") {
          setCameraMode("free");
          setInspectTarget(null);
        } else if (cameraModeRef.current === "free") {
          setShowSectionOverlay(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [cameraMode]);

  useEffect(() => {
    const handleScroll = () => {
      if (cameraModeRef.current !== "tour") return;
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

  const navigateToSection = useCallback(
    (idx: number) => {
      const clamped = Math.min(SECTIONS.length - 1, Math.max(0, idx));
      scrollProgressRef.current = clamped;
      setActiveIndex(clamped);
      setSection(SECTIONS[clamped]);
      setShowSectionOverlay(true);
      if (SECTIONS[clamped] !== "experience") {
        setShowExperienceModal(false);
      }

      if (cameraModeRef.current === "tour") {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const targetY = (clamped / (SECTIONS.length - 1)) * maxScroll;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      } else {
        setInspectTarget(null);
        setCameraMode("free");
        setFlyTrigger((n) => n + 1);
      }
    },
    []
  );

  const handleInspectTarget = useCallback((id: InspectTargetId) => {
    setInspectTarget(id);
    setCameraMode("inspect");
    setShowSectionOverlay(false);
  }, []);

  const handleExitInspect = useCallback(() => {
    setInspectTarget(null);
    setCameraMode("free");
  }, []);

  const handleUserInteract = useCallback(() => {
    setShowSectionOverlay((prev) => (prev ? false : prev));
  }, []);

  const switchToTourMode = useCallback(() => {
    setInspectTarget(null);
    setCameraMode("tour");
    setShowSectionOverlay(true);
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";

    requestAnimationFrame(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = (activeIndex / (SECTIONS.length - 1)) * maxScroll;
      window.scrollTo({ top: targetY, behavior: "auto" });
    });
  }, [activeIndex]);

  const switchToFreeMode = useCallback(() => {
    setInspectTarget(null);
    setCameraMode("free");
  }, []);

  const handleCopy = (field: "phone" | "email", value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    }
  };

  const getSectionLayoutClass = (idx: number, baseClass: string) => {
    if (cameraMode === "tour") {
      return `h-dvh ${baseClass}`;
    }
    const isVisible = showSectionOverlay && activeIndex === idx;
    return `fixed inset-0 h-dvh ${baseClass} transition-opacity duration-300 ${
      isVisible ? "opacity-100" : "opacity-0 pointer-events-none [&_*]:!pointer-events-none"
    }`;
  };

  return (
    <main className="relative bg-[#ebe6dc] text-slate-100">
      {/* Subtle Studio Preloader Curtain */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090d16] transition-opacity duration-700 pointer-events-none ${
          sceneReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="w-10 h-10 rounded-full border-2 border-amber-400/25 border-t-amber-400 animate-spin" />
        <p className="mt-4 text-xs font-mono uppercase tracking-[0.25em] text-slate-300">
          Loading 3D Studio
        </p>
      </div>

      {/* Fixed Interactive 3D Workspace */}
      <DeskScene
        section={section}
        scrollProgressRef={scrollProgressRef}
        bookViewMode={bookViewMode}
        cameraMode={cameraMode}
        inspectTarget={inspectTarget}
        flyTrigger={flyTrigger}
        onInspectTarget={handleInspectTarget}
        onExitInspect={handleExitInspect}
        onUserInteract={handleUserInteract}
        onReady={() => setSceneReady(true)}
      />

      {/* Top Floating Navigation Bar */}
      <header className="fixed top-[max(0.75rem,env(safe-area-inset-top))] sm:top-5 inset-x-0 z-30 flex justify-center px-2.5 sm:px-4 pointer-events-none">
        <nav
          aria-label="Portfolio sections"
          className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 p-1 sm:p-1.5 max-w-[calc(100dvw-1.25rem)] rounded-2xl sm:rounded-full bg-[#090e1a]/95 backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
        >
          <button
            onClick={() => navigateToSection(0)}
            className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-bold tracking-tight mr-1 hover:bg-amber-400/25 transition cursor-pointer"
            title="Back to Studio Home"
          >
            PM
          </button>
          {SECTIONS.map((item, idx) => {
            const isActive =
              cameraMode === "tour"
                ? section === item
                : cameraMode === "free" && showSectionOverlay && section === item;
            return (
              <button
                key={item}
                onClick={() => navigateToSection(idx)}
                aria-current={isActive ? "page" : undefined}
                className={`px-2.5 sm:px-3.5 py-1.5 min-h-[34px] sm:min-h-[32px] rounded-full text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/25"
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                }`}
              >
                {SECTION_LABELS[item]}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Bottom Game Controls & 360° Object Inspector HUD */}
      <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 sm:inset-x-auto sm:bottom-5 sm:right-5 z-30 flex flex-col items-center sm:items-end gap-1.5 sm:gap-2 sm:max-w-[calc(100dvw-2.5rem)] pointer-events-none">
        {cameraMode !== "tour" && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#090e1a]/95 backdrop-blur-xl border border-white/15 text-[11px] font-mono text-slate-200 shadow-lg">
            {cameraMode === "inspect" && inspectTarget ? (
              <>
                <span className="text-amber-400 font-semibold">
                  360° Inspect: {INSPECT_TARGETS[inspectTarget].label}
                </span>
                <span className="text-slate-500">·</span>
                <span>Drag: Spin 360°</span>
                <span className="text-slate-500">·</span>
                <span>Scroll: Zoom</span>
                <span className="text-slate-500">·</span>
                <span>WASD / Esc: Exit</span>
              </>
            ) : (
              <>
                <span>Drag: 360° Rotate</span>
                <span className="text-slate-500">·</span>
                <span>Right-drag: Move</span>
                <span className="text-slate-500">·</span>
                <span>Scroll: Zoom</span>
                <span className="text-slate-500">·</span>
                <span>WASD / Q / E: Fly</span>
              </>
            )}
          </div>
        )}

        {/* Quick 360° Object Inspect Selector */}
        {cameraMode !== "tour" && (
          <div className="pointer-events-auto flex items-center gap-1 p-1 rounded-full bg-[#090e1a]/95 backdrop-blur-xl border border-white/15 shadow-xl overflow-x-auto no-scrollbar max-w-full">
            <span className="hidden sm:inline-flex items-center gap-1 pl-2.5 pr-1 text-[10px] font-mono uppercase tracking-wider text-slate-300 shrink-0">
              <Box className="w-3 h-3 text-amber-400" />
              <span>360°</span>
            </span>
            {INSPECT_TARGET_LIST.map((item) => {
              const active = cameraMode === "inspect" && inspectTarget === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => (active ? handleExitInspect() : handleInspectTarget(item.id))}
                  className={`px-2.5 py-1 min-h-[30px] rounded-full text-[11px] font-medium transition shrink-0 cursor-pointer ${
                    active
                      ? "bg-amber-400 text-slate-950 font-bold shadow-sm"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                  title={`Inspect ${item.label} in 360°`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Book Front/Open/Back Toggle When Inspecting Book 360° */}
        {cameraMode === "inspect" && inspectTarget === "book" && (
          <div className="pointer-events-auto flex items-center gap-1 p-1 rounded-full bg-[#090e1a]/95 backdrop-blur-xl border border-amber-400/35 shadow-xl">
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
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        )}

        {/* Primary Mode / Reset Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-center sm:justify-end gap-2">
          {cameraMode === "inspect" && (
            <>
              <button
                onClick={() => inspectTarget && handleInspectTarget(inspectTarget)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full bg-[#090e1a]/95 hover:bg-slate-900 backdrop-blur-xl border border-white/20 text-slate-100 text-xs font-semibold shadow-xl transition cursor-pointer"
                title="Re-center on inspected object"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Re-center</span>
              </button>
              <button
                onClick={handleExitInspect}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[34px] rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-xl shadow-amber-400/25 transition cursor-pointer"
                title="Exit 360° object inspect back to Free Roam (Esc)"
              >
                <X className="w-3.5 h-3.5" />
                <span>Exit 360°</span>
              </button>
            </>
          )}

          {cameraMode === "free" && (
            <>
              <button
                onClick={() => navigateToSection(activeIndex)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full bg-[#090e1a]/95 hover:bg-slate-900 backdrop-blur-xl border border-white/20 text-slate-100 text-xs font-semibold shadow-xl transition cursor-pointer"
                title="Reset camera to current section view"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Reset View</span>
              </button>
              <button
                onClick={switchToTourMode}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[34px] rounded-full bg-[#090e1a]/95 hover:bg-slate-900 backdrop-blur-xl border border-white/20 text-slate-100 text-xs font-semibold shadow-xl transition cursor-pointer"
                title="Switch to scroll-guided portfolio tour"
              >
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span>Scroll Tour</span>
              </button>
            </>
          )}

          {cameraMode === "tour" && (
            <button
              onClick={switchToFreeMode}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[36px] rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-xl shadow-amber-400/25 transition cursor-pointer"
              title="Move freely around the room & inspect objects in 360°"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Free 360° Roam</span>
            </button>
          )}
        </div>
      </div>

      {/* Right-Side Minimal Vertical Progress Rail (Tour Mode) */}
      <aside
        className={`fixed right-5 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-end gap-3 transition-opacity duration-300 ${
          cameraMode === "tour" ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {SECTIONS.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={item}
              onClick={() => navigateToSection(idx)}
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

      {/* Portfolio Sections (Scrollable in Tour Mode, Fixed Overlay in Free Mode) */}
      <div className={cameraMode === "tour" ? "relative z-10 pointer-events-none" : "fixed inset-0 z-10 pointer-events-none"}>
        {/* 1. HOME */}
        <section
          className={getSectionLayoutClass(
            0,
            "flex flex-col justify-end pb-28 sm:pb-16 px-4 sm:px-8 md:px-16 lg:px-24 bg-gradient-to-t from-[#090d16]/85 via-[#090d16]/30 to-transparent"
          )}
        >
          <div className="max-w-xl p-4 sm:p-0 rounded-2xl bg-[#090e1a]/90 sm:bg-transparent backdrop-blur-xl sm:backdrop-blur-none border border-white/15 sm:border-0 shadow-2xl sm:shadow-none">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0d1424]/95 border border-amber-400/35 text-amber-300 text-[11px] sm:text-xs font-mono tracking-wider mb-3 sm:mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE 3D DEVELOPER STUDIO</span>
            </div>
            <h1 className="text-[clamp(2rem,6vw,4.5rem)] font-extrabold tracking-tight text-white leading-[1.03] [text-wrap:balance] drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
              {RESUME_DATA.name}
            </h1>
            <p className="text-sm sm:text-xl lg:text-2xl text-slate-100 mt-2 sm:mt-3 font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              {RESUME_DATA.role}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-5 sm:mt-7 pointer-events-auto">
              <button
                onClick={() => navigateToSection(1)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 min-h-[40px] rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-400/25 transition cursor-pointer"
              >
                <span>Meet Palanisamy</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => navigateToSection(5)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 min-h-[40px] rounded-full bg-[#090e1a]/95 hover:bg-slate-900 backdrop-blur-xl border border-white/20 text-slate-100 text-xs font-semibold uppercase tracking-wider shadow-lg transition cursor-pointer"
              >
                <span>View Case Studies</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section
          className={getSectionLayoutClass(
            1,
            "flex items-center justify-center md:justify-start px-3 sm:px-6 md:px-16 lg:px-24 pt-24 pb-28 sm:py-20"
          )}
        >
          <div
            className={`max-w-lg w-full max-h-[calc(100dvh-13.5rem)] sm:max-h-[calc(100dvh-8.5rem)] overflow-y-auto p-5 sm:p-7 md:p-8 rounded-2xl bg-[#090e1a]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)] pointer-events-auto transition-all duration-500 ${
              section === "about" ? "opacity-100 translate-y-0" : "opacity-60 translate-y-2"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
                About Me
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                {RESUME_DATA.period}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white mt-2 [text-wrap:balance]">
              {RESUME_DATA.name}
            </h2>
            <p className="text-xs font-mono text-amber-300 mt-1">
              {RESUME_DATA.role} · {RESUME_DATA.company}
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-3.5 sm:mt-4 [text-wrap:pretty]">
              {RESUME_DATA.summary}
            </p>

            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/15">
              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-white/10">
                <p className="text-base sm:text-lg font-bold text-amber-400">3+</p>
                <p className="text-[10px] sm:text-[11px] text-slate-300">Live Platforms</p>
              </div>
              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-white/10">
                <p className="text-base sm:text-lg font-bold text-emerald-400">&lt;60ms</p>
                <p className="text-[10px] sm:text-[11px] text-slate-300">Redis API</p>
              </div>
              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-white/10">
                <p className="text-base sm:text-lg font-bold text-cyan-400">8.3</p>
                <p className="text-[10px] sm:text-[11px] text-slate-300">B.Tech CGPA</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. EXPERIENCE (Displayed live on 34" Curved Ultrawide Monitor + Portrait on Right) */}
        <section className={getSectionLayoutClass(2, "flex items-end justify-center pb-28 sm:pb-4 px-3")}>
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-[calc(100dvw-1.5rem)] px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl sm:rounded-full bg-[#090e1a]/95 backdrop-blur-xl border border-white/15 shadow-2xl text-xs text-slate-200">
            <button
              onClick={() => navigateToSection(1)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Previous section"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] sm:text-xs">
              <span className="text-amber-400 font-semibold">03 / Experience</span>
              <span className="hidden sm:inline"> — Shown on 34&quot; Monitor</span>
            </span>
            <button
              onClick={() => setShowExperienceModal(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/45 text-amber-300 text-[11px] font-semibold transition cursor-pointer"
              title="Open full-screen readable view"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Expand</span>
            </button>
            <button
              onClick={() => navigateToSection(3)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Next section"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 4. SKILLS */}
        <section className={getSectionLayoutClass(3, "flex items-end justify-center pb-28 sm:pb-4 px-3")}>
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 max-w-[calc(100dvw-1.5rem)] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#090e1a]/95 backdrop-blur-xl border border-white/15 shadow-xl text-xs text-slate-200">
            <button
              onClick={() => navigateToSection(2)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Previous section"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] sm:text-xs">
              <span className="text-amber-400 font-semibold">04 / Stack</span>
              <span className="hidden sm:inline"> — Technical Matrix on Display</span>
            </span>
            <button
              onClick={() => navigateToSection(4)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Next section"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 5. EDUCATION */}
        <section className={getSectionLayoutClass(4, "flex items-end justify-center pb-28 sm:pb-4 px-3")}>
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 max-w-[calc(100dvw-1.5rem)] px-3 py-1.5 sm:py-2 rounded-2xl sm:rounded-full bg-[#090e1a]/95 backdrop-blur-xl border border-white/15 shadow-2xl text-xs text-slate-200">
            <button
              onClick={() => navigateToSection(3)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Previous section"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] sm:text-xs hidden sm:inline">
              <span className="text-amber-400 font-semibold">05 / Education</span>
            </span>
            <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-full border border-white/15">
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
                  className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                    bookViewMode === mode.id
                      ? "bg-amber-400 text-slate-950 shadow-sm"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => navigateToSection(5)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Next section"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 6. PROJECTS */}
        <section className={getSectionLayoutClass(5, "flex items-end justify-center pb-28 sm:pb-4 px-3")}>
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 max-w-[calc(100dvw-1.5rem)] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#090e1a]/95 backdrop-blur-xl border border-white/15 shadow-xl text-xs text-slate-200">
            <button
              onClick={() => navigateToSection(4)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Previous section"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] sm:text-xs text-center">
              <span className="text-amber-400 font-semibold">06 / Projects</span>
              <span className="hidden sm:inline"> — Click tabs directly on the 3D laptop</span>
            </span>
            <button
              onClick={() => navigateToSection(6)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Next section"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 7. CONTACT */}
        <section
          className={getSectionLayoutClass(
            6,
            "flex items-center justify-center md:justify-end px-3 sm:px-6 md:px-16 lg:px-24 pt-24 pb-28 sm:py-20"
          )}
        >
          <div
            className={`max-w-md w-full max-h-[calc(100dvh-13.5rem)] sm:max-h-[calc(100dvh-8.5rem)] overflow-y-auto p-5 sm:p-7 md:p-8 rounded-2xl bg-[#090e1a]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)] pointer-events-auto transition-all duration-500 ${
              section === "contact" ? "opacity-100 translate-y-0" : "opacity-60 translate-y-2"
            }`}
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
              Let&apos;s Connect
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5 [text-wrap:balance]">
              Get In Touch
            </h2>
            <p className="text-xs text-slate-300 mt-1 [text-wrap:pretty]">
              Open for Full Stack Engineering, Team Leadership &amp; System Architecture roles.
            </p>

            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-slate-100 mt-5 sm:mt-6">
              <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-slate-900/90 border border-white/10">
                <a href={`tel:${RESUME_DATA.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2.5 sm:gap-3 hover:text-amber-300 transition min-w-0">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">{RESUME_DATA.phone}</span>
                </a>
                <button
                  onClick={() => handleCopy("phone", RESUME_DATA.phone)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer shrink-0"
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-slate-900/90 border border-white/10">
                <a href={`mailto:${RESUME_DATA.email}`} className="flex items-center gap-2.5 sm:gap-3 hover:text-amber-300 transition min-w-0">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">{RESUME_DATA.email}</span>
                </a>
                <button
                  onClick={() => handleCopy("email", RESUME_DATA.email)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer shrink-0"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-900/90 border border-white/10 text-slate-200">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{RESUME_DATA.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5 sm:mt-6">
              <a
                href={RESUME_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-white/10 text-slate-100 text-xs font-semibold transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={RESUME_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 text-xs font-bold transition shadow-lg shadow-amber-400/20"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Expandable Full-Screen Experience Reader Modal (macOS Browser Window) */}
      {showExperienceModal && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-6 md:p-8 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setShowExperienceModal(false)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[88dvh] flex flex-col overflow-hidden rounded-2xl bg-[#090e1a] border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* macOS Browser Top Chrome */}
            <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#161c29] border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowExperienceModal(false)}
                  className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-110 transition cursor-pointer"
                  aria-label="Close experience view"
                />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 max-w-md mx-auto px-3 py-1 rounded-full bg-[#0d121d] border border-white/10 text-[11px] font-mono text-slate-300 text-center truncate">
                🔒 palanisamy.dev/professional-experience
              </div>
              <button
                onClick={() => setShowExperienceModal(false)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition cursor-pointer"
                aria-label="Close experience view"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Portrait Photo Card */}
                <div className="lg:col-span-4 rounded-2xl bg-slate-900/75 border border-white/10 p-3">
                  <div className="overflow-hidden rounded-xl border border-amber-400/25 bg-[#050912]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={RESUME_DATA.experience.portrait}
                      alt={RESUME_DATA.name}
                      className="w-full h-72 sm:h-80 object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 px-1">
                    <p className="text-base font-extrabold text-white">{RESUME_DATA.name}</p>
                    <p className="text-xs font-semibold text-amber-400 mt-0.5">
                      {RESUME_DATA.experience.role}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                      {RESUME_DATA.experience.company} · {RESUME_DATA.experience.location}
                    </p>
                  </div>
                </div>

                {/* Right Column: Experience Details */}
                <div className="lg:col-span-8">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/35 font-semibold">
                    {RESUME_DATA.experience.heading}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
                    {RESUME_DATA.experience.role}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-300 mt-1.5">
                    <span className="text-amber-400 font-semibold">{RESUME_DATA.experience.period}</span>
                    <span className="mx-2 text-slate-600">|</span>
                    <span>
                      {RESUME_DATA.experience.company} &nbsp;|&nbsp; {RESUME_DATA.experience.location}
                    </span>
                  </p>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {RESUME_DATA.experience.bullets.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
