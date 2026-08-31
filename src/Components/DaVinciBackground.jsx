import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DaVinciBackground = () => {
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.davinci-rotate', {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      });

      gsap.to('.davinci-parallax', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });
    }, bgRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={bgRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none opacity-40">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 1600 1200"
        className="w-full h-full object-cover text-[#c5a880]/20"
      >
        <defs>
          <pattern id="davinci-dash" patternUnits="userSpaceOnUse" width="8" height="2">
            <rect x="0" y="0" width="4" height="1" fill="currentColor" opacity="0.3"></rect>
          </pattern>
        </defs>

        {/* Parallax Group */}
        <g className="davinci-parallax">
          {/* Main Horizontal & Vertical Alignment Axes */}
          <line x1="0" y1="200" x2="1600" y2="200" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 6" />
          <line x1="0" y1="600" x2="1600" y2="600" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5" />
          <line x1="0" y1="1000" x2="1600" y2="1000" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 6" />
          
          <line x1="320" y1="0" x2="320" y2="1200" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 6" />
          <line x1="800" y1="0" x2="800" y2="1200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          <line x1="1280" y1="0" x2="1280" y2="1200" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 6" />

          {/* Diagonal Golden Ray Vectors */}
          <line x1="0" y1="0" x2="1600" y2="1200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8 8" opacity="0.4" />
          <line x1="1600" y1="0" x2="0" y2="1200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8 8" opacity="0.4" />

          {/* Golden Ratio Squares & Rectangles */}
          <rect x="320" y="200" width="960" height="600" stroke="currentColor" strokeWidth="0.75" />
          <rect x="440" y="275" width="720" height="450" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.6" />
        </g>

        {/* Rotating Concentric Golden Circles */}
        <g className="davinci-rotate origin-center" style={{ transformOrigin: '800px 600px' }}>
          <circle cx="800" cy="600" r="480" stroke="currentColor" strokeWidth="0.75" strokeDasharray="12 6" />
          <circle cx="800" cy="600" r="320" stroke="currentColor" strokeWidth="0.5" strokeDasharray="6 6" />
          <circle cx="800" cy="600" r="160" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="800" cy="600" r="40" stroke="currentColor" strokeWidth="1" />
        </g>

        {/* Top-Right and Bottom-Left Corner Geometries */}
        <circle cx="1600" cy="0" r="400" stroke="currentColor" strokeWidth="0.5" strokeDasharray="6 6" opacity="0.3" />
        <circle cx="0" cy="1200" r="400" stroke="currentColor" strokeWidth="0.5" strokeDasharray="6 6" opacity="0.3" />
      </svg>
    </div>
  );
};

export default DaVinciBackground;
