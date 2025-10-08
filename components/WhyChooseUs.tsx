
import React from 'react';

const NetworkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.792V6.208a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6.208v6.584c0 1.242 1.008 2.25 2.25 2.25h3.75m1.5-9l-3-3m0 0l-3 3m3-3v11.25m6.75-3.75l3 3m0 0l3-3m-3 3V3.75" />
    </svg>
);
const CloudProtectionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
    </svg>
);
const DataProtectionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
    </svg>
);
const SecureLockerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
);

const features = [
    {
        icon: <NetworkIcon />,
        title: "Network Protection",
        description: "Lorem ipsum dolor sit amet cetetur elit sed eiusmod tempor incididunt labore et dolore magna aliqua.",
    },
    {
        icon: <CloudProtectionIcon />,
        title: "Cloud Protection",
        description: "Lorem ipsum dolor sit amet cetetur elit sed eiusmod tempor incididunt labore et dolore magna aliqua.",
    },
    {
        icon: <DataProtectionIcon />,
        title: "Protecting Your Data",
        description: "Lorem ipsum dolor sit amet cetetur elit sed eiusmod tempor incididunt labore et dolore magna aliqua.",
    },
    {
        icon: <SecureLockerIcon />,
        title: "Securing Your Locker",
        description: "Lorem ipsum dolor sit amet cetetur elit sed eiusmod tempor incididunt labore et dolore magna aliqua.",
    }
];

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 flex items-start space-x-4 transition-all duration-300 hover:border-cyan-400/50 hover:bg-gray-900">
        <div className="flex-shrink-0 text-[#00f0ff] bg-gray-800 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </div>
    </div>
);


const WhyChooseUs: React.FC = () => {
    return (
        <section id="why-choose-us" className="py-20 bg-[#060714]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Protecting Your Valuable Data With Confidence</h2>
                    <p className="text-gray-400 mt-2">We provide robust security solutions tailored for your needs.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
