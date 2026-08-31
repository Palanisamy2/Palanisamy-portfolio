import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { SmoothScrollProvider } from './contexts/SmoothScroll';
import DynamicBackgroundStage from './Components/DynamicBackgroundStage';
import ScrollConnectorThread from './Components/ScrollConnectorThread';
import SectionConnector from './Components/SectionConnector';
import CustomCursor from './Components/CustomCursor';
import HeroAboutUnified from './Components/HeroAboutUnified';
import ExperienceLight from './Components/ExperienceLight';
import ProjectsLight from './Components/ProjectsLight';
import EducationLight from './Components/EducationLight';
import SkillsLight from './Components/SkillsLight';
import ContactLight from './Components/ContactLight';
import FooterLight from './Components/FooterLight';

function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <div className="relative min-h-screen text-slate-900 selection:bg-indigo-600 selection:text-white overflow-x-hidden font-sans">
          
          {/* Ambient Background Glow */}
          <DynamicBackgroundStage />

          {/* Continuous Luminous Chapter Rail & Progress Thread */}
          <ScrollConnectorThread />

          {/* Liquid Magnetic Cursor */}
          <CustomCursor />

          {/* Main Storytelling Sections */}
          <main className="relative z-10">
            {/* 01 & 02 // HERO LANDING & ABOUT WITH SMOOTH SCROLL FLIPPING CARD */}
            <HeroAboutUnified />

            {/* Connecting Bridge: About ──▶ Experience */}
            <SectionConnector from="02 ABOUT" to="03 EXPERIENCE" />

            {/* 03 // Work Experience (Palanisamy in Navy Suit & Executive Briefcase) */}
            <ExperienceLight />

            {/* Connecting Bridge: Experience ──▶ Projects */}
            <SectionConnector from="03 EXPERIENCE" to="04 PROJECTS" />

            {/* 04 // Flagship Projects (Palanisamy Typing Code on Laptop at Workspace Desk) */}
            <ProjectsLight />

            {/* Connecting Bridge: Projects ──▶ Education */}
            <SectionConnector from="04 PROJECTS" to="05 EDUCATION" />

            {/* 05 // Education & Credentials (Palanisamy Reading & Turning Open Book) */}
            <EducationLight />

            {/* Connecting Bridge: Education ──▶ Arsenal */}
            <SectionConnector from="05 EDUCATION" to="06 ARSENAL" />

            {/* 06 // Distributed Technical Arsenal */}
            <SkillsLight />

            {/* Connecting Bridge: Arsenal ──▶ Contact */}
            <SectionConnector from="06 ARSENAL" to="07 CONTACT" />

            {/* 07 // Direct Dispatch (Palanisamy with Smartphone Ready to Connect) */}
            <ContactLight />
          </main>

          {/* Modern Footer */}
          <FooterLight />

        </div>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}

export default App;
