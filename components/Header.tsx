
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon } from 'lucide-react';
import { BRAND } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 bg-warmCream/90 backdrop-blur-md border-b border-honeyGold/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="text-honeyGold shrink-0">
              <Hexagon className="w-6 h-6 md:w-8 md:h-8 fill-honeyGold/10" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-2xl font-bold text-deepCharcoal leading-tight">
                HONEYCOMB
              </span>
              <span className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-honeyGold font-bold">
                Event Design
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs lg:text-sm font-semibold tracking-wider transition-colors hover:text-honeyGold ${
                  isActive(link.path) ? 'text-honeyGold border-b-2 border-honeyGold' : 'text-deepCharcoal'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              to="/contact"
              className="bg-honeyGold text-white px-4 lg:px-6 py-2 rounded-sm text-xs lg:text-sm font-bold tracking-widest hover:bg-deepCharcoal transition-colors duration-300"
            >
              BOOK NOW
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-deepCharcoal hover:text-honeyGold transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-warmCream border-b border-honeyGold/20 absolute w-full shadow-2xl">
          <div className="px-4 pt-2 pb-8 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 text-sm font-bold tracking-[0.2em] transition-colors border-b border-honeyGold/5 last:border-none ${
                  isActive(link.path) ? 'text-honeyGold bg-honeyGold/5' : 'text-deepCharcoal'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-honeyGold text-white text-center py-4 rounded-sm font-bold tracking-[0.2em] mt-6 text-sm"
            >
              BOOK CONSULTATION
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
