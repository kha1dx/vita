import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  BoltIcon, 
  FireIcon, 
  HeartIcon, 
  UserGroupIcon,
  TrophyIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';

const Services = () => {
  const servicesRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Cards animation on scroll
    gsap.fromTo(cardsRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: servicesRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const services = [
    {
      icon: BoltIcon,
      title: "HIIT Classes",
      description: "High-intensity interval training to maximize calorie burn and boost your metabolism in minimal time.",
      features: ["45-min sessions", "Max calorie burn", "Beginner to advanced"]
    },
    {
      icon: FireIcon,
      title: "Strength Training",
      description: "Build lean muscle and increase your strength with our progressive resistance training programs.",
      features: ["Progressive overload", "Form coaching", "Strength gains"]
    },
    {
      icon: HeartIcon,
      title: "Yoga Sessions",
      description: "Improve flexibility, balance, and mental wellness with our energizing yoga and mindfulness classes.",
      features: ["Stress relief", "Flexibility", "Mind-body connection"]
    },
    {
      icon: UserGroupIcon,
      title: "Personal Coaching",
      description: "One-on-one sessions tailored to your goals with certified trainers who care about your success.",
      features: ["Personalized plans", "1-on-1 attention", "Goal-focused"]
    },
    {
      icon: TrophyIcon,
      title: "Cardio Workouts",
      description: "Heart-pumping cardio sessions designed to improve endurance and cardiovascular health.",
      features: ["Heart health", "Endurance boost", "Fat burning"]
    },
    {
      icon: RocketLaunchIcon,
      title: "Group Challenges",
      description: "Join our community challenges and competitions to stay motivated and achieve more together.",
      features: ["Team motivation", "Friendly competition", "Achievement rewards"]
    }
  ];

  const openSignupModal = () => {
    document.getElementById('signup-modal').classList.remove('hidden');
    document.getElementById('signup-modal').classList.add('flex');
  };

  return (
    <section id="services" ref={servicesRef} className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-accent mb-4">
            Our High-Energy <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transform your fitness journey with our comprehensive range of energy-boosting programs 
            designed to fit every fitness level and goal.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                ref={el => cardsRef.current[index] = el}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-orange-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-poppins font-bold text-accent mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-500">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button className="text-primary font-semibold hover:text-orange-600 transition-colors duration-300 group-hover:underline">
                    Learn More →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary to-orange-400 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-poppins font-bold mb-4">
              Ready to Experience All Our Services?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Start your 7-day free trial and get access to all classes, personal coaching, and more!
            </p>
            <button 
              onClick={openSignupModal}
              className="bg-white text-primary hover:bg-gray-50 font-semibold py-4 px-10 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
            >
              Explore All Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
