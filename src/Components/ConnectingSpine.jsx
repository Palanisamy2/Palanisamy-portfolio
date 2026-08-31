import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ConnectingSpine = () => {
  const spineRef = useRef(null);
  const glowLineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Glow line progress tied to total page scroll
      gsap.to(glowLineRef.current, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
      });
    }, spineRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={spineRef}
      className="fixed left-8 xl:left-16 top-0 bottom-0 w-[1px] pointer-events-none z-20 hidden md:block select-none"
    >
      {/* Background Dim Guide Line */}
      <div className="absolute inset-0 bg-white/[0.06]" />

      {/* Illuminated Golden Scroll Tracker Line */}
      <div
        ref={glowLineRef}
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#c5a880] via-[#eae7e0] to-[#c5a880] origin-top transform-gpu scale-y-0 shadow-[0_0_8px_rgba(197,168,128,0.5)]"
      />
    </div>
  );
};

export default ConnectingSpine;
