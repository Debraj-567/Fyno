import React from 'react';
import { motion } from 'framer-motion';

interface StoryBlockProps {
  layout: 'textLeft' | 'textRight';
  badge: string;
  headline: string;
  description: string;
  benefit: string;
  visualization: React.ReactNode;
}

export const StoryBlock: React.FC<StoryBlockProps> = ({
  layout,
  badge,
  headline,
  description,
  benefit,
  visualization,
}) => {
  const isTextLeft = layout === 'textLeft';

  return (
    <section className="relative w-full py-[12rem] bg-lavender-50/50 overflow-hidden border-b border-lavender-100">
      <div className="container-premium relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-32 items-center`}>
          
          {/* Narrative Content */}
          <div className={`lg:col-span-5 space-y-12 ${isTextLeft ? 'lg:order-1' : 'lg:order-2'}`}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-10"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-lavender-200 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{badge}</span>
              </div>
              
              <h2 className="text-display leading-[0.95] tracking-tight text-slate-950">
                {headline}
              </h2>
              
              <p className="text-body-lg text-slate-600 max-w-lg leading-relaxed">
                {description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="pt-10 border-t border-lavender-200 space-y-6"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">The Outcome</p>
              <p className="text-xl font-bold text-slate-900 leading-tight max-w-xs">{benefit}</p>
              
              <button className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-600 hover:text-primary-700 transition-colors">
                 Learn more about {badge.split(' ')[0]} 
                 <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>
          </div>

          {/* Visualization Canvas */}
          <div className={`lg:col-span-7 flex justify-center ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}>
            <motion.div
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(20px)' }}
              whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full relative"
            >
              {visualization}
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Subtle Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-slate-950/[0.01] select-none pointer-events-none uppercase tracking-tighter">
         {badge.split(' ')[0]}
      </div>
    </section>
  );
};

export const DashboardVisualization: React.FC = () => {
  return (
    <div className="relative w-full aspect-square max-w-[700px] mx-auto flex items-center justify-center p-8">
      <div className="absolute inset-0 bg-primary-500/[0.03] blur-[120px] rounded-full" />
      
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-full glass-card rounded-[3.5rem] border border-white/60 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] p-10 space-y-10"
      >
        <div className="flex justify-between items-center">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center shadow-xl">
                 <span className="text-white text-xs font-black">F</span>
              </div>
              <div className="space-y-1">
                 <div className="h-3 w-24 bg-slate-950 rounded-full" />
                 <div className="h-2 w-16 bg-slate-200 rounded-full" />
              </div>
           </div>
           <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-neutral-200 shadow-sm" />
              ))}
           </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
           {[
             { label: 'Revenue', val: '$1.2M', color: 'bg-green-500' },
             { label: 'Burn', val: '$240K', color: 'bg-red-500' },
             { label: 'Runway', val: '24mo', color: 'bg-primary-500' }
           ].map((item, i) => (
             <div key={i} className="p-6 rounded-[2rem] bg-white border border-lavender-200 space-y-3 hover:shadow-lg transition-all cursor-default group">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 group-hover:text-primary-600 transition-colors">{item.label}</p>
                <p className="text-xl font-bold text-slate-950">{item.val}</p>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} whileInView={{ width: '70%' }} className={`h-full ${item.color}`} />
                </div>
             </div>
           ))}
        </div>

        <div className="flex-1 rounded-[2.5rem] bg-primary-600 p-8 text-white relative overflow-hidden group shadow-luxury">
           <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-center">
                 <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Global Cash Movement</p>
                 <span className="text-[10px] font-bold text-white/80">Live View</span>
              </div>
              <div className="flex items-end gap-2 h-32">
                 {[30, 50, 40, 80, 60, 95, 70, 85, 45, 65].map((h, i) => (
                   <motion.div
                     key={i}
                     initial={{ height: 0 }}
                     whileInView={{ height: `${h}%` }}
                     transition={{ delay: i * 0.05 }}
                     className="flex-1 bg-white/20 rounded-t-lg border-t-2 border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                   />
                 ))}
              </div>
           </div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[80px] rounded-full translate-x-1/3 -translate-y-1/3" />
        </div>
      </motion.div>

      {/* Dynamic Activity Chips */}
      {[
        { text: '+$42.5K ACH', top: '15%', right: '0%', delay: 0 },
        { text: '-$1.2K AWS', bottom: '10%', left: '0%', delay: 1 },
      ].map((chip, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: i === 0 ? 20 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: chip.delay + 1 }}
          className="absolute px-5 py-3 rounded-2xl bg-white shadow-2xl border border-neutral-200 text-[10px] font-bold text-slate-950 z-20"
          style={{ top: chip.top, right: chip.right, bottom: chip.bottom, left: chip.left }}
        >
          <span className="flex items-center gap-2">
             <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-green-500' : 'bg-red-500'}`} />
             {chip.text}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export const WorkflowVisualization: React.FC = () => {
  return (
    <div className="relative w-full aspect-video flex items-center justify-center">
      <div className="w-full max-w-md space-y-6">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex items-center gap-6 p-6 glass-card rounded-[1.5rem]"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${i === 1 ? 'bg-green-500' : i === 2 ? 'bg-slate-950' : 'bg-slate-200'}`}>
              {i === 1 ? '✓' : i === 2 ? '●' : ''}
            </div>
            <div className="flex-1 space-y-2">
              <div className={`h-3 rounded-full ${i === 3 ? 'bg-slate-100 w-24' : 'bg-slate-950 w-32'}`} />
              <div className="h-2 w-16 rounded-full bg-slate-400" />
            </div>
            <div className="h-2 w-12 rounded-full bg-slate-100" />
          </motion.div>
        ))}
        
        {/* Animated Connection */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-slate-200 to-transparent -z-10" />
      </div>
    </div>
  );
};

export const ForecastVisualization: React.FC = () => {
  return (
    <div className="relative w-full aspect-[4/3] max-w-xl mx-auto">
      <div className="absolute inset-0 bg-primary-500/5 blur-[120px] rounded-full" />
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full p-10 glass-card rounded-[2.5rem] flex flex-col justify-between"
      >
        <div className="space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Cash Flow Projection</p>
          <p className="text-5xl font-bold tracking-tight text-slate-950">$2.4M</p>
        </div>
        
        <div className="flex-1 mt-12 relative">
          <svg viewBox="0 0 400 200" className="w-full h-full overflow-visible">
             <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 0,150 Q 50,140 100,160 T 200,80 T 300,40 T 400,20"
              fill="none"
              stroke="#111"
              strokeWidth="4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.path
              d="M 0,150 Q 50,140 100,160 T 200,80 T 300,40 T 400,20 V 200 H 0 Z"
              fill="url(#gradient)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1 }}
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};

export const ProductStorytelling: React.FC = () => {
  return (
    <div className="bg-white">
      <StoryBlock
        layout="textLeft"
        badge="Financial Visibility"
        headline="See every movement of capital."
        description="One command center for your entire financial stack. Integrated, real-time, and absolute visibility into every dollar."
        benefit="Eliminate the blind spots in your cash flow."
        visualization={<DashboardVisualization />}
      />
      <StoryBlock
        layout="textRight"
        badge="Operational Control"
        headline="Automate without blind trust."
        description="Software-led automation with human-grade oversight. Build approval flows that grow with your company."
        benefit="Scale operations without sacrificing security."
        visualization={<WorkflowVisualization />}
      />
      <StoryBlock
        layout="textLeft"
        badge="Predictive Engine"
        headline="Predict what happens next."
        description="Sophisticated forecasting that turns raw data into actionable intelligence. Know your runway before it changes."
        benefit="Make high-stakes decisions with confidence."
        visualization={<ForecastVisualization />}
      />
    </div>
  );
};

export default ProductStorytelling;
