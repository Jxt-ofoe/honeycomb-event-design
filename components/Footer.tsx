
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin, Hexagon } from 'lucide-react';
import { BRAND } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-deepCharcoal text-warmCream py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Hexagon className="w-8 h-8 text-honeyGold fill-honeyGold/10" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight">HONEYCOMB</span>
                <span className="text-[10px] tracking-[0.2em] text-honeyGold">EVENT DESIGN</span>
              </div>
            </Link>
            <p className="text-warmCream/60 text-sm leading-relaxed mb-6 italic">
              "Stylish, Luxurious and Unforgettable Event Design." Since 2011, making memories in Accra and London.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-honeyGold hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-honeyGold hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-honeyGold hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-honeyGold uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/about" className="hover:text-honeyGold transition-colors">Our Story</Link></li>
              <li><Link to="/services" className="hover:text-honeyGold transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-honeyGold transition-colors">Portfolio</Link></li>
              <li><Link to="/testimonials" className="hover:text-honeyGold transition-colors">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-honeyGold transition-colors">Book a Consultation</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-honeyGold uppercase tracking-wider">Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/services" className="hover:text-honeyGold transition-colors">Wedding Design</Link></li>
              <li><Link to="/services" className="hover:text-honeyGold transition-colors">Corporate Events</Link></li>
              <li><Link to="/services" className="hover:text-honeyGold transition-colors">Social Parties</Link></li>
              <li><Link to="/services" className="hover:text-honeyGold transition-colors">Floral Artistry</Link></li>
              <li><Link to="/services" className="hover:text-honeyGold transition-colors">Furniture Rental</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-honeyGold uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-honeyGold shrink-0" />
                <span>{BRAND.location}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-honeyGold shrink-0" />
                <span>{BRAND.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-honeyGold shrink-0" />
                <span>{BRAND.secondaryPhone} (UK)</span>
              </li>
              <li className="flex items-center space-x-3 text-floralGreen font-bold">
                <div className="w-2 h-2 bg-floralGreen rounded-full animate-pulse"></div>
                <span>Open 24 Hours</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-warmCream/10 mt-16 pt-8 text-center text-xs text-warmCream/40 tracking-widest">
          &copy; {new Date().getFullYear()} HONEYCOMB EVENT DESIGN. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
