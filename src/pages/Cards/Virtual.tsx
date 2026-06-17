import React from 'react';
import { motion } from 'framer-motion';

export const VirtualPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 overflow-hidden">
      <div className="container-premium">
        {/* SHARED ELEMENT: The Card */}
        <div className="flex justify-center mb-32">
          <motion.div
            layoutId="card-virtual"
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[600px] max-w-full aspect-[1.586/1] rounded-[2rem] bg-gradient-to-br from-white to-neutral-50 shadow-[0_60px_120px_-20px_rgba(0,0,0,0.1)] border border-white overflow-hidden"
          >
            <div className="p-16 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl bg-slate-950 flex items-center justify-center">
                  <span className="text-white font-black text-3xl">M</span>
                </div>
                <div className="w-20 h-12 rounded-lg bg-slate-200" />
              </div>
              <div className="space-y-6">
                <p className="text-4xl font-bold text-slate-900 tracking-[0.2em]">•••• 1234</p>
                <p className="text-xl font-bold text-slate-950 tracking-[0.3em] uppercase">VISA</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* PAGE CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h1 className="text-7xl font-display font-bold tracking-tight text-slate-950">
            Create cards instantly.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            The next generation of virtual cards. Issue, manage, and secure your company's digital spend with unprecedented speed and control.
          </p>
        </motion.div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          {[
            { title: 'Instant issuance', desc: 'Generate a new virtual card in under 2 seconds for any team member or vendor.' },
            { title: 'Subscription management', desc: 'Identify and control recurring payments with dedicated cards for every service.' },
            { title: 'Vendor isolation', desc: 'Keep your master account secure by using unique cards for specific merchants.' },
            { title: 'Fraud protection', desc: 'Advanced AI monitors every transaction and freezes suspicious activity instantly.' },
            { title: 'Custom limits', desc: 'Set daily, monthly, or lifetime limits per card with one-click adjustments.' },
            { title: 'Single-use cards', desc: 'Generate temporary cards that expire automatically after one transaction.' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2rem] bg-white border border-neutral-200 shadow-luxury hover:-translate-y-2 transition-transform duration-500"
            >
              <h3 className="text-xl font-bold text-slate-950 mb-4">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* INTERACTIVE SECTION: Card Morphing Demo */}
        <div className="mt-32 p-20 rounded-[4rem] bg-white border border-neutral-200 shadow-luxury overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div className="space-y-8">
              <span className="px-4 py-2 rounded-full bg-lavender-50 text-primary-600 text-[10px] font-bold uppercase tracking-widest border border-lavender-100">Live Demo</span>
              <h2 className="text-5xl font-bold leading-tight">Card Generation Workflow</h2>
              <p className="text-slate-500 leading-relaxed text-lg">
                See how easy it is to spin up a new card for your marketing team. No paperwork, no waiting, no friction. Just instant liquidity.
              </p>
              
              <div className="flex gap-4">
                <button className="btn-primary">Generate Card</button>
                <button className="btn-secondary">View API Docs</button>
              </div>
            </div>

            <div className="relative flex justify-center items-center h-[400px]">
               {/* Card Morphing Simulation */}
               <motion.div
                 animate={{ 
                   rotateY: [0, 180, 360],
                   scale: [1, 1.1, 1],
                 }}
                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                 className="w-[350px] aspect-[1.586/1] rounded-2xl bg-slate-950 shadow-2xl preserve-3d relative"
               >
                 <div className="absolute inset-0 backface-hidden p-8 flex flex-col justify-between">
                    <div className="w-8 h-8 rounded bg-white/20" />
                    <div className="space-y-2">
                       <div className="h-2 w-32 bg-white/20 rounded-full" />
                       <div className="h-2 w-24 bg-white/10 rounded-full" />
                    </div>
                 </div>
                 <div className="absolute inset-0 backface-hidden p-8 flex flex-col justify-center items-center rotate-y-180 bg-slate-900 border border-white/10 rounded-2xl">
                    <span className="text-white text-[10px] font-bold tracking-[0.5em]">ACTIVE</span>
                 </div>
               </motion.div>
               
               {/* Particles */}
               {[...Array(6)].map((_, i) => (
                 <motion.div
                   key={i}
                   animate={{ 
                     x: [0, (i % 2 === 0 ? 1 : -1) * 200],
                     y: [0, (i < 3 ? -1 : 1) * 150],
                     opacity: [0, 1, 0]
                   }}
                   transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                   className="absolute w-2 h-2 rounded-full bg-primary-400 blur-sm"
                 />
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
