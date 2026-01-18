
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Send, MessageCircle } from 'lucide-react';
import { BRAND } from '../constants';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    date: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const whatsappUrl = `https://wa.me/${BRAND.phone.replace(/[^0-9]/g, '')}`;

  return (
    <div className="bg-warmCream min-h-screen overflow-x-hidden">
      {/* Header */}
      <section className="pt-20 md:pt-24 pb-8 md:pb-12 text-center px-4">
        <span className="text-honeyGold font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 block">Let's Connect</span>
        <h1 className="font-serif text-4xl md:text-7xl font-bold text-deepCharcoal">Get In Touch</h1>
      </section>

      <section className="py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info & Details */}
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8 text-deepCharcoal border-b border-honeyGold/20 pb-4 inline-block">Contact Details</h2>
              <div className="space-y-8 md:space-y-10">
                <div className="flex items-start space-x-4 md:space-x-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-honeyGold rounded-full flex items-center justify-center text-white shrink-0 shadow-lg">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg md:text-xl font-bold mb-1">Our Location</h4>
                    <p className="text-sm md:text-base text-deepCharcoal/60 leading-relaxed">{BRAND.location}</p>
                    <p className="text-floralGreen font-bold text-[10px] md:text-xs mt-2 flex items-center">
                       <span className="w-2 h-2 bg-floralGreen rounded-full mr-2 animate-pulse"></span>
                       OPEN 24 HOURS
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 md:space-x-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-honeyGold rounded-full flex items-center justify-center text-white shrink-0 shadow-lg">
                    <Phone className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg md:text-xl font-bold mb-1">Phone & WhatsApp</h4>
                    <p className="text-sm md:text-base text-deepCharcoal/60">{BRAND.phone} (Ghana)</p>
                    <p className="text-sm md:text-base text-deepCharcoal/60">{BRAND.secondaryPhone} (London)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 md:space-x-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-honeyGold rounded-full flex items-center justify-center text-white shrink-0 shadow-lg">
                    <Mail className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg md:text-xl font-bold mb-1">Email Us</h4>
                    <p className="text-sm md:text-base text-deepCharcoal/60 break-all">{BRAND.email}</p>
                    <p className="text-sm md:text-base text-deepCharcoal/60 break-all">honeycombeventsgh@gmail.com</p>
                  </div>
                </div>

                <div className="pt-6 md:pt-8">
                  <h4 className="font-serif text-lg md:text-xl font-bold mb-6">Follow Our Work</h4>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a href="#" className="flex items-center space-x-3 bg-white px-5 py-3 rounded-sm border border-honeyGold/20 hover:border-honeyGold transition-colors text-deepCharcoal font-bold text-xs md:text-sm shadow-sm">
                      <Instagram className="w-5 h-5 text-honeyGold" />
                      <span>{BRAND.instagram}</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 bg-white px-5 py-3 rounded-sm border border-honeyGold/20 hover:border-honeyGold transition-colors text-deepCharcoal font-bold text-xs md:text-sm shadow-sm">
                      <Facebook className="w-5 h-5 text-honeyGold" />
                      <span>Honeycomb GH</span>
                    </a>
                  </div>
                </div>

                <div className="pt-6 md:pt-8">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-3 bg-[#25D366] text-white px-8 py-4 rounded-sm font-bold text-sm tracking-widest hover:opacity-90 transition-opacity w-full shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
                    <span>INSTANT WHATSAPP CHAT</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="order-1 lg:order-2 bg-white p-6 md:p-12 shadow-2xl rounded-sm">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-deepCharcoal">Inquiry Form</h2>
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 md:py-20 animate-fade-in">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-floralGreen text-white rounded-full flex items-center justify-center mb-6">
                    <Send className="w-8 h-8 md:w-10 md:h-10" />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-deepCharcoal mb-3 md:mb-4">Message Sent!</h3>
                  <p className="text-sm md:text-base text-deepCharcoal/60">Thank you. Our design team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Full Name</label>
                      <input
                        required
                        type="text"
                        className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 md:p-4 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Email Address</label>
                      <input
                        required
                        type="email"
                        className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 md:p-4 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Event Type</label>
                      <select
                        className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 md:p-4 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm"
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      >
                        <option value="Wedding">Wedding</option>
                        <option value="Corporate Gala">Corporate Gala</option>
                        <option value="Social Party">Social Party</option>
                        <option value="Floral Setup Only">Floral Setup Only</option>
                        <option value="Equipment Rental">Equipment Rental</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Event Date</label>
                      <input
                        required
                        type="date"
                        className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 md:p-4 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Your Message</label>
                    <textarea
                      required
                      rows={3}
                      className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 md:p-4 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm"
                      placeholder="Tell us about your event..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-honeyGold text-white py-4 md:py-5 rounded-sm font-bold text-sm tracking-[0.2em] hover:bg-deepCharcoal transition-all duration-300 shadow-lg"
                  >
                    SEND INQUIRY
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-10 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm overflow-hidden shadow-2xl h-[300px] md:h-[450px] relative border-4 border-honeyGold/5">
            <div className="absolute inset-0 bg-gray-200">
               <img 
                 src="https://picsum.photos/seed/accramap/1200/500" 
                 alt="Map Location" 
                 className="w-full h-full object-cover grayscale"
               />
               <div className="absolute inset-0 bg-honeyGold/20"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-white p-4 md:p-6 rounded-sm shadow-2xl border border-honeyGold text-center max-w-[200px] md:max-w-xs animate-bounce">
                  <MapPin className="w-6 h-6 md:w-10 md:h-10 text-honeyGold mx-auto mb-2 md:mb-4" />
                  <h4 className="font-serif text-sm md:text-lg font-bold">Find Us Here</h4>
                  <p className="text-[10px] md:text-xs text-deepCharcoal/60 mt-2">{BRAND.location}</p>
               </div>
            </div>
            <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 bg-deepCharcoal text-white px-2 py-1 md:px-4 md:py-2 text-[8px] md:text-[10px] uppercase font-bold tracking-widest z-10">
               Adenta - Dodowa Road, Accra
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
