import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  badge: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Everything can be done within the app in 1-2 minutes. Unlike most financial institutions, fyno.dev is built on software-first principles.",
    author: "Karri Saarinen",
    role: "Founder",
    company: "Linear",
    badge: "Linear",
    avatar: "👤"
  },
  {
    quote: "Speed is a feature, especially in finance. fyno.dev gives us the velocity we need to scale our global infrastructure without the friction of legacy banking.",
    author: "Guillermo Rauch",
    role: "Founder",
    company: "Vercel",
    badge: "Vercel",
    avatar: "👤"
  },
  {
    quote: "The intentionality behind fyno.dev's design reflects how we think about tools at Notion. It’s not just a bank; it’s a foundational layer for our company’s operations.",
    author: "Ivan Zhao",
    role: "Founder",
    company: "Notion",
    badge: "Notion",
    avatar: "👤"
  },
  {
    quote: "Financial visibility is the difference between guessing and knowing. fyno.dev provides the real-time data that empowers our team to make decisive moves.",
    author: "Eric Glyman",
    role: "Founder",
    company: "Ramp",
    badge: "Ramp",
    avatar: "👤"
  },
  {
    quote: "Collaborative growth requires a financial partner that understands the pace of software. fyno.dev is built for the way modern teams actually work together.",
    author: "Dylan Field",
    role: "Founder",
    company: "Figma",
    badge: "Figma",
    avatar: "👤"
  },
  {
    quote: "Building internal leverage starts with automating the mundane. fyno.dev removes the manual overhead of capital management, letting us focus on building.",
    author: "David Hsu",
    role: "Founder",
    company: "Retool",
    badge: "Retool",
    avatar: "👤"
  },
  {
    quote: "The visibility we gained across accounts gave us confidence to move faster. It’s the first time our financial stack has felt as modern as our tech stack.",
    author: "fyno.dev Customer",
    role: "Growth Stage Operator",
    company: "fyno.dev",
    badge: "Customer",
    avatar: "👤"
  },
  {
    quote: "Capital management at scale requires precision and speed. fyno.dev’s platform provides the programmatic control that traditional banks simply cannot match.",
    author: "Alexandr Wang",
    role: "Founder",
    company: "Scale AI",
    badge: "Scale AI",
    avatar: "👤"
  },
  {
    quote: "Trust and stability are paramount when managing high-growth enterprises. fyno.dev delivers a premium experience that prioritizes both security and operational flow.",
    author: "Dario Amodei",
    role: "Founder",
    company: "Anthropic",
    badge: "Anthropic",
    avatar: "👤"
  },
  {
    quote: "The future of the startup ecosystem depends on financial infrastructure that is as intelligent as the companies it supports. fyno.dev is defining that future.",
    author: "Sam Altman",
    role: "Partner",
    company: "OpenAI Startup Program",
    badge: "OpenAI Partner",
    avatar: "👤"
  }
];

export const FounderTestimonial: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextTestimonial = useCallback(() => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [nextTestimonial, isPaused]);

  const current = testimonials[index];

  return (
    <section 
      className="py-24 sm:py-32 bg-white border-y border-neutral-200 overflow-hidden relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container-premium">
        <div className="max-w-4xl mx-auto text-center min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ 
                duration: 0.7, 
                ease: [0.23, 1, 0.32, 1] // Custom cubic-bezier for cinematic feel
              }}
              className="flex flex-col items-center"
            >
              {/* Large Quotation Mark */}
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 0.4, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-7xl sm:text-8xl text-neutral-500 mb-6 font-serif select-none"
              >
                &ldquo;
              </motion.div>

              {/* Massive Quote Text */}
              <motion.blockquote 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="text-2xl sm:text-4xl lg:text-5xl font-satoshi font-light text-slate-900 leading-[1.1] mb-12 tracking-tight"
              >
                {current.quote}
              </motion.blockquote>
              
              {/* Founder Information */}
              <div className="flex flex-col items-center">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className="flex flex-col items-center mb-4"
                >
                  <div className="w-14 h-14 rounded-full bg-neutral-100 mb-4 flex items-center justify-center text-2xl border border-neutral-200 shadow-sm">
                    {current.avatar}
                  </div>
                  <p className="font-medium text-slate-950 text-xl tracking-tight">{current.author}</p>
                  <p className="text-slate-500 font-normal text-base">{current.role}, {current.company}</p>
                </motion.div>
                
                {/* Company Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.7 }}
                  className="px-4 py-1.5 bg-white border border-neutral-300 rounded-full text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] shadow-sm"
                >
                  {current.badge}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-16">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? 'bg-slate-900 w-6' : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderTestimonial;
