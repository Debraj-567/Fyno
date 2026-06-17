import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Link } from 'react-router-dom';

const IconWrapper: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = "bg-lavender-50" }) => (
  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center text-lg shadow-sm border border-lavender-100 group-hover:scale-110 transition-transform duration-300`}>
    {children}
  </div>
);

const Badge: React.FC<{ children: React.ReactNode; variant?: 'primary' | 'success' | 'warning' | 'info' }> = ({ children, variant = 'primary' }) => {
  const styles = {
    primary: "bg-primary-600 text-white",
    success: "bg-green-50 text-green-700 border-green-100",
    warning: "bg-orange-50 text-orange-700 border-orange-100",
    info: "bg-lavender-50 text-primary-600 border-lavender-200",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest border ${styles[variant]}`}>
      {children}
    </span>
  );
};

export const ResourcesMegaMenu: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { 
        duration: 0.5, 
        ease: [0.22, 1, 0.36, 1] as const,
        staggerChildren: 0.05
      }
    },
    exit: { 
      opacity: 0, 
      y: 10, 
      filter: 'blur(10px)',
      transition: { duration: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute top-full left-1/2 -translate-x-1/2 w-[1200px] max-w-[95vw] mt-6 bg-white rounded-[32px] shadow-luxury border border-lavender-100 overflow-hidden z-[100]
                 max-md:fixed max-md:inset-0 max-md:w-full max-md:max-w-none max-md:mt-0 max-md:rounded-none max-md:translate-x-0 max-md:left-0 max-md:overflow-y-auto"
    >
      {/* Mobile Close Button */}
      <div className="md:hidden flex justify-end p-6 bg-white border-b border-lavender-100">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-slate-950">✕</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 h-full min-h-[640px]">
        
        {/* LEFT COLUMN: Editorial Feature (40% -> lg:col-span-5) */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-5 p-8 flex flex-col h-full"
        >
          <Link to="/resources" onClick={onClose} className="relative h-full group block min-h-[400px]">
            <div className="relative h-full w-full rounded-[24px] overflow-hidden bg-primary-900 border border-primary-800 transition-all duration-500 group-hover:shadow-2xl">
              {/* Featured Image - Premium Magazine Look */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <img 
                  src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1000&auto=format&fit=crop" 
                  alt="Financial Infrastructure"
                  className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/40 to-transparent" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end space-y-6">
                <div className="flex items-center gap-3">
                  <Badge variant="primary">Editor's Pick</Badge>
                  <span className="text-[10px] text-white/60 font-bold tracking-wider">12 MIN READ</span>
                </div>
                
                <h3 className="text-4xl font-display font-bold text-white leading-[1.1] tracking-tight group-hover:text-neutral-200 transition-colors duration-300">
                  The Future of Financial Infrastructure
                </h3>
                
                <p className="text-white/80 text-sm leading-relaxed max-w-sm font-medium">
                  How modern companies manage capital in an era of global volatility and AI-driven growth. Explore the new standard for treasury management.
                </p>
                
                <div className="flex items-center gap-4 pt-6 text-white text-[10px] font-black uppercase tracking-[0.2em] border-t border-white/10 group-hover:gap-6 transition-all duration-300">
                  Read Full Article
                  <span className="text-lg">→</span>
                </div>
              </div>

              {/* Decorative Blur */}
              <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary-500/10 blur-[100px] rounded-full pointer-events-none" />
            </div>
          </Link>
        </motion.div>

        {/* CENTER COLUMN: Resources (Grid) (35% -> lg:col-span-4) */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-4 p-10 border-x border-lavender-100"
        >
          <div className="flex items-center justify-between mb-8">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Resources</p>
            <Link to="/resources" className="text-[9px] font-bold text-slate-900 hover:opacity-50 transition-opacity">VIEW ALL</Link>
          </div>
          
          <div className="grid grid-cols-1 gap-1">
            {[
              { title: 'The Journal', desc: 'Stories from world-class founders.', icon: '📖', path: '/resources' },
              { title: 'Guides', desc: 'Step-by-step tactical playbooks.', icon: '🧭', path: '/resources' },
              { title: 'Documentation', desc: 'API references and bank logic.', icon: '🛠️', path: '/resources' },
              { title: 'Case Studies', desc: 'How Linear and Vercel scale.', icon: '⚡', path: '/resources' },
              { title: 'Reports', desc: 'Market insights and analysis.', icon: '📊', path: '/resources' },
              { title: 'Startup Resources', desc: 'Templates, term sheets, and tools.', icon: '💎', path: '/resources' },
              { title: 'Templates', desc: 'Ready-to-use financial models.', icon: '📝', path: '/resources' },
              { title: 'Investor Resources', desc: 'Capital raising and reporting.', icon: '📈', path: '/resources' },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.path}
                onClick={onClose}
                className="group flex items-start gap-4 p-3.5 rounded-2xl hover:bg-lavender-50 transition-all duration-300 border border-transparent hover:border-lavender-200 hover:shadow-sm hover:-translate-y-1"
              >
                <IconWrapper>
                  <span className="group-hover:rotate-12 transition-transform duration-300">{item.icon}</span>
                </IconWrapper>
                <div className="flex flex-col space-y-0.5">
                  <span className="text-sm font-bold text-slate-950 group-hover:text-primary-600 transition-colors">{item.title}</span>
                  <span className="text-[11px] text-slate-500 leading-relaxed font-medium">{item.desc}</span>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Live Insights (25% -> lg:col-span-3) */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-3 p-10 flex flex-col bg-lavender-50/30"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8">Live Insights</p>
          
          <div className="space-y-10 flex-1">
            {/* Trending Content */}
            <div className="space-y-4 group cursor-pointer">
              <div className="flex items-center gap-2">
                <Badge variant="success">Trending</Badge>
                <span className="text-[9px] text-slate-400 font-bold tracking-tight">UPDATED 2H AGO</span>
              </div>
              <h4 className="text-[15px] font-bold text-slate-900 group-hover:text-primary-600 transition-colors leading-snug tracking-tight">
                Why 1 in 3 VC-backed startups chose fyno.dev in 2025.
              </h4>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-lavender-100 border border-white overflow-hidden shadow-sm">
                  <img src="https://i.pravatar.cc/150?u=1" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] text-slate-500 font-medium">Immad Akhund</span>
              </div>
            </div>

            {/* Founder Story - Premium Card */}
            <div className="p-6 rounded-[24px] bg-white border border-lavender-200 relative overflow-hidden group cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
               <div className="relative z-10 space-y-4">
                  <Badge variant="info">Founder Story</Badge>
                  <p className="text-[11px] font-medium text-slate-600 leading-relaxed italic">
                    "The operational velocity we gained after moving to fyno.dev was a competitive advantage."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center border-2 border-white shadow-md">
                      <span className="text-white text-[10px] font-black tracking-tighter">KS</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-950">Karri Saarinen</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">Linear</p>
                    </div>
                  </div>
               </div>
               <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-primary-500/5 blur-[40px] rounded-full group-hover:scale-150 transition-transform duration-700" />
            </div>

            {/* AI Report / Mini Chart */}
            <div className="space-y-5">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Q3 Funding Trends</p>
                  <p className="text-xl font-display font-bold text-slate-900">$4.2B <span className="text-[10px] text-green-600 ml-1">▲ 12%</span></p>
                </div>
              </div>
              <div className="flex items-end gap-1.5 h-16 group/chart">
                 {[40, 65, 35, 90, 50, 75, 55, 80, 45, 70].map((h, i) => (
                   <motion.div
                     key={i}
                     initial={{ height: 0 }}
                     animate={{ height: `${h}%` }}
                     transition={{ delay: 0.5 + i * 0.05, duration: 0.8, ease: "easeOut" }}
                     className="flex-1 bg-lavender-200 rounded-t-[2px] hover:bg-primary-600 transition-all duration-300 cursor-pointer relative group/bar"
                   >
                     <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-[8px] py-1 px-1.5 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">
                       {h}%
                     </div>
                   </motion.div>
                 ))}
              </div>
              <p className="text-[9px] text-slate-400 leading-relaxed font-medium">
                Real-time data aggregated from 300,000+ companies.
              </p>
            </div>
          </div>
          
          <div className="mt-8">
             <button className="w-full py-4 rounded-[16px] bg-primary-600 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:shadow-luxury-hover hover:-translate-y-1 transition-all duration-300">
               Visit Help Center
             </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ResourcesMegaMenu;
