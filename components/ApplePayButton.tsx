import React from 'react';
import type { Plan } from '../types';

interface ApplePayButtonProps {
  plan: Plan;
}

const ApplePayButton: React.FC<ApplePayButtonProps> = ({ plan }) => {
  
  const handlePayment = () => {
    // Simulate Apple Pay flow
    alert('Initializing Apple Pay...');
    setTimeout(() => {
        alert(`Payment successful with Apple Pay! You have subscribed to the ${plan.name} for $${plan.price}/mo.`);
    }, 1000);
  };

  const buttonClasses = plan.isFeatured
    ? "bg-white text-black hover:bg-gray-200"
    : "bg-black text-white hover:bg-gray-800";

  return (
    <button 
      onClick={handlePayment}
      className={`w-full py-3 px-6 rounded-lg font-bold transition-colors flex items-center justify-center ${buttonClasses}`}
      aria-label={`Subscribe to ${plan.name} with Apple Pay`}
    >
      <svg className="h-6 w-auto" role="img" viewBox="0 0 128 52" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <title>Apple Pay</title>
        <path d="M37.59 21.32c0-3.3-2.33-5.74-5.87-5.74-3.55 0-5.83 2.44-5.83 5.74 0 3.33 2.32 5.74 5.9 5.74 3.54 0 5.8-2.4 5.8-5.74zm-9.35 0c0-1.92 1.2-3.3 3.48-3.3s3.45 1.38 3.45 3.3-1.18 3.3-3.48 3.3-3.45-1.4-3.45-3.3zM53.1 26.17c-2.2 0-3.8-1.5-3.8-3.75s1.6-3.75 3.8-3.75c1.15 0 2.05.4 2.7.92l1.9-2.3c-1.2-.9-2.8-1.5-4.6-1.5-3.5 0-6.17 2.4-6.17 6.6s2.67 6.6 6.17 6.6c1.8 0 3.4-.6 4.6-1.5l-1.9-2.3c-.65.5-1.55.9-2.7.9zm13.19-7.5h-4.4v14.6h4.4V18.67zm8.4 14.6h4.4V18.67h-4.4v14.6zm13.84-14.65c-3.5 0-6.2 2.6-6.2 6.5s2.7 6.5 6.2 6.5c1.9 0 3.5-.7 4.7-1.8l-1.8-2.5c-.8.7-1.7 1.2-2.9 1.2-1.9 0-3.2-1.3-3.2-3.4h7.9c.1-3.6-2.5-6.5-5.4-6.5zm-2.5 4.6c.1-1.6 1.2-2.7 2.6-2.7s2.5 1.1 2.5 2.7h-5.1zM103.5 26.17c-2.2 0-3.8-1.5-3.8-3.75s1.6-3.75 3.8-3.75c1.15 0 2.05.4 2.7.92l1.9-2.3c-1.2-.9-2.8-1.5-4.6-1.5-3.5 0-6.17 2.4-6.17 6.6s2.67 6.6 6.17 6.6c1.8 0 3.4-.6 4.6-1.5l-1.9-2.3c-.65.5-1.55.9-2.7.9z" />
        <path d="M19.34 16.43a5.52 5.52 0 0 1 3.1-5.17 6.2 6.2 0 0 0-4.6-1.8c-2.2 0-4.5 1.2-5.7 3.2-2.9 4.9.9 12.2 5.1 12.2a5.7 5.7 0 0 0 5.6-3.2 1.1 1.1 0 0 0-.2-1.2 1 1 0 0 0-1.2-.2c-1.7 1.1-3.4 1.7-5 1-2-.9-3-2.9-2.3-5.3a6.5 6.5 0 0 1 4.2-4.5z" />
        <path d="M15.84 8.23a3.8 3.8 0 0 0-2-3.5 3.6 3.6 0 0 0-3.4.1 4 4 0 0 0-1.8 3.2 3.5 3.5 0 0 0 2 3.4 3.6 3.6 0 0 0 3.4-.1 4 4 0 0 0 1.8-3.1z" />
      </svg>
    </button>
  );
};

export default ApplePayButton;