
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="bg-warmCream overflow-x-hidden">
      {/* Header */}
      <section className="pt-20 md:pt-24 pb-10 md:pb-12 text-center px-4">
        <span className="text-honeyGold font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 block">Our Expertise</span>
        <h1 className="font-serif text-4xl md:text-7xl font-bold text-deepCharcoal">Exquisite Services</h1>
      </section>

      {/* Main Services Grid */}
      <section className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 md:gap-24">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 md:gap-12 lg:gap-20`}
              >
                <div className="lg:w-1/2 w-full">
                  <div className="aspect-[16/10] overflow-hidden rounded-sm group relative shadow-xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-honeyGold text-white px-3 py-1 text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase">
                      {service.category}
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 w-full px-2">
                  <h2 className="font-serif text-2xl md:text-4xl font-bold text-deepCharcoal mb-4 md:mb-6">{service.title}</h2>
                  <p className="text-deepCharcoal/70 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                    {service.description} We provide full-service management, ensuring that every detail aligns with your luxury standards.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-10">
                    {[
                      'Custom Floral Concepts',
                      'Full Event Setup',
                      'Premium Rentals',
                      'On-site Management',
                      'Catering Support',
                      'Venue Styling'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center space-x-3 text-sm font-medium text-deepCharcoal/80">
                        <Check className="w-4 h-4 text-honeyGold shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center space-x-4 bg-deepCharcoal text-white px-8 py-4 rounded-sm font-bold text-sm tracking-widest hover:bg-honeyGold transition-colors group w-full sm:w-auto"
                  >
                    <span>INQUIRE NOW</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rentals Showcase */}
      <section className="py-16 md:py-24 bg-deepCharcoal text-warmCream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 md:mb-6">Rental Inventory</h2>
            <p className="text-warmCream/60 max-w-2xl mx-auto italic text-sm md:text-base">
              Explore our exclusive inventory of premium furniture and decor available for your next celebration.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: 'Chiavari Chairs', img: 'https://picsum.photos/seed/chair/400/500' },
              { name: 'Banquet Tables', img: 'https://picsum.photos/seed/table/400/500' },
              { name: 'Luxury Tents', img: 'https://picsum.photos/seed/tent/400/500' },
              { name: 'Premium Drapery', img: 'https://picsum.photos/seed/drape/400/500' },
              { name: 'Stage & Lighting', img: 'https://picsum.photos/seed/light/400/500' },
              { name: 'Fine China', img: 'https://picsum.photos/seed/silver/400/500' },
              { name: 'Centerpieces', img: 'https://picsum.photos/seed/center/400/500' },
              { name: 'Themed Props', img: 'https://picsum.photos/seed/prop/400/500' }
            ].map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-3 md:mb-4 relative rounded-sm">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-honeyGold/0 group-hover:bg-honeyGold/20 transition-colors"></div>
                </div>
                <h4 className="font-serif text-sm md:text-lg font-bold text-center group-hover:text-honeyGold transition-colors tracking-wide">{item.name}</h4>
              </div>
            ))}
          </div>
          <div className="mt-12 md:mt-16 text-center">
            <Link to="/contact" className="inline-block border border-honeyGold text-honeyGold px-6 md:px-10 py-4 rounded-sm font-bold text-xs md:text-sm tracking-widest hover:bg-honeyGold hover:text-white transition-all w-full sm:w-auto">
              DOWNLOAD RENTAL CATALOG
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
