import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './Components/Navbar';
import PullCord from './Components/PullCord';
import HeroSection from './Components/HeroSection';
import DoorsSection from './Components/DoorsSection';
import DoorDetailView from './Components/DoorDetailView';
import MyStorySection from './Components/MyStorySection';
import ContactFooter from './Components/ContactFooter';
import { DOORS } from './data/portfolioData';

function App() {
  const [activeDoorId, setActiveDoorId] = useState(null);
  const [theme, setTheme] = useState('light');

  const activeDoor = DOORS.find((d) => d.id === activeDoorId) || null;

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenDoor = (doorId) => {
    setActiveDoorId(doorId);
    if (doorId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToDoors = () => {
    setActiveDoorId(null);
    setTimeout(() => {
      const el = document.getElementById('doors');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-500 ${
        theme === 'dark'
          ? 'bg-[#16181c] text-white'
          : 'bg-[#f3f3f1] text-[#141416]'
      }`}
    >
      <Navbar
        activeDoorId={activeDoorId}
        onSelectDoor={handleOpenDoor}
        theme={theme}
      />

      {/* Global Hanging Rope Theme Switcher on Top-Right */}
      <PullCord theme={theme} onToggleTheme={toggleTheme} />

      <AnimatePresence mode="wait">
        {activeDoor ? (
          <DoorDetailView
            key={activeDoor.id}
            door={activeDoor}
            onBack={handleBackToDoors}
          />
        ) : (
          <main key="landing-main">
            <HeroSection theme={theme} />
            <DoorsSection onSelectDoor={handleOpenDoor} />
            <MyStorySection />
          </main>
        )}
      </AnimatePresence>

      <ContactFooter onSelectDoor={handleOpenDoor} />
    </div>
  );
}

export default App;
