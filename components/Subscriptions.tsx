import React from 'react';
import type { Plan } from '../types';
import { CheckIcon } from './icons/CheckIcon';
import PayPalButton from './PayPalButton';
import ApplePayButton from './ApplePayButton';

const subscriptionPlans: Plan[] = [
  {
    name: 'Essential Monitoring',
    price: '4.99',
    pricePeriod: '/mo',
    description: 'Affordable, entry-level monitoring for your primary digital identity.',
    features: [
      'Single Email Address Monitoring',
      'Monthly Dark Web Scan Report',
      'Basic Security Breach Alerts',
      'Community Forum Access',
    ],
    isFeatured: false,
  },
  {
    name: 'Basic Protection Plan',
    price: '9.99',
    pricePeriod: '/mo',
    description: 'Essential protection for your digital identity against common threats.',
    features: [
      'Daily Identity Lookup (email, phone, name)',
      'Web & Dark Web Monitoring',
      'AI Pro Personal Threat Analyzer',
      'Monthly Security Report',
      'Email & Forum Support',
    ],
    isFeatured: false,
  },
  {
    name: 'Advanced Protection Plan',
    price: '29.99',
    pricePeriod: '/mo',
    description: 'Comprehensive, real-time security for proactive and complete peace of mind.',
    features: [
      'Everything in Basic Protection',
      'Real-time Personal Information Tracking',
      '24/7 Dark Web Breach Alerts',
      'Local Network Monitoring',
      'Dedicated VPN Service',
      'Full Access to Courses Library',
      'Priority 24/7 Support',
    ],
    isFeatured: true,
  },
  {
    name: 'Enterprise Security Suite',
    price: 'Custom',
    pricePeriod: '',
    description: 'Fully-tailored, comprehensive security solutions for large organizations.',
    features: [
      'Everything in Advanced Protection',
      'Dedicated Security Account Manager',
      'Custom Solution Engineering',
      'Employee Security Training & Phishing Sims',
      'Full Infrastructure Penetration Testing',
      'Compliance & Audit Reporting (SOC 2, ISO)',
    ],
    isFeatured: false,
  },
];

const SubscriptionCard: React.FC<{ plan: Plan }> = ({ plan }) => {
    const cardClasses = plan.isFeatured 
        ? "bg-gray-900/50 border-2 border-[#00f0ff] shadow-2xl shadow-cyan-500/20 relative" 
        : "bg-gray-900/50 border border-gray-800";
  
    return (
        <div className={`rounded-lg p-8 flex flex-col transform hover:scale-105 transition-transform duration-300 ${cardClasses}`}>
            {plan.isFeatured && (
              <div className="absolute top-0 right-4 -mt-4 bg-[#00f0ff] text-black text-xs font-bold uppercase px-3 py-1 rounded-full">
                Most Popular
              </div>
            )}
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
                    <li key={index} className="flex items-start">
                        <CheckIcon className="h-5 w-5 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                    </li>
                ))}
            </ul>
            <div className="mt-auto">
              {plan.price === 'Custom' ? (
                <a href="#" className="w-full mt-auto block text-center py-3 px-6 rounded-lg font-semibold transition-colors bg-gray-700 text-white hover:bg-gray-600">
                    Contact Sales
                </a>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2">
                  <PayPalButton plan={plan} />
                  <ApplePayButton plan={plan} />
                </div>
              )}
            </div>
        </div>
    );
};

const Subscriptions: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#0a0b1e]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Our Subscription Plans</h1>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Choose the level of protection that's right for you. From essential monitoring to comprehensive security and education.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto items-stretch">
          {subscriptionPlans.map((plan, index) => (
            <SubscriptionCard key={index} plan={plan} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;