import React from 'react';
import { Facebook, Instagram, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 px-6 py-12 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Tagline */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-purple-600">KeenKeeper</h2>
            <p className="text-gray-600">Keep your friendships close and your connections stronger.</p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/ishfak.mahbub.samin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://www.instagram.com/icepiper._.77/z"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://github.com/samin-77"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="flex items-center justify-center md:justify-start">
            <p className="text-gray-500 text-sm">
              © 2025 KeenKeeper. All rights reserved.
            </p>
          </div>
          
          {/* Legal Links */}
          <div className="flex items-center justify-center md:justify-end space-x-6">
            <a href="#" className="text-gray-500 hover:text-gray-700 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-700 text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-700 text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
// Footer component
