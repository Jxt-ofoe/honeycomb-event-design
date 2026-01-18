
import React, { useState } from 'react';
import { Star, Quote, X, Send, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export default function Testimonials() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
    }, 3000);
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    <div className="bg-warmCream min-h-screen pb-24 relative">
      {/* Header */}
      <section className="pt-24 pb-12 text-center px-4">
        <span className="text-honeyGold font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 block">Client Voices</span>
        <h1 className="font-serif text-4xl md:text-7xl font-bold text-deepCharcoal mb-6">Kind Words</h1>
        <p className="text-deepCharcoal/60 max-w-xl mx-auto italic text-sm md:text-base">
          We take immense pride in making your dreams a reality. Here is what some of our clients have to say about their Honeycomb experience.
        </p>
      </section>

      {/* Testimonials List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 md:p-10 rounded-sm shadow-xl relative flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <div className="w-16 h-16 rounded-full border-4 border-warmCream overflow-hidden shadow-lg">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex space-x-1 mb-4 md:mb-6 mt-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-honeyGold fill-current" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-honeyGold/10 mb-6 group-hover:text-honeyGold/30 transition-colors" />
              <p className="text-deepCharcoal/70 leading-relaxed mb-6 md:mb-8 italic flex-grow text-sm md:text-base text-center">"{t.text}"</p>
              <div className="border-t border-honeyGold/10 pt-6 w-full">
                <h4 className="font-serif text-lg md:text-xl font-bold text-deepCharcoal">{t.name}</h4>
                <span className="text-honeyGold text-[10px] md:text-xs font-bold tracking-widest uppercase mt-1">{t.role}</span>
              </div>
            </div>
          ))}
          {/* Extra Mock Testimonials */}
          {[1, 2, 3].map((i) => (
             <div key={i} className="bg-white p-8 md:p-10 rounded-sm shadow-xl relative flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <div className="w-16 h-16 rounded-full border-4 border-warmCream overflow-hidden shadow-lg">
                  <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="Client" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex space-x-1 mb-4 md:mb-6 mt-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-honeyGold fill-current" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-honeyGold/10 mb-6 group-hover:text-honeyGold/30 transition-colors" />
              <p className="text-deepCharcoal/70 leading-relaxed mb-6 md:mb-8 italic flex-grow text-sm md:text-base text-center">"The furniture quality and prompt setup made our corporate retreat feel like a world-class resort event. Truly professional."</p>
              <div className="border-t border-honeyGold/10 pt-6 w-full">
                <h4 className="font-serif text-lg md:text-xl font-bold text-deepCharcoal">Premium Client {i}</h4>
                <span className="text-honeyGold text-[10px] md:text-xs font-bold tracking-widest uppercase mt-1">Event Partner</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review CTA */}
      <section className="mt-20 md:mt-24 text-center px-4">
        <div className="bg-deepCharcoal text-warmCream max-w-4xl mx-auto p-10 md:p-16 rounded-sm shadow-2xl">
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4 md:mb-6 leading-tight">Have We Designed Your Event?</h2>
          <p className="text-warmCream/60 mb-8 md:mb-10 italic text-sm md:text-base">We would love to hear about your experience with our team.</p>
          <button
            onClick={toggleModal}
            className="inline-block bg-honeyGold text-white px-8 md:px-12 py-4 md:py-5 rounded-sm font-bold tracking-[0.2em] hover:bg-white hover:text-deepCharcoal transition-all duration-300 shadow-lg text-xs md:text-sm"
          >
            LEAVE A REVIEW
          </button>
        </div>
      </section>

      {/* Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-deepCharcoal/80 backdrop-blur-sm"
            onClick={toggleModal}
          ></div>
          <div className="relative bg-white w-full max-w-lg rounded-sm shadow-2xl overflow-hidden animate-fade-in">
            <button 
              onClick={toggleModal}
              className="absolute top-4 right-4 text-deepCharcoal hover:text-honeyGold transition-colors p-2"
              aria-label="Close review modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-6 md:p-10">
              {isSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-floralGreen text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-deepCharcoal mb-4">Thank You!</h3>
                  <p className="text-deepCharcoal/60 text-sm md:text-base">Your review has been submitted and will be processed shortly.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-deepCharcoal mb-2">Share Your Story</h3>
                  <p className="text-deepCharcoal/40 text-xs md:text-sm mb-6 md:mb-8 uppercase tracking-widest font-bold">Your feedback matters</p>
                  
                  <form onSubmit={handleSubmitReview} className="space-y-4 md:space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-3">Your Rating</label>
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            className="focus:outline-none transition-transform hover:scale-110 p-1"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHover(star)}
                            onMouseLeave={() => setHover(0)}
                            aria-label={`Rate ${star} stars`}
                          >
                            <Star 
                              className={`w-6 h-6 md:w-8 md:h-8 ${
                                star <= (hover || rating) 
                                  ? 'text-honeyGold fill-current' 
                                  : 'text-gray-200'
                              } transition-colors`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Full Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Your Name"
                          className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Your Role</label>
                        <input
                          required
                          type="text"
                          placeholder="Bride, CEO, etc."
                          className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-deepCharcoal/40 uppercase mb-2">Your Review</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell others about your experience..."
                        className="w-full bg-warmCream/30 border-b-2 border-honeyGold/10 p-3 focus:outline-none focus:border-honeyGold transition-colors font-medium text-sm resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-honeyGold text-white py-4 rounded-sm font-bold tracking-[0.2em] hover:bg-deepCharcoal transition-all duration-300 shadow-lg flex items-center justify-center space-x-3 text-xs md:text-sm"
                    >
                      <Send className="w-4 h-4" />
                      <span>SUBMIT REVIEW</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
