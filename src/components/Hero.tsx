import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const Hero: React.FC<{ onCardExpand?: (id: string | null) => void; expandingCard?: string | null }> = ({ onCardExpand, expandingCard }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  
  const springConfig = { damping: 30, stiffness: 100 };
  const floatY = useSpring(useTransform(scrollY, [0, 1000], [0, -100]), springConfig);

  const handleCardClick = (id: string, path: string) => {
    onCardExpand?.(id);
    // Stage 1 & 2 duration is ~700ms. We navigate after that to trigger Stage 3 & 4.
    setTimeout(() => {
      navigate(path);
    }, 800);
  };

  return (
    <section 
      ref={containerRef}
      className="relative isolate min-h-[120vh] flex flex-col justify-center overflow-hidden bg-white pt-20"
    >
      {/* Background Effects Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none liquid-bg" />

      {/* Decorative Overlay Layer */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute right-[-10%] top-[10%] h-[700px] w-[700px] rounded-full bg-primary-600/[0.05] blur-[140px]" />
        <div className="absolute left-[-12%] bottom-[4%] h-[560px] w-[560px] rounded-full bg-lavender-300/20 blur-[130px]" />
      </div>

      <AnimatePresence>
        {expandingCard && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="absolute inset-0 z-[1] bg-white/60 backdrop-blur-xl pointer-events-none"
           />
        )}
      </AnimatePresence>

      {/* Hero Content Layer */}
      <div className="container-premium relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT SIDE: Editorial Authority */}
        <motion.div
          animate={{ 
            x: expandingCard ? -50 : 0
          }}
          transition={{ duration: 0.5 }}
          className="flex flex-col space-y-12"
        >
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/50 border border-white/50 shadow-luxury backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-neutral-700 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">The standard for founders</span>
            </motion.div>
            
            <h1 className="text-display-lg max-w-[10ch] text-slate-950">
              Everything you do with <span className="text-slate-700">money.</span>
            </h1>
            
            <p className="text-body-lg max-w-lg text-slate-600">
              Operational intelligence and financial infrastructure for the world's most ambitious companies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="btn-primary">Open account</button>
            <button className="btn-secondary">View demo</button>
          </div>

          <div className="pt-12 border-t border-neutral-300 max-w-md">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-6">Built by founders at</p>
            <div className="flex gap-10 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
              {['Linear', 'Stripe', 'Vercel', 'Ramp'].map(logo => (
                <span key={logo} className="text-lg font-bold tracking-tighter text-slate-950">{logo}</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Premium Banking Card Composition */}
        <div className="relative h-[800px] w-full perspective-2000 hidden lg:block">
          <motion.div 
            style={{ y: expandingCard ? 0 : floatY }}
            className="relative w-full h-full preserve-3d flex items-center justify-center z-10"
          >
            {/* CARD 3: Virtual Card (Back) */}
            <motion.div
              layoutId="card-virtual"
              initial={false}
              animate={expandingCard ? (expandingCard === 'virtual' ? { 
                x: 0, y: 0, rotate: 0, scale: 1.15, zIndex: 100, opacity: 1 
              } : { 
                x: 300, opacity: 0, scale: 0.9 
              }) : { 
                x: 60, y: 30, rotate: 8, scale: 0.92, zIndex: 10, opacity: 0.9 
              }}
              whileHover={!expandingCard ? { y: 22, scale: 0.94, opacity: 1 } : {}}
              onClick={() => !expandingCard && handleCardClick('virtual', '/cards/virtual')}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute w-[440px] aspect-[1.586/1] rounded-[2rem] bg-gradient-to-br from-white to-neutral-50 shadow-xl border border-white overflow-hidden cursor-pointer"
            >
              <div className="p-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center">
                    <span className="text-white font-black text-2xl">F</span>
                  </div>
                  <div className="w-16 h-10 rounded-lg bg-slate-200" />
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-bold text-slate-900 tracking-[0.2em]">•••• 1234</p>
                  <p className="text-xs font-bold text-slate-400 tracking-[0.3em] uppercase">VISA</p>
                </div>
              </div>
            </motion.div>

            {/* CARD 2: Treasury Card (Middle) */}
            <motion.div
              layoutId="card-treasury"
              initial={false}
              animate={expandingCard ? (expandingCard === 'treasury' ? { 
                x: 0, y: 0, rotate: 0, scale: 1.15, zIndex: 100, opacity: 1 
              } : { 
                x: -300, opacity: 0, scale: 0.9 
              }) : { 
                x: -60, y: 20, rotate: -8, scale: 0.96, zIndex: 20, opacity: 0.95 
              }}
              whileHover={!expandingCard ? { y: 12, scale: 0.98, opacity: 1 } : {}}
              onClick={() => !expandingCard && handleCardClick('treasury', '/cards/treasury')}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute w-[440px] aspect-[1.586/1] rounded-[2rem] bg-gradient-to-br from-slate-900 via-[#1a2b4b] to-slate-900 shadow-2xl border border-white/10 overflow-hidden cursor-pointer"
            >
              <div className="p-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-9 rounded-lg bg-yellow-600/20 border border-yellow-600/30 flex items-center justify-center">
                     <div className="w-8 h-5 rounded-sm bg-yellow-600/40" />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                     <span className="text-white font-black text-sm">F</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-medium text-slate-300 tracking-[0.2em]">•••• 4419</p>
                  <p className="text-[10px] font-bold text-yellow-600 tracking-widest uppercase">TREASURY</p>
                </div>
              </div>
            </motion.div>

            {/* CARD 1: Commercial Card (Front) */}
            <motion.div
              layoutId="card-commercial"
              initial={false}
              animate={expandingCard ? (expandingCard === 'commercial' ? { 
                scale: 1.15, zIndex: 100, opacity: 1 
              } : { 
                opacity: 0, scale: 0.9 
              }) : { 
                x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30, opacity: 1 
              }}
              whileHover={!expandingCard ? { y: -8, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6)" } : undefined}
              onClick={() => !expandingCard && handleCardClick('commercial', '/cards/commercial')}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[440px] aspect-[1.586/1] rounded-[2rem] bg-gradient-to-br from-slate-900 to-black shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden cursor-pointer z-20"
            >
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)]" />
              <div className="p-10 h-full flex flex-col justify-between relative z-10">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-3">
                      <span className="text-slate-950 font-black text-2xl">F</span>
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em]">Commercial</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-neutral-700 uppercase tracking-widest mb-1">Infinite</p>
                    <div className="flex gap-1.5 justify-end">
                      <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md" />
                      <div className="w-8 h-8 rounded-full bg-white/5 backdrop-blur-md" />
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-end">
                  <div className="space-y-4">
                    <p className="text-2xl font-medium text-white tracking-[0.25em]">•••• 1024</p>
                    <div className="flex gap-10">
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 tracking-tighter mb-1">Cardholder</p>
                        <p className="text-xs font-bold text-white uppercase tracking-widest">Jameson Sterling</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 tracking-tighter mb-1">Expires</p>
                        <p className="text-xs font-bold text-white tracking-widest">12/28</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Premium Stats Bar */}
      <motion.div 
        animate={{ 
          y: expandingCard ? 20 : 0
        }}
        className="container-premium relative z-10 mt-20 lg:mt-32"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-neutral-300/60">
          {[
            { label: 'Startups choose fyno.dev', value: '1 in 3' },
            { label: 'FDIC Insurance', value: '$5M' },
            { label: 'Monthly Volume', value: '$20B+' },
            { label: 'App Store Rating', value: '4.9★' },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-3xl font-bold text-slate-950 tracking-tight">{stat.value}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Cinematic Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 z-[1] h-64 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
