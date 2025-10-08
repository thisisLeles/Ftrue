
import React from 'react';
import type { Plan } from '../types';
import { CheckIcon } from './icons/CheckIcon';

const plans: Plan[] = [
  {
    name: 'Starter',
    price: '49',
    pricePeriod: '/mo',
    description: 'Ideal for individuals and small teams getting started with security.',
    features: ['Basic Threat Scan', 'Email Support', 'Monthly Security Report', 'Vulnerability Assessment'],
    isFeatured: false,
  },
  {
    name: 'Professional',
    price: '99',
    pricePeriod: '/mo',
    description: 'For businesses that require comprehensive, real-time protection.',
    features: ['Advanced Threat Intelligence', '24/7 Priority Support', 'Real-time Alerts', 'Secure Code Review', 'Cloud Security Monitoring'],
    isFeatured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored solutions for large organizations with specific security needs.',
    features: ['Dedicated Security Team', 'Custom Solution Engineering', 'Compliance Auditing', 'Incident Response Retainer', 'Full Infrastructure Pentesting'],
    isFeatured: false,
  },
];

const PricingCard: React.FC<{ plan: Plan }> = ({ plan }) => {
    const cardClasses = plan.isFeatured 
        ? "bg-gray-900/50 border-2 border-[#00f0ff] shadow-2xl shadow-cyan-500/20" 
        : "bg-gray-900/50 border border-gray-800";
    const buttonClasses = plan.isFeatured
        ? "bg-[#00f0ff] text-black hover:bg-opacity-90"
        : "bg-gray-700 text-white hover:bg-gray-600";
  
    return (
        <div className={`rounded-lg p-8 flex flex-col transform hover:scale-105 transition-transform duration-300 ${cardClasses}`}>
            <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
            <div className="my-4">
                {plan.price !== 'Custom' ? (
                    <>
                        <span className="text-5xl font-extrabold text-white">${plan.price}</span>
                        <span className="text-gray-400">{plan.pricePeriod}</span>
                    </>
                ) : (
                    <span className="text-5xl font-extrabold text-white">Custom</span>
                )}
            </div>
            <p className="text-gray-400 mb-6 h-12">{plan.description}</p>
            <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-[#00f0ff] mr-2 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                    </li>
                ))}
            </ul>
            <a href="#" className={`w-full mt-auto text-center py-3 px-6 rounded-lg font-semibold transition-colors ${buttonClasses}`}>
                {plan.price === 'Custom' ? 'Contact Sales' : 'Choose Plan'}
            </a>
        </div>
    );
};


const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-[#060714]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Flexible Pricing Plans</h2>
          <p className="text-gray-400 mt-2">Choose the right plan for your security needs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;