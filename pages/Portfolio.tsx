
import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import { PORTFOLIO } from '../constants';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['All', 'Weddings', 'Corporate', 'Social', 'Floral', 'Rentals'];
  const filteredItems = filter === 'All' ? PORTFOLIO : PORTFOLIO.filter(item => item.category === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-12 text-center px-4 bg-warmCream">
        <span className="text-honeyGold font-bold uppercase tracking-[0.4em] text-xs mb-4 block">Visual Journey</span>
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-deepCharcoal mb-8">Portfolio</h1>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all duration-300 ${
                filter === cat
                  ? 'bg-honeyGold text-white shadow-lg'
                  : 'bg-white text-deepCharcoal border border-honeyGold/20 hover:border-honeyGold'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="relative group cursor-pointer overflow-hidden rounded-sm break-inside-avoid"
                onClick={() => setSelectedImage(item.image)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-deepCharcoal/0 group-hover:bg-deepCharcoal/60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="text-center p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <span className="text-honeyGold text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">{item.category}</span>
                    <h3 className="text-white font-serif text-2xl font-bold mb-4">{item.title}</h3>
                    <div className="w-10 h-10 border border-white/50 rounded-full flex items-center justify-center mx-auto">
                      <Search className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-deepCharcoal/40 italic">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Fullscreen Viewer */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-deepCharcoal flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-8 right-8 text-white hover:text-honeyGold transition-colors"
          >
            <X className="w-10 h-10" />
          </button>
          <img
            src={selectedImage}
            alt="Expanded view"
            className="max-w-full max-h-[90vh] object-contain shadow-2xl animate-fade-in"
          />
        </div>
      )}
    </div>
  );
};

export default Portfolio;
