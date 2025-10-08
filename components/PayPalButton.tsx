import React from 'react';
import type { Plan } from '../types';

interface PayPalButtonProps {
  plan: Plan;
}

const PayPalButton: React.FC<PayPalButtonProps> = ({ plan }) => {
  
  const handlePayment = () => {
    // In a real application, this would trigger the PayPal SDK flow.
    // For this simulation, we'll use alerts for user feedback.
    alert('Connecting to payment gateway...');
    setTimeout(() => {
        alert(`Payment successful! You have subscribed to the ${plan.name} for $${plan.price}/mo.`);
    }, 1000);
  };

  return (
    <button 
      onClick={handlePayment}
      className="w-full rounded-lg font-bold transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a0b1e] focus:ring-yellow-400"
      aria-label={`Checkout ${plan.name} with PayPal`}
    >
      <svg className="w-full h-auto" viewBox="0 0 280 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="paypal-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#ffc439' }} />
            <stop offset="100%" style={{ stopColor: '#f6ae01' }} />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="280" height="48" rx="24" ry="24" fill="url(#paypal-grad)" />
        <text x="32" y="30" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="16" fontWeight="bold" fill="#253b80" textAnchor="start">
          Checkout with
        </text>
        <g transform="translate(160, 12) scale(1.2)">
            <path fill="#253b80" d="M12.18,3.31C11,3.31,10.1,4,9.6,5.17a.6.6,0,0,1-.1.15L8,10.74a.43.43,0,0,0,.41.52h3.1a.42.42,0,0,0,.41-.33l1-6.42a.45.45,0,0,0-.45-.5ZM10,8.31a1.2,1.2,0,1,1,1.18-1.2A1.2,1.2,0,0,1,10,8.31Z" />
            <path fill="#179bd7" d="M22.21,11.26,20.67,1.4a.45.45,0,0,0-.45-.4H15.15a.42.42,0,0,0-.41.33L12.55,11.8a.43.43,0,0,0,.41.52h2.81L14.43,18.7a.45.45,0,0,0,.45.5h2.57a.79.79,0,0,0,.76-.52l.1-.64,1-6.42a.45.45,0,0,0-.45-.5H18.6L19,8.74h1.7a.42.42,0,0,0,.41-.33l.21-1.33H22.6a.43.43,0,0,0,.41-.52Z" />
            <path fill="#253b80" d="M37.36,11.53c-1.1,0-2-1-2.43-2.43l-2-10.4a.45.45,0,0,0-.45-.4H27.15a.42.42,0,0,0-.41.33L22.9,11.8a.43.43,0,0,0,.41.52H26.8l-1.3,7.38a.45.45,0,0,0,.45.5h3.1a.42.42,0,0,0,.41-.33L31,11.26h2.23l-1,5.35c-.1.8.3,1,1,1h.3c.7,0,1.1-.3,1.3-1l1.5-8.12a.43.43,0,0,0-.4-.52H33.2a.42.42,0,0,0-.41.33l-.8,4.5c0,.3-.2.4-.4.4s-.4-.1-.4-.4l.7-4.17a.43.43,0,0,0-.4-.52Z" />
            <path fill="#253b80" d="M50.48,11.53c-1.1,0-2-1-2.43-2.43l-2-10.4a.45.45,0,0,0-.45-.4H40.27a.42.42,0,0,0-.41.33L36,11.8a.43.43,0,0,0,.41.52H40l-1.3,7.38a.45.45,0,0,0,.45.5h3.1a.42.42,0,0,0,.41-.33l1.5-8.63h2.23l-1,5.35c-.1.8.3,1,1,1h.3c.7,0,1.1-.3,1.3-1l1.5-8.12a.43.43,0,0,0-.4-.52H46.32a.42.42,0,0,0-.41.33l-.8,4.5c0,.3-.2.4-.4.4s-.4-.1-.4-.4l.7-4.17a.43.43,0,0,0-.4-.52Z" />
            <path fill="#179bd7" d="M60.48,11.8a.43.43,0,0,0,.41-.52L59.35,1.4a.45.45,0,0,0-.45-.4H52.27a.78.78,0,0,0-.76.52L48.8,17.9a.45.45,0,0,0,.45.5h3.4a.42.42,0,0,0,.41-.33l.8-4.75a.43.43,0,0,1,.4-.32h1.73l-1.2,7.12a.45.45,0,0,0,.45.5h3.1a.42.42,0,0,0,.41-.33l2.2-11.7Z" />
            <path fill="#253b80" d="M70.38,3.31c-1.1,0-2,.7-2.4,1.86a.6.6,0,0,1-.1.15L66.38,10.74a.43.43,0,0,0,.41.52h3.1a.42.42,0,0,0,.41-.33l1-6.42a.45.45,0,0,0-.45-.5ZM68.48,8.31a1.2,1.2,0,1,1,1.18-1.2A1.2,1.2,0,0,1,68.48,8.31Z" />
        </g>
      </svg>
    </button>
  );
};

export default PayPalButton;