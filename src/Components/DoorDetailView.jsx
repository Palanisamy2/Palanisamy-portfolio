import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Layers, Smartphone, Server } from 'lucide-react';

function DeviceMockup({ project, accentColor }) {
  if (project.mockupType === 'mobile') {
    const { appName, balanceLabel, balanceValue, items } = project.mockupData;
    return (
      <div className="relative mx-auto w-[250px] sm:w-[270px] rounded-[36px] bg-[#0b0b0d] border-[6px] border-[#27272a] p-4 shadow-[0_25px_60px_rgba(0,0,0,0.65)]">
        <div className="mx-auto w-20 h-4 rounded-full bg-black mb-4" />

        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-white">{appName}</span>
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        </div>

        <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 mb-4">
          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
            {balanceLabel}
          </div>
          <div className="text-xl font-bold text-white mt-1">{balanceValue}</div>
        </div>

        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5"
            >
              <div>
                <div className="text-[11px] font-medium text-white">{item.title}</div>
                <div className="text-[10px] text-zinc-400">{item.meta}</div>
              </div>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white/10 text-white">
                {item.amount}
              </span>
            </div>
          ))}
        </div>

        <div className="mx-auto w-24 h-1 rounded-full bg-white/20 mt-5" />
      </div>
    );
  }

  const { header, stats, rows } = project.mockupData;
  return (
    <div className="w-full rounded-2xl bg-[#0b0b0d] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.65)] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.04] border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
        </div>
        <span className="text-[11px] font-mono text-zinc-400 truncate">{header}</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-3 gap-2.5">
          {stats.map((st, i) => (
            <div
              key={i}
              className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-3"
            >
              <div className="text-[10px] font-mono text-zinc-400 uppercase">{st.label}</div>
              <div className="text-base sm:text-lg font-bold text-white mt-0.5">{st.value}</div>
              <div className="text-[10px] text-zinc-500">{st.sub}</div>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {rows.map((row, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
                <span className="text-xs font-medium text-zinc-200">{row.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-zinc-400">{row.status}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-200">
                  {row.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DoorDetailView({ door, onBack }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-[calc(100vh-56px)] bg-[#141416] text-white py-14 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Header */}
        <div className="mb-12 sm:mb-14">
          <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-white">
            {door.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            {door.tagline}
          </p>
        </div>

        {/* Project Showcase Cards */}
        <div className="space-y-8 pb-20">
          {door.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="rounded-3xl bg-[#1c1c1f] border border-white/10 p-6 sm:p-10 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-wider text-zinc-400 uppercase">
                    {project.mockupType === 'mobile' ? (
                      <Smartphone className="w-3.5 h-3.5" style={{ color: door.doorHighlight }} />
                    ) : idx % 2 === 0 ? (
                      <Layers className="w-3.5 h-3.5" style={{ color: door.doorHighlight }} />
                    ) : (
                      <Server className="w-3.5 h-3.5" style={{ color: door.doorHighlight }} />
                    )}
                    <span>{project.badge}</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                      {project.title}
                    </h2>
                    <p className="text-sm font-medium text-zinc-400 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {project.metrics.map((m) => (
                      <span
                        key={m}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-white/[0.06] border border-white/10 px-3 py-1.5 rounded-full"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5"
                          style={{ color: door.doorHighlight }}
                        />
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-zinc-400 bg-black/40 border border-white/[0.07] px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <DeviceMockup project={project} accentColor={door.doorHighlight} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sticky Bottom-Left "Back to the doors" Pill (matches video 00:07-00:10) */}
        <div className="sticky bottom-6 z-40 inline-block">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#27272a]/95 backdrop-blur-md border border-white/15 text-white text-sm font-medium hover:bg-white hover:text-[#141416] transition-all shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to the doors</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
}
