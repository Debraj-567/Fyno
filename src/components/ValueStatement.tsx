import React from 'react';
import { motion } from 'framer-motion';

export const ValueStatement: React.FC = () => {
  return (
    <section className="relative isolate py-cinematic bg-white overflow-hidden border-b border-neutral-200">
      {/* Background Effects Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-white" />

      {/* Decorative Overlay Layer */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute right-[-12%] top-[8%] h-[720px] w-[720px] rounded-full bg-primary-500/[0.035] blur-[120px]" />
        <div className="absolute left-[-10%] bottom-[12%] h-[520px] w-[520px] rounded-full bg-neutral-300/25 blur-[120px]" />
      </div>

      {/* Hero Content Layer */}
      <div className="container-premium relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center"
        >
          {/* Narrative Side */}
          <div className="lg:col-span-6 space-y-20">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-neutral-300 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">The New Standard</span>
              </div>
              <h2 className="text-display leading-[0.95]">
                Banking for the <span className="text-slate-600 italic font-medium">ambitious.</span><br />
                Designed for the <span className="text-slate-700">modern</span> founder.
              </h2>
              <p className="text-body-lg text-slate-600 max-w-xl">
                fyno.dev is the financial infrastructure that powers high-growth companies. We've replaced traditional banking with operational intelligence, giving you the tools to manage your entire financial stack in one place.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-neutral-300">
               <div className="space-y-4 group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold text-xs shadow-sm group-hover:scale-110 transition-transform">01</div>
                    <p className="text-sm font-bold uppercase tracking-widest">Startups</p>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">Scale from zero to one with powerful tools, no fees, and instant investor-ready accounts.</p>
               </div>
               <div className="space-y-4 group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600 font-bold text-xs shadow-sm group-hover:scale-110 transition-transform">02</div>
                    <p className="text-sm font-bold uppercase tracking-widest">Scaleups</p>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">Sophisticated controls, multi-entity support, and automated treasury for growing global teams.</p>
               </div>
            </div>
          </div>

          {/* Visualization Side: The "Core Engine" */}
          <div className="lg:col-span-6 relative aspect-square lg:aspect-auto lg:h-[700px]">
             <div className="absolute inset-0 z-0 pointer-events-none bg-primary-500/5 blur-[120px] rounded-full" />
             
             {/* Dynamic Central Core */}
             <div className="relative z-10 w-full h-full flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  className="absolute z-0 pointer-events-none w-full h-full border border-dashed border-neutral-300 rounded-full" 
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute z-0 pointer-events-none w-[70%] h-[70%] border border-dashed border-neutral-400 rounded-full" 
                />
                
                {/* Floating Insight Cards */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-20 right-0 p-6 glass-card rounded-3xl shadow-2xl border border-white/40 z-20 w-64"
                >
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Treasury Yield</p>
                  <p className="text-2xl font-bold text-slate-950 mb-1">5.42%</p>
                  <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      className="h-full bg-green-500" 
                    />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-20 left-0 p-6 glass-card rounded-3xl shadow-2xl border border-white/40 z-20 w-72"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs">✨</div>
                    <p className="text-[10px] font-bold uppercase tracking-widest">Anomaly Detected</p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">Duplicate $1,240 AWS charge flagged for review in <span className="font-bold text-slate-950">Engineering Spend</span>.</p>
                </motion.div>

                {/* Central Identity Orb */}
                <div className="relative w-48 h-48 bg-white rounded-[3rem] shadow-luxury flex items-center justify-center group overflow-hidden border border-neutral-200">
                   <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-slate-50 to-neutral-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <div className="relative z-10 text-center space-y-2">
                      <div className="w-16 h-16 bg-slate-950 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                         <span className="text-white font-black text-2xl">F</span>
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Core Engine</p>
                   </div>
                </div>

                {/* Orbiting Nodes */}
                {[
                  { label: 'KYC', angle: 0 },
                  { label: 'API', angle: 72 },
                  { label: 'FDIC', angle: 144 },
                  { label: 'SWIFT', angle: 216 },
                  { label: 'ACH', angle: 288 },
                ].map((node, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-12 h-12 bg-white rounded-xl border border-neutral-200 shadow-sm flex items-center justify-center text-[10px] font-bold text-slate-400"
                    style={{
                      top: `calc(50% + ${Math.sin((node.angle * Math.PI) / 180) * 200}px)`,
                      left: `calc(50% + ${Math.cos((node.angle * Math.PI) / 180) * 200}px)`,
                    }}
                    animate={{ 
                      y: [0, -10, 0],
                      boxShadow: ['0 1px 2px rgba(0,0,0,0.05)', '0 10px 20px rgba(0,0,0,0.1)', '0 1px 2px rgba(0,0,0,0.05)']
                    }}
                    transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                  >
                    {node.label}
                  </motion.div>
                ))}
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ValueStatement;
