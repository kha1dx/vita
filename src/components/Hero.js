import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { PlayIcon } from '@heroicons/react/24/solid';

const Hero = () => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);
  const buttonsRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Animate headline with split text effect
    tl.fromTo(headlineRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
    .fromTo(subheadlineRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(buttonsRef.current.children,
      { y: 20, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.2, ease: "back.out(1.7)" },
      "-=0.3"
    )
    .fromTo(imageRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=1"
    );
  }, []);

  const openVideoModal = () => {
    document.getElementById('video-modal').classList.remove('hidden');
    document.getElementById('video-modal').classList.add('flex');
  };

  const openSignupModal = () => {
    document.getElementById('signup-modal').classList.remove('hidden');
    document.getElementById('signup-modal').classList.add('flex');
  };

  return (
    <section 
      id="home" 
      ref={heroRef} 
      className="min-h-screen bg-gradient-to-br from-white via-light-gray to-white flex items-center pt-20"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 
              ref={headlineRef}
              className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold text-accent leading-tight mb-6"
            >
              Boost Your Energy with{' '}
              <span className="text-primary bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
                VitaBoost Fitness
              </span>
            </h1>
            
            <p 
              ref={subheadlineRef}
              className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed"
            >
              High-intensity workouts, expert coaching, and a community to fuel your motivation. 
              Start your <span className="font-semibold text-primary">7-day free trial</span> today!
            </p>

            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={openSignupModal}
                className="btn-primary text-lg px-10 py-4"
              >
                Start Free Trial
              </button>
              
              <button 
                onClick={openVideoModal}
                className="btn-secondary text-lg px-10 py-4 flex items-center justify-center gap-2"
              >
                <PlayIcon className="h-5 w-5" />
                Watch Intro Video
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <span>4.9/5 Rating</span>
              </div>
              <div>15,000+ Happy Members</div>
              <div>10+ Years Experience</div>
            </div>
          </div>

          {/* Right Image */}
          <div ref={imageRef} className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Energetic fitness training"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-poppins font-bold text-primary">50+</div>
                <div className="text-sm text-gray-600">Weekly Classes</div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-poppins font-bold text-primary">80+</div>
                <div className="text-sm text-gray-600">Expert Trainers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
