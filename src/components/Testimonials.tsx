import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 : 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS_DATA[activeIndex];

  return (
    <section
      id="testimonials"
      className="py-24 bg-slate-950 text-white relative overflow-hidden text-left"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-cyber-yellow" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-yellow font-bold">
              07 // CLIENT ATTESTATIONS
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Client Testimonials
          </h2>
          <p className="text-slate-400 font-sans text-sm max-w-xl mx-auto">
            Reviews from technical engineering products, VP directors, and technical leads indicating quality delivery.
          </p>
        </div>

        {/* Carousel container */}
        <div className="relative mt-8 min-h-[340px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full relative rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md p-6 sm:p-10 flex flex-col justify-between hover:border-slate-700/50 transition-colors shadow-xl"
            >
              {/* Massive ambient decorative quotes */}
              <div className="absolute top-6 right-8 text-cyber-cyan/10 pointer-events-none">
                <Quote size={80} strokeWidth={1} />
              </div>

              <div className="space-y-6">
                
                {/* Visual Rating Indicator */}
                <div className="flex gap-1">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-cyber-yellow fill-cyber-yellow/80 shadow-neon-yellow" />
                  ))}
                </div>

                {/* Feedback quote */}
                <blockquote className="font-sans text-sm sm:text-base leading-relaxed text-slate-300 font-light italic">
                  &ldquo;{activeTestimonial.feedback}&rdquo;
                </blockquote>

                {/* Identity line */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <div className="relative w-12 h-12 rounded-full border border-slate-800 p-0.5 overflow-hidden">
                    <img
                      src={activeTestimonial.avatar}
                      alt={activeTestimonial.name}
                      className="w-full h-full object-cover rounded-full grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-sm text-white">
                      {activeTestimonial.name}
                    </h4>
                    <span className="block font-mono text-[9px] text-cyber-cyan uppercase tracking-wider">
                      {activeTestimonial.role} @ {activeTestimonial.company}
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Custom Actions */}
        <div className="flex items-center justify-between mt-8">
          
          {/* Slider indicators */}
          <div className="flex gap-1.5">
            {TESTIMONIALS_DATA.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setActiveIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? 'w-8 bg-cyber-cyan shadow-neon-cyan' : 'bg-slate-850 hover:bg-slate-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Nav buttons */}
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-cyber-cyan/35 hover:shadow-neon-cyan/10 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-cyber-cyan/35 hover:shadow-neon-cyan/10 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
