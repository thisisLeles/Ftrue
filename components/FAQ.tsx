
import React, { useState } from 'react';

const faqData = [
  {
    question: "What is The Company Culture?",
    answer: "Our culture is built on innovation, collaboration, and a relentless commitment to security. We foster an environment where experts can thrive and continuously learn to stay ahead of emerging threats."
  },
  {
    question: "Which Market Is The Startup Targeting?",
    answer: "We target a wide range of markets, from small and medium-sized businesses to large enterprises across various sectors including finance, healthcare, and technology, who require robust cybersecurity solutions."
  },
  {
    question: "How Do You Ask About Your Business?",
    answer: "We begin with a comprehensive security audit to understand your unique infrastructure, challenges, and business goals. This allows us to tailor a security strategy that provides maximum protection and value."
  },
  {
    question: "What Do ForeignTrue Courses Include?",
    answer: "Our courses cover a spectrum of topics from ethical hacking basics to advanced cloud security and malware analysis. They include hands-on labs, expert instruction, and certification preparation."
  },
];

const FaqItem = ({ faq, isOpen, onClick }: { faq: { question: string, answer: string }, isOpen: boolean, onClick: () => void }) => {
  return (
    <div className="border-b border-gray-800">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-6 focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-white">{faq.question}</span>
        <span>
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#00f0ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          )}
        </span>
      </button>
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className="p-6 pt-0 text-gray-400">
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};


const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#060714]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked Questions</h2>
          <p className="text-gray-400 mt-2">Find answers to common questions about our services and company.</p>
        </div>
        <div className="max-w-3xl mx-auto bg-gray-900/50 border border-gray-800 rounded-lg">
          {faqData.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
