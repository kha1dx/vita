import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    // Footer animation on scroll
    gsap.fromTo(footerRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          end: "bottom 10%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="bg-accent text-white py-16">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-orange-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">VB</span>
              </div>
              <span className="text-2xl font-poppins font-bold">VitaBoost Fitness</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Energize your fitness journey with high-intensity workouts, expert coaching, 
              and a supportive community. Transform your energy, transform your life.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors duration-300">
                <span className="text-white font-bold">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors duration-300">
                <span className="text-white font-bold">t</span>
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors duration-300">
                <span className="text-white font-bold">i</span>
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors duration-300">
                <span className="text-white font-bold">y</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-poppins font-bold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  Contact
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors duration-300">
                  Membership Plans
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-poppins font-bold mb-4 text-primary">Contact Info</h3>
            <div className="space-y-3">
              <div className="text-gray-300">
                <div className="font-semibold">Address:</div>
                <div>123 Energy Street</div>
                <div>Fitness City, FC 12345</div>
              </div>
              <div className="text-gray-300">
                <div className="font-semibold">Phone:</div>
                <div>(555) 123-VITA</div>
              </div>
              <div className="text-gray-300">
                <div className="font-semibold">Email:</div>
                <div>hello@vitaboostfitness.com</div>
              </div>
              <div className="text-gray-300">
                <div className="font-semibold">Hours:</div>
                <div>Mon-Fri: 5AM - 11PM</div>
                <div>Sat-Sun: 6AM - 10PM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 VitaBoost Fitness. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
