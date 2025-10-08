
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = "block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 hover:text-white md:hover:bg-transparent md:border-0 md:hover:text-[#00f0ff] md:p-0 transition-colors duration-300";
  const activeLinkClasses = "text-white bg-[#00f0ff] md:bg-transparent md:text-[#00f0ff]";
  
  return (
    <nav className="bg-[#0a0b1e]/80 backdrop-blur-sm border-b border-gray-800/50 fixed w-full z-20 top-0 start-0">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">Foreign<span className="text-[#00f0ff]">True</span></span>
        </Link>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <Link to="/login" className="text-white hover:bg-[#00f0ff] hover:text-black focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center transition-all duration-300 mr-2 border border-white hover:border-[#00f0ff]">Login</Link>
            <Link to="/register" className="text-black bg-[#00f0ff] hover:bg-opacity-80 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center transition-all duration-300">Register</Link>
            <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600" aria-controls="navbar-sticky" aria-expanded={isOpen}>
              <span className="sr-only">Open main menu</span>
              <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
              </svg>
          </button>
        </div>
        <div className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'}`} id="navbar-sticky">
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-700 rounded-lg bg-gray-800 md:bg-transparent md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
            <li>
              <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`} end>Home</NavLink>
            </li>
            <li>
              <NavLink to="/subscriptions" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Subscriptions</NavLink>
            </li>
            <li>
              <NavLink to="/courses" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Courses</NavLink>
            </li>
            <li>
              <NavLink to="/threat-analyzer" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Threat Analyzer</NavLink>
            </li>
            <li>
              <NavLink to="/playground" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Playground</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
