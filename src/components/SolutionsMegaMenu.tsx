import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const SolutionsMegaMenu: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: 10, scale: 0.98, filter: 'blur(10px)' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[1000px] max-w-[95vw] mt-4 p-10 bg-white rounded-[2.5rem] shadow-luxury border border-lavender-100 overflow-hidden z-[100]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT: Business Stages */}
        <div className="lg:col-span-7">
           <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-8">Business Stages</p>
           <div className="space-y-4">
              {[
                { title: 'Early Stage', desc: 'From formation to your first seed round. Fast, free, and VC-ready.', icon: '🌱' },
                { title: 'Hypergrowth', desc: 'Manage massive capital efficiency with automated controls and debt.', icon: '⚡' },
                { title: 'Enterprise', desc: 'Complex multi-entity logic for the world\'s most ambitious teams.', icon: '🏛️' },
              ].map((item) => (
                <Link
                  key={item.title}
                  to="/solutions"
                  onClick={onClose}
                  className="group flex items-center gap-6 p-6 rounded-3xl hover:bg-lavender-50 transition-all duration-300 border border-transparent hover:border-lavender-100 hover:shadow-sm"
                >
                  <div className="w-14 h-14 rounded-2xl bg-lavender-50 flex items-center justify-center text-3xl shadow-sm border border-lavender-100 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-lg font-bold text-slate-950 group-hover:text-primary-600 transition-colors">{item.title}</span>
                    <span className="text-sm text-slate-500 leading-relaxed max-w-sm">{item.desc}</span>
                  </div>
                </Link>
              ))}
           </div>
        </div>

        {/* RIGHT: Industry/Specialized */}
        <div className="lg:col-span-5 border-l border-lavender-100 pl-12 py-4">
           <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-8">Industries</p>
           <div className="grid grid-cols-1 gap-6">
              {[
                { label: 'SaaS', desc: 'Subscription revenue tools.' },
                { label: 'E-commerce', desc: 'Inventory-aware capital.' },
                { label: 'Deep Tech', desc: 'R&D grant management.' },
                { label: 'VC Firms', desc: 'Portfolio intelligence.' },
              ].map((item) => (
                <div key={item.label} className="group cursor-pointer">
                   <p className="text-sm font-bold text-slate-950 group-hover:text-primary-600 transition-colors">{item.label}</p>
                   <p className="text-[10px] text-slate-500">{item.desc}</p>
                </div>
              ))}
           </div>
           
           <div className="mt-12 p-8 rounded-3xl bg-lavender-50 border border-lavender-200 relative overflow-hidden group cursor-pointer hover:bg-white transition-colors">
              <div className="relative z-10 space-y-2">
                 <p className="text-[10px] font-black uppercase tracking-widest text-primary-600">Venture Debt</p>
                 <p className="text-sm font-bold text-slate-950 leading-tight">Non-dilutive capital to scale faster.</p>
              </div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary-500/10 blur-[30px] rounded-full translate-x-4 translate-y-4" />
           </div>
        </div>
      </div>
    </motion.div>
  );
};
