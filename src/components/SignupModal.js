import React, { useRef, useState } from 'react';
import { XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const SignupModal = () => {
  const modalRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goals: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const closeModal = () => {
    modalRef.current.classList.add('hidden');
    modalRef.current.classList.remove('flex');
    setIsSubmitted(false);
    setFormData({ name: '', email: '', phone: '', goals: '' });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Signup form submitted:', formData);
      setIsLoading(false);
      setIsSubmitted(true);
      
      // Auto close after 3 seconds
      setTimeout(() => {
        closeModal();
      }, 3000);
    }, 1500);
  };

  return (
    <div
      id="signup-modal"
      ref={modalRef}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 hidden items-center justify-center p-4"
      onClick={closeModal}
    >
      <div 
        className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 z-10 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors duration-300"
        >
          <XMarkIcon className="h-5 w-5 text-gray-600" />
        </button>

        <div className="p-8">
          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">🚀</span>
                </div>
                <h2 className="text-2xl font-poppins font-bold text-accent mb-2">
                  Start Your Free Trial
                </h2>
                <p className="text-gray-600">
                  Join 15,000+ members and transform your energy in just 7 days!
                </p>
              </div>

              {/* Benefits */}
              <div className="bg-light-gray rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-accent mb-3">Your 7-Day Trial Includes:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircleIcon className="h-4 w-4 text-primary mr-2" />
                    Unlimited access to all classes
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="h-4 w-4 text-primary mr-2" />
                    One free personal training session
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="h-4 w-4 text-primary mr-2" />
                    Nutrition consultation with expert
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="h-4 w-4 text-primary mr-2" />
                    Access to member-only workshops
                  </li>
                </ul>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Full Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email Address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                </div>
                
                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone Number *"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                </div>
                
                <div>
                  <select
                    name="goals"
                    value={formData.goals}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  >
                    <option value="">What's your main fitness goal? *</option>
                    <option value="weight-loss">Weight Loss</option>
                    <option value="muscle-gain">Muscle Gain</option>
                    <option value="endurance">Improve Endurance</option>
                    <option value="strength">Build Strength</option>
                    <option value="general-fitness">General Fitness</option>
                    <option value="stress-relief">Stress Relief</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    'Claim Your Free Trial'
                  )}
                </button>
              </form>

              {/* Trust Indicators */}
              <div className="mt-6 text-center text-sm text-gray-500">
                <p>🔒 100% secure signup • No hidden fees • Cancel anytime</p>
                <p className="mt-1">⏰ Limited spots available this month!</p>
              </div>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-8">
              <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto mb-6" />
              <h2 className="text-2xl font-poppins font-bold text-accent mb-4">
                Welcome to VitaBoost Fitness!
              </h2>
              <p className="text-gray-600 mb-6">
                Your 7-day free trial is confirmed! Check your email for important next steps 
                and how to book your first class.
              </p>
              <div className="bg-light-gray rounded-xl p-4">
                <h3 className="font-semibold text-accent mb-2">What happens next?</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>📧 Check your email for welcome instructions</li>
                  <li>📱 Download our mobile app</li>
                  <li>🗓️ Book your first class or training session</li>
                  <li>🎯 Meet with a trainer to set your goals</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignupModal;
