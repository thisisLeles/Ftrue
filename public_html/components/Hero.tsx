import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import MatrixRain from './MatrixRain';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#0a0b1e] min-h-screen flex items-center justify-center overflow-hidden">
      <MatrixRain />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Advanced <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ff00c1]">Cybersecurity</span> Solutions
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Fortifying your digital presence with next-generation threat intelligence and defense mechanisms.
          </p>
          <div className="flex justify-center items-center gap-4">
            <Link 
              to="/threat-analyzer" 
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-black bg-[#00f0ff] hover:bg-opacity-90 transition-transform transform hover:scale-105 shadow-lg shadow-cyan-500/20"
            >
              Get Started <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/courses" 
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-white hover:bg-gray-800 transition-colors"
            >
              Explore Courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;