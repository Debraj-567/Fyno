import React from 'react';
import { motion } from 'framer-motion';

export const TreasuryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 overflow-hidden">
      <div className="container-premium">
        {/* SHARED ELEMENT: The Card */}
        <div className="flex justify-center mb-32">
          <motion.div
            layoutId="card-treasury"
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[700px] max-w-full aspect-[1.586/1] rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-[#1a2b4b] to-slate-900 shadow-[0_60px_120px_-20px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden"
          >
            <div className="p-16 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="w-20 h-14 rounded-xl bg-yellow-600/20 border border-yellow-600/30 flex items-center justify-center">
                   <div className="w-12 h-7 rounded-md bg-yellow-600/40" />
                </div>
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                   <span className="text-white font-black text-3xl">M</span>
                </div>
              </div>
              <div className="space-y-6">
                <p className="text-4xl font-medium text-slate-300 tracking-[0.3em]">•••• •••• •••• 4419</p>
                <p className="text-xs font-black uppercase tracking-[0.5em] text-yellow-600">TREASURY PREFERRED</p>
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
            Move capital intelligently.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Optimize your yield, manage your liquidity, and forecast your cash flow with the industry's most advanced treasury management platform.
          </p>
        </motion.div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          {[
            { title: 'Yield optimization', desc: 'Automatically move excess cash into high-yield government money market funds.' },
            { title: 'Cash management', desc: 'Centralize control of all your accounts and entities in a single, unified view.' },
            { title: 'Investment allocation', desc: 'Set automated rules for capital allocation across various risk profiles.' },
            { title: 'Liquidity visibility', desc: 'Real-time monitoring of your available capital across all domestic and international accounts.' },
            { title: 'Multi-account control', desc: 'Manage hundreds of accounts with granular permissions and global oversight.' },
            { title: 'Forecasting', desc: 'AI-driven projections that help you plan for future runways and capital requirements.' },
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

        {/* INTERACTIVE SECTION: Treasury Dashboard */}
        <div className="mt-32 p-16 rounded-[4rem] bg-[#0a0f1d] text-white border border-white/5 shadow-luxury overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
             <div className="space-y-8">
                <span className="px-4 py-2 rounded-full bg-yellow-600/10 text-yellow-600 text-[10px] font-bold uppercase tracking-widest border border-yellow-600/20">Operational Intelligence</span>
                <h2 className="text-5xl font-bold leading-tight">Interactive Treasury Control</h2>
                <p className="text-slate-400 leading-relaxed text-lg">
                   Our dashboard provides a bird's eye view of your entire financial operation. Monitor yield, manage risk, and execute trades in real-time.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Current Yield</p>
                      <p className="text-2xl font-bold">5.42% <span className="text-xs text-green-500 font-medium">+0.12%</span></p>
                   </div>
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Total AUM</p>
                      <p className="text-2xl font-bold">$142.8M</p>
                   </div>
                </div>
             </div>

             <div className="bg-slate-900/50 rounded-3xl p-8 border border-white/5 backdrop-blur-xl">
                <div className="flex justify-between items-center mb-10">
                   <div className="flex gap-4">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                   </div>
                   <span className="text-[10px] font-bold text-slate-500 tracking-[0.3em]">LIVE VIEW</span>
                </div>
                
                <div className="space-y-6">
                   {[
                     { label: 'Yield Fund A', width: '85%', value: '$42M' },
                     { label: 'Liquidity Reserve', width: '45%', value: '$18M' },
                     { label: 'Growth Allocation', width: '65%', value: '$32M' },
                     { label: 'Operational Cash', width: '30%', value: '$12M' },
                   ].map((item, i) => (
                     <div key={i} className="space-y-2">
                        <div className="flex justify-between text-[11px] font-bold">
                           <span className="text-slate-400 uppercase tracking-widest">{item.label}</span>
                           <span>{item.value}</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                           <motion.div
                             initial={{ width: 0 }}
                             whileInView={{ width: item.width }}
                             transition={{ duration: 1.5, delay: i * 0.2 }}
                             className="h-full bg-yellow-600"
                           />
                        </div>
                     </div>
                   ))}
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/5">
                   <div className="flex justify-between items-center">
                      <p className="text-sm font-bold">Projected Q4 Earnings</p>
                      <p className="text-xl font-bold text-green-500">+$1.24M</p>
                   </div>
                </div>
             </div>
          </div>
          
          {/* Animated Glow */}
          <div className="absolute bottom-[-20%] left-[-10%] w-96 h-96 bg-yellow-600/10 blur-[120px] rounded-full" />
        </div>
      </div>
    </div>
  );
};
