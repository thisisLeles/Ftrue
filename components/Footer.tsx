
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060714] border-t border-gray-800/50">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link to="/" className="flex items-center">
              <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">Foreign<span className="text-[#00f0ff]">True</span></span>
            </Link>
            <p className="mt-2 text-gray-400 max-w-xs">Your trusted partner in navigating the complexities of the digital world securely.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-white">Resources</h2>
              <ul className="text-gray-400 font-medium">
                <li className="mb-4"><a href="#" className="hover:text-[#00f0ff] transition-colors duration-300">Blog</a></li>
                <li><a href="#" className="hover:text-[#00f0ff] transition-colors duration-300">Case Studies</a></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-white">Follow us</h2>
              <ul className="text-gray-400 font-medium">
                <li className="mb-4"><a href="#" className="hover:text-[#00f0ff] transition-colors duration-300">Github</a></li>
                <li><a href="#" className="hover:text-[#00f0ff] transition-colors duration-300">Discord</a></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-white">Legal</h2>
              <ul className="text-gray-400 font-medium">
                <li className="mb-4"><a href="#" className="hover:text-[#00f0ff] transition-colors duration-300">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#00f0ff] transition-colors duration-300">Terms &amp; Conditions</a></li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 sm:mx-auto border-gray-700 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm sm:text-center text-gray-400">© 2024 <Link to="/" className="hover:underline">ForeignTrue™</Link>. All Rights Reserved.</span>
          <div className="flex mt-4 sm:justify-center sm:mt-0">
            {/* Social Icons can go here */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
