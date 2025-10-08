
import React from 'react';
import type { Service } from '../types';

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#00f0ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 0118 0c.03-.162.05-.325.07-.487a12.02 12.02 0 00-1.782-9.998z" />
  </svg>
);
const CodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#00f0ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);
const CloudIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#00f0ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
);

const services: Service[] = [
  {
    icon: <ShieldIcon />,
    title: 'Threat Intelligence',
    description: 'Proactive threat detection and analysis to stay ahead of malicious actors and protect your assets.',
  },
  {
    icon: <CodeIcon />,
    title: 'Secure Code Review',
    description: 'In-depth analysis of your codebase to identify and remediate vulnerabilities before they are exploited.',
  },
  {
    icon: <CloudIcon />,
    title: 'Cloud Security',
    description: 'Comprehensive security solutions for your cloud infrastructure, ensuring data integrity and compliance.',
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 transform hover:-translate-y-2 transition-transform duration-300">
    <div className="mb-4">{service.icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
    <p className="text-gray-400">{service.description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-[#060714]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Core Services</h2>
          <p className="text-gray-400 mt-2">Providing a complete suite of cybersecurity solutions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
