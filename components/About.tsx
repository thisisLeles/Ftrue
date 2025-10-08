
import React, { useState } from 'react';
import { CheckIcon } from './icons/CheckIcon';

const About: React.FC = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <section id="about" className="py-20 bg-[#0a0b1e]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl shadow-cyan-500/10">
              {/* Placeholder Image */}
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80&blur=20"
                alt="Loading video placeholder of a circuit board"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isVideoLoaded ? 'opacity-0' : 'opacity-100'}`}
              />
              {/* Video */}
              <video
                autoPlay
                loop
                muted
                playsInline
                onLoadedData={() => setIsVideoLoaded(true)}
                className={`w-full h-full object-cover transition-opacity duration-500 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
                aria-label="Promotional video for Foreign True showing a digital globe and circuitry."
              >
                <source src="/Foreign_True.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute -bottom-4 -right-4 bg-gray-900/80 backdrop-blur-sm p-4 rounded-lg border border-gray-800 z-10">
                <h4 className="font-bold text-white text-lg">10+ Years of Experience</h4>
                <p className="text-sm text-gray-400">Protecting digital frontiers.</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose ForeignTrue?</h2>
            <p className="text-gray-300 mb-6">
              We are a team of dedicated cybersecurity experts committed to providing innovative and robust security solutions. Our mission is to safeguard your digital assets against the ever-evolving landscape of cyber threats.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckIcon className="h-6 w-6 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                <span><span className="font-semibold text-white">Expert Team:</span> Certified professionals with extensive experience in the cybersecurity field.</span>
              </li>
              <li className="flex items-start">
                <CheckIcon className="h-6 w-6 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                <span><span className="font-semibold text-white">Proactive Approach:</span> We focus on preventing threats before they can impact your business.</span>
              </li>
              <li className="flex items-start">
                <CheckIcon className="h-6 w-6 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                <span><span className="font-semibold text-white">Tailored Solutions:</span> Customized security strategies that align with your specific business needs.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
