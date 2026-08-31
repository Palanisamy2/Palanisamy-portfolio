import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle2, Star, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';
import palanisamyBook from './assert/image/palanisamy_book.jpg';

const EducationLight = () => {
  const educations = [
    {
      degree: "B.Tech — Information Technology",
      institution: "R P Sarathy Institute of Technology (RPSIT)",
      board: "Anna University, Chennai",
      timeline: "2021 – 2025",
      score: "81.7% Aggregate",
      location: "Salem, Tamil Nadu",
      highlights: [
        "Specialized in Full Stack Web Architecture, Relational Databases, and Cloud Computing",
        "Lead technical projects across Next.js, Node.js, and distributed database models",
        "Active member of the departmental technical symposium & hackathon teams",
      ],
      current: true,
    },
    {
      degree: "Higher Secondary Certificate (HSC // 12th)",
      institution: "SRV Matric Higher Secondary School",
      board: "Tamil Nadu State Board",
      timeline: "2020 – 2021",
      score: "87.64%",
      location: "Salem, Tamil Nadu",
      highlights: [
        "Major subjects: Mathematics, Physics, Chemistry, and Computer Science",
        "Strong foundation in algorithmic logic and mathematical problem solving",
      ],
      current: false,
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC // 10th)",
      institution: "SRV Matric Higher Secondary School",
      board: "Tamil Nadu State Board",
      timeline: "2018 – 2019",
      score: "88.0%",
      location: "Salem, Tamil Nadu",
      highlights: [
        "Graduated with Distinction in Science and Mathematics",
        "Participated in regional science exhibitions and coding foundations",
      ],
      current: false,
    },
  ];

  const certifications = [
    { title: "Full Stack Web Development", issuer: "Nutz Technovation & Open Source Platforms", year: "2024" },
    { title: "Database Systems & SQL Optimization", issuer: "Relational Architecture Mastery", year: "2023" },
    { title: "UI/UX Design Ergonomics & Figma", issuer: "Design System Fundamentals", year: "2023" },
  ];

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full py-28 md:py-36 overflow-hidden z-10 border-t border-slate-200/80 px-6 md:px-16 xl:px-24 select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-indigo-600 uppercase">
                05 // EDUCATION & ACADEMIC BACKGROUND
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
              Academic Journey & <br />
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Technical Qualifications
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base font-sans text-slate-600 leading-relaxed">
            A solid computer science foundation paired with continuous self-driven mastery of distributed systems, server architecture, and full-stack software development.
          </p>
        </div>

        {/* ACADEMIC SPOTLIGHT (HOLDING & SWIPING OPEN BOOK) */}
        <div className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-md border-2 border-white flex-shrink-0 bg-slate-100">
              <img
                src={palanisamyBook}
                alt="Palanisamy reading and swiping open book"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-mono font-semibold mb-2">
                <BookOpen size={12} />
                <span>CONTINUOUS ACADEMIC RIGOR // ANNA UNIVERSITY</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">
                Continuous Computer Science & Systems Mastery
              </h3>
              <p className="text-xs sm:text-sm font-sans text-slate-600 max-w-xl mt-1">
                Combining formal academic discipline from Anna University with active daily software architecture, database index tuning, and distributed systems engineering.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
              <span className="text-lg font-display font-bold text-indigo-600 block">81.7%</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase">B.Tech IT</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
              <span className="text-lg font-display font-bold text-slate-900 block">87.6%</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase">HSC 12th</span>
            </div>
          </div>
        </div>

        {/* TIMELINE OF ACADEMIC INSTITUTIONS */}
        <div className="space-y-8 mb-16">
          {educations.map((edu, idx) => (
            <TiltCard key={idx} tiltStrength={2}>
              <div className="bg-white/95 rounded-3xl p-8 md:p-10 border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-indigo-300 transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mt-1 flex-shrink-0">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                          {edu.degree}
                        </h3>
                        {edu.current && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono font-bold">
                            FINAL YEAR
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-sans font-semibold text-indigo-600">
                        {edu.institution}
                      </p>
                      <span className="text-xs font-mono text-slate-500">
                        Board / University: {edu.board}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-mono font-bold">
                      {edu.score}
                    </span>
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                      <Calendar size={12} className="text-indigo-600" />
                      {edu.timeline}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="pt-6 space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold block mb-2">
                    KEY ACHIEVEMENTS & FOCUS:
                  </span>
                  {edu.highlights.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-slate-600">
                      <CheckCircle2 size={15} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* CERTIFICATIONS & SPECIALIZATIONS */}
        <div className="bg-gradient-to-r from-indigo-50/70 via-white to-blue-50/70 rounded-3xl p-8 border border-indigo-100 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Award size={20} className="text-indigo-600" />
            <h3 className="text-lg font-display font-bold text-slate-900">
              Verified Certifications & Technical Continuous Learning
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, cIdx) => (
              <div key={cIdx} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-indigo-600 font-bold block mb-1">
                    CERTIFICATE // {cert.year}
                  </span>
                  <h4 className="text-sm font-display font-bold text-slate-900 mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-sans text-slate-500">
                    {cert.issuer}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 font-medium">
                  <CheckCircle2 size={12} />
                  <span>VERIFIED PROFICIENCY</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.section>
  );
};

export default EducationLight;
