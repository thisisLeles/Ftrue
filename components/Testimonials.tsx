
import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#0a0b1e]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">What Our Clients Are Saying</h2>
          <p className="text-gray-400 mt-2">Real stories from businesses we've helped protect.</p>
        </div>
        <div className="max-w-3xl mx-auto bg-gray-900/50 border border-gray-800 rounded-lg p-8 relative overflow-hidden">
          <svg className="absolute top-0 left-0 w-24 h-24 text-gray-800/50 transform -translate-x-4 -translate-y-4" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M9.333 8h-2.667v-2.667h2.667v2.667zM12 4.027c-1.325 0-2.598 0.52-3.535 1.458-0.938 0.938-1.465 2.21-1.465 3.535v2.667h5.333c0-3.68-2.987-6.667-6.667-6.667zM22.667 8h-2.667v-2.667h2.667v2.667zM25.333 4.027c-1.325 0-2.598 0.52-3.535 1.458-0.938 0.938-1.465 2.21-1.465 3.535v2.667h5.333c0-3.68-2.987-6.667-6.667-6.667zM28 12h-8v8h8v-8zM14.667 12h-8v8h8v-8z"></path><path d="M25.333 22.667c1.473 0 2.667-1.194 2.667-2.667v-5.333h-1.333c-2.94 0-5.333 2.393-5.333 5.333v4h4c1.473 0 2.667-1.194 2.667-2.667v-1.333h-2.667v1.333zM12 22.667c1.473 0 2.667-1.194 2.667-2.667v-5.333h-1.333c-2.94 0-5.333 2.393-5.333 5.333v4h4c1.473 0 2.667-1.194 2.667-2.667v-1.333h-2.667v1.333z"></path>
          </svg>
          <div className="relative z-10">
            <p className="text-xl text-gray-300 italic">
              "Working with ForeignTrue has been a game-changer for our security posture. Their expertise and proactive approach have given us peace of mind in an increasingly threatening digital landscape. Highly recommended!"
            </p>
            <div className="mt-6 flex items-center">
              <img className="h-14 w-14 rounded-full" src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Client avatar" />
              <div className="ml-4">
                <div className="text-lg font-semibold text-white">Jane Doe</div>
                <div className="text-gray-400">CEO, Tech Innovators Inc.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
