import React, { useState } from 'react';
import { Search, Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+919358950967</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:harshsaini0967@gmail.com">
                <span>
                  harshsaini0967@gmail.com
                </span>
                  </a>
              </div>
            </div>
            <div className="hidden md:block">
              <span className="text-yellow-300">Premium Properties • Exceptional Service</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              LUXE HOMES
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300 relative group">
              BUY
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-500 to-yellow-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300 relative group">
              RENT
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-500 to-yellow-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300">
              ABOUT
            </a>
            <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300">
              CONTACT
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Post Property
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-blue-900 hover:text-yellow-600 transition-colors duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300">
                BUY
              </a>
              <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300">
                RENT
              </a>
              <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300">
                SELL
              </a>
              <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300">
                ABOUT
              </a>
              <a href="#" className="text-blue-900 hover:text-yellow-600 font-semibold transition-colors duration-300">
                CONTACT
              </a>
              <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-lg w-fit">
                Post Property
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;