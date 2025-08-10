import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

const CTA = () => {
  const ctaRef = useRef(null);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // CTA animation on scroll
    gsap.fromTo(ctaRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Pulse animation for urgency
    gsap.to(".pulse-element", {
      scale: 1.05,
      duration: 2,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '' });
    }, 3000);
  };

  return (
    <section id="contact" ref={ctaRef} className="section-padding bg-gradient-to-r from-primary to-orange-400">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Urgency Indicator */}
          <div className="flex items-center justify-center mb-6">
            <ClockIcon className="h-6 w-6 mr-2" />
            <span className="text-lg font-semibold">Limited Time Offer</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl md:text-5xl font-poppins font-bold mb-6 leading-tight">
            Ready to Boost Your Fitness?
            <br />
            <span className="pulse-element inline-block">Get Your 7-Day Free Trial Now!</span>
          </h2>

          <p className="text-xl mb-8 opacity-90">
            Join 15,000+ members who transformed their energy and achieved their fitness goals. 
            No commitments, no hidden fees - just pure energy and results!
          </p>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="flex items-center justify-center">
              <CheckCircleIcon className="h-6 w-6 mr-2" />
              <span>Access to All Classes</span>
            </div>
            <div className="flex items-center justify-center">
              <CheckCircleIcon className="h-6 w-6 mr-2" />
              <span>Personal Trainer Session</span>
            </div>
            <div className="flex items-center justify-center">
              <CheckCircleIcon className="h-6 w-6 mr-2" />
              <span>Nutrition Consultation</span>
            </div>
          </div>

          {/* Form */}
          {!isSubmitted ? (
            <form ref={formRef} onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 rounded-lg text-accent text-lg focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 rounded-lg text-accent text-lg focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 rounded-lg text-accent text-lg focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-primary hover:bg-gray-50 font-bold py-4 px-8 rounded-lg text-xl transition-all duration-300 transform hover:scale-105 shadow-lg mb-4"
              >
                Start My Free Trial
              </button>

              <div className="text-sm opacity-80">
                <p>🔒 No spam, unsubscribe at any time</p>
                <p className="mt-1">⚡ Limited spots available - Act now!</p>
              </div>
            </form>
          ) : (
            <div className="max-w-md mx-auto bg-white/20 backdrop-blur-sm rounded-2xl p-8">
              <CheckCircleIcon className="h-16 w-16 mx-auto mb-4 text-green-300" />
              <h3 className="text-2xl font-bold mb-2">Welcome to VitaBoost!</h3>
              <p className="text-lg">
                Your free trial is confirmed! Check your email for next steps.
              </p>
            </div>
          )}

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center opacity-80">
            <div>
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm">Support</div>
            </div>
            <div>
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm">Satisfaction</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0</div>
              <div className="text-sm">Hidden Fees</div>
            </div>
            <div>
              <div className="text-2xl font-bold">7 Days</div>
              <div className="text-sm">Free Trial</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
