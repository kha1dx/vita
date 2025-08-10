import React, { useEffect, useRef } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const VideoModal = () => {
  const modalRef = useRef(null);

  const closeModal = () => {
    modalRef.current.classList.add('hidden');
    modalRef.current.classList.remove('flex');
    
    // Stop video when modal closes
    const iframe = modalRef.current.querySelector('iframe');
    if (iframe) {
      iframe.src = iframe.src;
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <div
      id="video-modal"
      ref={modalRef}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 hidden items-center justify-center p-4"
      onClick={closeModal}
    >
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 transition-colors duration-300"
        >
          <XMarkIcon className="h-6 w-6 text-gray-600" />
        </button>

        {/* Video Content */}
        <div className="aspect-video">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="VitaBoost Fitness Introduction"
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Video Info */}
        <div className="p-6">
          <h3 className="text-2xl font-poppins font-bold text-accent mb-2">
            Welcome to VitaBoost Fitness
          </h3>
          <p className="text-gray-600 mb-4">
            Discover how our high-energy fitness programs can transform your life. 
            See real member transformations and learn about our unique approach to fitness.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => {
                closeModal();
                document.getElementById('signup-modal').classList.remove('hidden');
                document.getElementById('signup-modal').classList.add('flex');
              }}
              className="btn-primary flex-1"
            >
              Start Your Free Trial
            </button>
            <button 
              onClick={closeModal}
              className="btn-secondary flex-1"
            >
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
