import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About = () => {
  const aboutRef = useRef(null);
  const statsRef = useRef([]);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Text animation
    gsap.fromTo(textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Image parallax effect
    gsap.fromTo(imageRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Stats counter animation
    const stats = [
      { value: 10, suffix: '+' },
      { value: 15000, suffix: '+' },
      { value: 50, suffix: '+' },
      { value: 80, suffix: '+' }
    ];

    stats.forEach((stat, index) => {
      const element = statsRef.current[index];
      if (element) {
        gsap.fromTo(element,
          { innerText: 0 },
          {
            innerText: stat.value,
            duration: 2,
            snap: { innerText: 1 },
            ease: "power2.out",
            scrollTrigger: {
              trigger: aboutRef.current,
              start: "top 60%",
              end: "bottom 40%",
              toggleActions: "play none none reverse"
            },
            onUpdate: function() {
              element.innerText = Math.ceil(this.targets()[0].innerText) + stat.suffix;
            }
          }
        );
      }
    });
  }, []);

  const openSignupModal = () => {
    document.getElementById('signup-modal').classList.remove('hidden');
    document.getElementById('signup-modal').classList.add('flex');
  };

  return (
    <section id="about" ref={aboutRef} className="section-padding bg-accent text-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div ref={textRef}>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">
              Your Energy Journey <span className="text-primary">Starts Here</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 leading-relaxed mb-8">
              <p>
                At VitaBoost Fitness, we energize your routine with state-of-the-art equipment, 
                certified trainers, and a vibrant community. Our mission is to unlock your potential 
                in a motivating environment that pushes you beyond your limits.
              </p>
              
              <p>
                Whether you're just starting your fitness journey or you're a seasoned athlete, 
                our comprehensive programs are designed to boost your energy, strengthen your body, 
                and elevate your confidence. Join thousands who have transformed their lives with us.
              </p>
              
              <p>
                Experience the difference of training in a community that celebrates every victory, 
                supports every challenge, and fuels your motivation to achieve greatness.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div className="text-center">
                <div 
                  ref={el => statsRef.current[0] = el}
                  className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-2"
                >
                  0+
                </div>
                <div className="text-sm text-gray-400">Years of Excellence</div>
              </div>
              
              <div className="text-center">
                <div 
                  ref={el => statsRef.current[1] = el}
                  className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-2"
                >
                  0+
                </div>
                <div className="text-sm text-gray-400">Energized Members</div>
              </div>
              
              <div className="text-center">
                <div 
                  ref={el => statsRef.current[2] = el}
                  className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-2"
                >
                  0+
                </div>
                <div className="text-sm text-gray-400">Weekly Classes</div>
              </div>
              
              <div className="text-center">
                <div 
                  ref={el => statsRef.current[3] = el}
                  className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-2"
                >
                  0+
                </div>
                <div className="text-sm text-gray-400">Expert Trainers</div>
              </div>
            </div>

            <button 
              onClick={openSignupModal}
              className="bg-primary hover:bg-orange-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Join Our Community
            </button>
          </div>

          {/* Right Image */}
          <div ref={imageRef} className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Modern fitness gym interior"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
            </div>

            {/* Achievement Badges */}
            <div className="absolute -top-6 -left-6 bg-white rounded-full p-4 shadow-lg">
              <div className="text-center">
                <div className="text-2xl">🏆</div>
                <div className="text-xs text-accent font-semibold mt-1">Award Winner</div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg">
              <div className="text-center">
                <div className="text-2xl">⭐</div>
                <div className="text-xs text-accent font-semibold mt-1">5-Star Rated</div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-primary rounded-xl p-4 shadow-lg">
              <div className="text-center text-white">
                <div className="text-lg font-bold">4.9</div>
                <div className="text-xs">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
