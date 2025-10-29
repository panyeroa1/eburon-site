import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-eburon-gray-dark border-t border-eburon-gray-medium">
      <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <Logo width={24} height={24} />
            <span className="text-lg font-semibold text-white">Eburon</span>
          </div>
          <div className="flex space-x-6 text-eburon-gray-light">
            <a href="#tech" className="hover:text-eburon-cyan">Technology</a>
            <a href="#features" className="hover:text-eburon-cyan">Features</a>
            <a href="#team" className="hover:text-eburon-cyan">Team</a>
            <a href="#" className="hover:text-eburon-cyan">Privacy Policy</a>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-eburon-gray-medium">
          <p>&copy; {new Date().getFullYear()} Eburon. All rights reserved. Rooted in Belgium. Built for the World.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
