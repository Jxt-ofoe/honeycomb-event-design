
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Quote, MapPin, Sparkles } from 'lucide-react';
import { SERVICES, TESTIMONIALS, BRAND } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center bg-deepCharcoal overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/luxuryhero/1920/1080"
            alt="Luxury Event Setup"
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deepCharcoal via-deepCharcoal/30 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto py-20">
          <div className="mb-4 md:mb-6 inline-flex items-center space-x-2 text-honeyGold border border-honeyGold/30 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/5 backdrop-blur-sm animate-fade-in">
            <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">Premier Event Design Since 2011</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-7xl lg:text-8xl text-warmCream font-bold mb-6 md:mb-8 leading-[1.2] md:leading-[1.1]">
            Stylish, <span className="text-honeyGold italic">Luxurious</span> & <br className="hidden sm:block" />
            Unforgettable Events
          </h1>
          <p className="text-warmCream/80 text-base md:text-xl max-w-2xl mx-auto mb-8 md:mb-10 font-light leading-relaxed">
            Crafting world-class experiences from the heart of Accra to the streets of London. We turn your vision into a floral masterpiece.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-honeyGold text-white px-8 py-4 md:px-10 md:py-5 rounded-sm font-bold text-sm tracking-[0.2em] hover:bg-white hover:text-deepCharcoal transition-all duration-300 shadow-xl text-center"
            >
              BOOK CONSULTATION
            </Link>
            <Link
              to="/portfolio"
              className="w-full sm:w-auto border border-warmCream/30 text-warmCream px-8 py-4 md:px-10 md:py-5 rounded-sm font-bold text-sm tracking-[0.2em] hover:bg-warmCream hover:text-deepCharcoal transition-all duration-300 backdrop-blur-sm text-center"
            >
              VIEW PORTFOLIO
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce text-warmCream/40">
          <span className="text-[8px] md:text-[10px] uppercase tracking-widest mb-2">Scroll Down</span>
          <div className="w-[1px] h-6 md:h-10 bg-honeyGold"></div>
        </div>
      </section>

      {/* Feature Section / Brand Vision */}
      <section className="py-16 md:py-24 bg-warmCream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
                <img
                  src="https://picsum.photos/seed/vision/800/1000"
                  alt="Floral Decor Close-up"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 md:-bottom-10 md:-right-10 bg-honeyGold p-6 md:p-12 shadow-2xl">
                <span className="font-serif text-3xl md:text-5xl font-bold text-white block">13+</span>
                <span className="text-white text-[10px] md:text-xs font-bold tracking-widest uppercase mt-1 md:mt-2 block">Years Excellence</span>
              </div>
            </div>
            <div className="pt-10 lg:pt-0">
              <span className="text-honeyGold font-bold uppercase tracking-[0.3em] text-xs md:text-sm block mb-4 md:mb-6">Our Philosophy</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-deepCharcoal mb-6 md:mb-8 leading-tight">
                Designing Moments That Last A Lifetime
              </h2>
              <p className="text-deepCharcoal/70 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                At Honeycomb Event Design, we believe every event should tell a unique story. From the selection of premium furniture to the arrangement of exotic florals, our team of experts meticulously crafts every detail to ensure your celebration is an unforgettable experience.
              </p>
              <ul className="space-y-4 md:space-y-6 mb-8 md:mb-10">
                <li className="flex items-center space-x-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-honeyGold/10 flex items-center justify-center text-honeyGold shrink-0">
                    <Star className="w-4 h-4 md:w-5 md:h-5 fill-current" />
                  </div>
                  <span className="font-bold text-deepCharcoal tracking-wide text-sm md:text-base">Award-Winning Decor Standards</span>
                </li>
                <li className="flex items-center space-x-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-honeyGold/10 flex items-center justify-center text-honeyGold shrink-0">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5 fill-current" />
                  </div>
                  <span className="font-bold text-deepCharcoal tracking-wide text-sm md:text-base">Global Presence in Accra & London</span>
                </li>
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center space-x-3 text-honeyGold font-bold tracking-widest group text-sm"
              >
                <span>DISCOVER MORE</span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-honeyGold font-bold uppercase tracking-[0.3em] text-xs md:text-sm block mb-3 md:mb-4">What We Do</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-deepCharcoal">Exquisite Services</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden mb-5 md:mb-6 relative shadow-lg">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-deepCharcoal/20 group-hover:bg-honeyGold/40 transition-colors duration-500"></div>
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-bold mb-2 md:mb-3 text-deepCharcoal">{service.title}</h3>
                <p className="text-deepCharcoal/60 text-sm mb-4 leading-relaxed">{service.description}</p>
                <Link to="/services" className="text-honeyGold text-xs font-bold tracking-widest inline-flex items-center space-x-2">
                  <span>LEARN MORE</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12 md:mt-16 text-center">
            <Link
              to="/services"
              className="inline-block bg-deepCharcoal text-white px-8 py-4 rounded-sm font-bold text-sm tracking-widest hover:bg-honeyGold transition-colors w-full sm:w-auto"
            >
              EXPLORE ALL SERVICES
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 md:py-24 bg-honeyGold/5 relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Quote className="w-10 h-10 md:w-16 md:h-16 text-honeyGold/20 mx-auto mb-6 md:mb-10" />
          <div className="relative overflow-hidden">
            <div className="transition-all duration-500">
              <h2 className="font-serif text-xl md:text-4xl italic text-deepCharcoal mb-8 leading-relaxed px-2">
                "{TESTIMONIALS[0].text}"
              </h2>
              <div className="flex flex-col items-center">
                <img
                  src={TESTIMONIALS[0].image}
                  alt={TESTIMONIALS[0].name}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full mb-3 md:mb-4 border-2 border-honeyGold object-cover"
                />
                <span className="font-bold text-deepCharcoal tracking-widest uppercase text-xs md:text-sm">{TESTIMONIALS[0].name}</span>
                <span className="text-honeyGold text-[10px] md:text-xs font-medium tracking-widest mt-1 uppercase">{TESTIMONIALS[0].role}</span>
              </div>
            </div>
          </div>
          <div className="mt-10 md:mt-12">
            <Link to="/testimonials" className="text-honeyGold font-bold tracking-widest border-b border-honeyGold/30 pb-1 text-xs md:text-sm">
              READ ALL CLIENT STORIES
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-deepCharcoal relative overflow-hidden px-4">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/cta-bg/1920/600" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-6xl font-bold text-white mb-6 md:mb-8 leading-tight">
            Ready to <span className="text-honeyGold italic">Elevate</span> <br className="sm:hidden" /> Your Event?
          </h2>
          <p className="text-warmCream/60 max-w-2xl mx-auto mb-8 md:mb-12 text-sm md:text-lg">
            Whether it's a grand wedding or an intimate corporate launch, our design team is ready to bring luxury to your venue.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-honeyGold text-white px-10 py-4 md:px-12 md:py-5 rounded-sm font-bold text-sm tracking-[0.2em] hover:bg-white hover:text-deepCharcoal transition-all duration-300 w-full sm:w-auto"
          >
            GET A CUSTOM QUOTE
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
