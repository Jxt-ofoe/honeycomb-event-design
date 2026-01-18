
import React from 'react';
import { Sparkles, Award, Globe, Heart } from 'lucide-react';
import { BRAND } from '../constants';

const About: React.FC = () => {
  return (
    <div className="bg-warmCream overflow-x-hidden">
      {/* Page Header */}
      <section className="pt-20 md:pt-24 pb-10 md:pb-12 text-center px-4">
        <span className="text-honeyGold font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 block">Crafting Excellence</span>
        <h1 className="font-serif text-4xl md:text-7xl font-bold text-deepCharcoal">Our Story</h1>
      </section>

      {/* Vision Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="px-4">
              <div className="relative">
                <img
                  src="https://picsum.photos/seed/aboutmain/800/800"
                  alt="Founder with Floral Decor"
                  className="rounded-sm shadow-2xl relative z-10 w-full"
                />
                <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-24 h-24 md:w-32 md:h-32 border-4 border-honeyGold z-0"></div>
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-full h-full bg-honeyGold/5 -z-10"></div>
              </div>
            </div>
            <div className="pt-8 md:pt-0">
              <h2 className="font-serif text-2xl md:text-4xl font-bold text-deepCharcoal mb-6 md:mb-8 leading-tight">Established Excellence since {BRAND.since}</h2>
              <p className="text-deepCharcoal/70 leading-relaxed mb-4 md:mb-6 text-base md:text-lg">
                Honeycomb Event Design was born out of a passion for beauty and a commitment to perfection. What started as a small floral design studio in Accra has grown into a leading premium event planning and decor firm.
              </p>
              <p className="text-deepCharcoal/70 leading-relaxed mb-8 text-base">
                For over a decade, we have curated unforgettable atmospheres for weddings, corporate galas, and social events across Ghana and internationally in London.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10 md:mt-12">
                <div className="border-l-2 border-honeyGold/30 pl-4">
                  <h4 className="font-serif text-lg md:text-xl font-bold text-honeyGold mb-2">Our Mission</h4>
                  <p className="text-sm text-deepCharcoal/60 italic">"To transform ordinary spaces into extraordinary realms through creative floral design and luxury decor."</p>
                </div>
                <div className="border-l-2 border-honeyGold/30 pl-4">
                  <h4 className="font-serif text-lg md:text-xl font-bold text-honeyGold mb-2">Our Vision</h4>
                  <p className="text-sm text-deepCharcoal/60 italic">"To be the global benchmark for luxury event design, representing African creative excellence on the world stage."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-deepCharcoal mb-12 md:mb-16">The Core of Honeycomb</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: <Sparkles className="w-8 h-8 md:w-10 md:h-10" />, title: 'Unmatched Creativity', text: 'We don\'t follow trends, we set them. Every design is a bespoke work of art.' },
              { icon: <Award className="w-8 h-8 md:w-10 md:h-10" />, title: 'Premium Quality', text: 'From imported silks to the freshest blooms, we use only the finest materials.' },
              { icon: <Globe className="w-8 h-8 md:w-10 md:h-10" />, title: 'Global Reach', text: 'Based in Accra with a vibrant presence in London, bringing world-class standards home.' },
              { icon: <Heart className="w-8 h-8 md:w-10 md:h-10" />, title: 'Client First', text: 'Your peace of mind is our priority. We manage every detail so you can enjoy the moment.' }
            ].map((value, idx) => (
              <div key={idx} className="p-6 md:p-8 border border-honeyGold/10 hover:border-honeyGold/40 transition-all rounded-sm group hover:shadow-xl bg-warmCream/10 flex flex-col items-center">
                <div className="text-honeyGold mb-5 group-hover:scale-110 transition-transform">{value.icon}</div>
                <h3 className="font-serif text-lg md:text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-deepCharcoal/60 text-sm leading-relaxed max-w-[250px]">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Director */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-deepCharcoal rounded-sm overflow-hidden flex flex-col lg:flex-row shadow-2xl">
            <div className="lg:w-1/2 aspect-square md:aspect-video lg:aspect-auto">
              <img
                src="https://picsum.photos/seed/founder/1000/1000"
                alt="Creative Director"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <div className="lg:w-1/2 p-8 md:p-12 lg:p-20 flex flex-col justify-center">
              <span className="text-honeyGold font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4 md:mb-6">Leadership</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">A Visionary Heart</h2>
              <p className="text-warmCream/60 text-base md:text-lg leading-relaxed mb-8 italic">
                "Design is not just what it looks like, it's what it feels like. At Honeycomb, we don't just decorate rooms; we decorate memories."
              </p>
              <div className="border-l-4 border-honeyGold pl-6">
                <span className="text-white font-bold tracking-widest text-lg md:text-xl block uppercase">Creative Director</span>
                <span className="text-honeyGold font-medium tracking-widest text-[10px] md:text-sm uppercase">Founder of Honeycomb</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
