import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StarIcon } from '@heroicons/react/24/solid';

const Testimonials = () => {
  const testimonialsRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Testimonials animation on scroll
    gsap.fromTo(cardsRef.current,
      { y: 50, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: testimonialsRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Manager",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b789?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      quote: "VitaBoost completely transformed my energy levels! The HIIT classes are incredible and the trainers genuinely care about your progress. I've never felt more motivated in my life!",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Software Developer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      quote: "As someone who sits at a desk all day, I needed something to boost my energy. The personalized coaching and group challenges keep me accountable and excited to work out!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Entrepreneur",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      quote: "The 7-day free trial convinced me immediately. The variety of classes, supportive community, and results speak for themselves. This place is pure energy!",
      rating: 5
    },
    {
      name: "David Thompson",
      role: "Teacher",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      quote: "I've tried many gyms, but VitaBoost's energy is unmatched. The strength training programs helped me build muscle while the yoga sessions keep me centered. Perfect balance!",
      rating: 5
    }
  ];

  return (
    <section ref={testimonialsRef} className="section-padding bg-light-gray">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-accent mb-4">
            What Our <span className="text-primary">Members Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of energized members who have transformed their lives with VitaBoost Fitness. 
            Their success stories speak louder than words.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative"
            >
              {/* Quote Mark */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-primary to-orange-400 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">"</span>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                ))}
                <span className="ml-2 text-sm text-gray-500">({testimonial.rating}.0)</span>
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-accent">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-poppins font-bold text-primary mb-2">4.9★</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-poppins font-bold text-primary mb-2">2,500+</div>
              <div className="text-sm text-gray-600">5-Star Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-poppins font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-gray-600">Member Retention</div>
            </div>
            <div>
              <div className="text-3xl font-poppins font-bold text-primary mb-2">15K+</div>
              <div className="text-sm text-gray-600">Happy Members</div>
            </div>
          </div>
        </div>

        {/* Video Testimonials CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary to-orange-400 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-poppins font-bold mb-4">
              See More Success Stories
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Watch video testimonials from our members and see their incredible transformations
            </p>
            <button 
              onClick={() => {
                document.getElementById('video-modal').classList.remove('hidden');
                document.getElementById('video-modal').classList.add('flex');
              }}
              className="bg-white text-primary hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Watch Success Stories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
