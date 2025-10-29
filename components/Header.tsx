import React, { useState } from 'react';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-eburon-black/80 backdrop-blur-sm">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center space-x-2">
            <Logo />
            <span className="text-xl font-bold text-white">Eburon</span>
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#tech" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors">Technology</a>
            <a href="#features" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors">Features</a>
            <a href="#demo" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors">Demo</a>
            <a href="#team" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors">Team</a>
          </nav>
          <div className="hidden md:flex">
            <button className="bg-eburon-cyan text-eburon-black font-bold py-2 px-6 rounded-lg hover:bg-eburon-cyan-dark transition-colors duration-300">
              Get Started
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-4">
              <a href="#tech" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors" onClick={() => setIsOpen(false)}>Technology</a>
              <a href="#features" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors" onClick={() => setIsOpen(false)}>Features</a>
              <a href="#demo" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors" onClick={() => setIsOpen(false)}>Demo</a>
              <a href="#team" className="text-eburon-gray-light hover:text-eburon-cyan transition-colors" onClick={() => setIsOpen(false)}>Team</a>
              <button className="bg-eburon-cyan text-eburon-black font-bold py-2 px-6 rounded-lg hover:bg-eburon-cyan-dark transition-colors duration-300">
                Get Started
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;