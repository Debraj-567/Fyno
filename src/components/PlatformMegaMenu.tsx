import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const PlatformMegaMenu: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: 10, scale: 0.98, filter: 'blur(10px)' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[1100px] max-w-[95vw] mt-4 p-10 bg-white rounded-[2.5rem] shadow-luxury border border-lavender-100 overflow-hidden z-[100]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT: Product Capabilities */}
        <div className="lg:col-span-8">
           <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-8">Capabilities</p>
           <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Banking', path: '/platform/banking', icon: '🏦', desc: 'Full-stack business accounts with high-yield savings.' },
                { title: 'Payments', path: '/platform/payments', icon: '💸', desc: 'Domestic and international wires to 180+ countries.' },
                { title: 'Treasury', path: '/platform/treasury', icon: '📈', desc: 'Automated yield management for idle operational cash.' },
                { title: 'Approvals', path: '/platform/approvals', icon: '🛡️', desc: 'Granular control workflows and multi-stage hierarchies.' },
                { title: 'Analytics', path: '/platform/analytics', icon: '📊', desc: 'Real-time insights into burn, revenue, and runway.' },
                { title: 'AI Intelligence', path: '/platform/ai', icon: '✨', desc: 'Predictive forecasting and automated anomaly detection.' },
              ].map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={onClose}
                  className="group flex items-start gap-5 p-6 rounded-3xl hover:bg-lavender-50 transition-all duration-300 border border-transparent hover:border-lavender-200 hover:shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-lavender-50 flex items-center justify-center text-2xl shadow-sm border border-lavender-100 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="flex flex-col space-y-2">
                    <span className="text-base font-bold text-slate-950 group-hover:text-primary-600 transition-colors">{item.title}</span>
                    <span className="text-xs text-slate-500 leading-relaxed">{item.desc}</span>
                  </div>
                </Link>
              ))}
           </div>
        </div>

        {/* RIGHT: Featured/Interactive side */}
        <div className="lg:col-span-4 border-l border-lavender-100 pl-12 flex flex-col justify-between py-4">
           <div className="space-y-10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-6">Built for scale</p>
                <div className="p-6 rounded-[2rem] bg-lavender-50 border border-lavender-200 text-slate-950 relative overflow-hidden group cursor-pointer">
                   <div className="relative z-10 space-y-4">
                      <p className="text-xl font-bold leading-tight">Native API-first banking rails.</p>
                      <p className="text-xs text-slate-500 leading-relaxed">Programmatic control over every dollar in your organization.</p>
                      <div className="pt-4 border-t border-lavender-200 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary-600">
                         Explore Docs <span>→</span>
                      </div>
                   </div>
                   <div className="absolute top-[-20%] right-[-20%] w-48 h-48 bg-primary-500/10 blur-[60px] rounded-full" />
                </div>
              </div>

              <div className="space-y-6">
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Network Status</p>
                 <div className="flex items-center gap-4">
                    <div className="flex-1 space-y-2">
                       <div className="flex justify-between text-[8px] font-black uppercase tracking-widest opacity-60">
                          <span>API Uptime</span>
                          <span>99.99%</span>
                       </div>
                       <div className="h-1 bg-lavender-200 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: '99.99%' }} className="h-full bg-green-500" />
                       </div>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 </div>
              </div>
           </div>

           <Link to="/platform" onClick={onClose} className="mt-auto group flex items-center justify-between p-6 rounded-2xl bg-lavender-50 border border-lavender-200 hover:bg-white transition-all">
              <span className="text-[10px] font-black uppercase tracking-widest">Platform Overview</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
           </Link>
        </div>
      </div>
    </motion.div>
  );
};
