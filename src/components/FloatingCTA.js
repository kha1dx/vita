import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { RocketLaunchIcon } from '@heroicons/react/24/outline';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ctaRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show the floating CTA after scrolling past the hero section
      setIsVisible(scrollPosition > windowHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isVisible && ctaRef.current) {
      gsap.fromTo(ctaRef.current,
        { y: 100, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
    }
  }, [isVisible]);

  const openSignupModal = () => {
    document.getElementById('signup-modal').classList.remove('hidden');
    document.getElementById('signup-modal').classList.add('flex');
  };

  if (!isVisible) return null;

  return (
    <div
      ref={ctaRef}
      className="fixed bottom-6 right-6 z-40"
    >
      <button
        onClick={openSignupModal}
        className="bg-gradient-to-r from-primary to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white font-bold py-4 px-6 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center space-x-2 animate-pulse-slow"
      >
        <RocketLaunchIcon className="h-6 w-6" />
        <span className="hidden sm:inline">Start Free Trial</span>
        <span className="sm:hidden">Trial</span>
      </button>

      {/* Animated Ring */}
      <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-20"></div>
    </div>
  );
};

export default FloatingCTA;
