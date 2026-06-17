import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

const segments = [
  {
    title: 'Early Stage',
    description: 'The foundation for your first $1M. Simple, powerful, and completely free.',
    features: ['Instant Formation', 'Founder Cards', 'VC-Ready Accounts'],
    icon: '🌱',
    color: 'bg-green-50/50',
    border: 'border-green-100'
  },
  {
    title: 'Hypergrowth',
    description: 'Scale your operations with automated controls and massive capital efficiency.',
    features: ['Multi-entity Support', 'Custom Approvals', 'Venture Debt'],
    icon: '⚡',
    color: 'bg-primary-50/50',
    border: 'border-primary-100'
  },
  {
    title: 'Enterprise',
    description: 'Complex financial logic for the world’s most sophisticated companies.',
    features: ['API-First Banking', 'Global Treasury', 'SOC2 Compliance'],
    icon: '🏛️',
    color: 'bg-lavender-100',
    border: 'border-lavender-200',
    dark: false
  }
];

export const SolutionsPage: React.FC = () => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, -200]);

  return (
    <div className="bg-white min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-48 pb-32 overflow-hidden">
        <div className="container-premium relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-lavender-200 shadow-sm mx-auto">
              <span className="w-2 h-2 rounded-full bg-primary-600" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Solutions for founders</span>
            </div>
            <h1 className="text-display-lg leading-[0.9] max-w-5xl mx-auto">
              Built for every <span className="text-primary-600">stage</span> of the journey.
            </h1>
            <p className="text-body-lg text-slate-600 max-w-2xl mx-auto">
              From formation to IPO. We’ve built the financial infrastructure that scales with your ambition, not against it.
            </p>
          </motion.div>
        </div>
        
        {/* Abstract Background */}
        <motion.div 
          style={{ y: yParallax }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full -z-10 opacity-30"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200 blur-[120px] rounded-full" />
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-lavender-300 blur-[120px] rounded-full" />
        </motion.div>
      </section>

      {/* SEGMENT GRID */}
      <section className="py-section bg-lavender-50/30">
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {segments.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`p-12 rounded-[3.5rem] border ${s.border} ${s.color} ${s.dark ? 'text-white' : 'text-slate-950'} flex flex-col justify-between group hover:shadow-luxury transition-all duration-700 h-[600px] shadow-sm`}
              >
                <div>
                  <div className="text-5xl mb-10 transform group-hover:scale-110 transition-transform duration-500 origin-left">{s.icon}</div>
                  <h3 className="text-3xl font-bold mb-6">{s.title}</h3>
                  <p className={`text-lg leading-relaxed mb-12 ${s.dark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {s.description}
                  </p>
                  <ul className="space-y-4">
                    {s.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-4 text-sm font-medium">
                        <span className={`w-1.5 h-1.5 rounded-full ${s.dark ? 'bg-primary-400' : 'bg-primary-600'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/platform" className={`inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest pt-12 border-t ${s.dark ? 'border-white/10' : 'border-slate-950/10'}`}>
                  Get Started →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRY FOCUS */}
      <section className="py-section bg-white text-slate-950 overflow-hidden relative">
        <div className="container-premium relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
               <h2 className="text-display leading-tight text-slate-950">Expertise across <span className="text-primary-600">verticals.</span></h2>
               <p className="text-body-lg text-slate-600">Our platform is optimized for the unique financial models of modern tech companies.</p>
               
               <div className="grid grid-cols-2 gap-x-12 gap-y-16 pt-8">
                  {[
                    { label: 'SaaS', desc: 'Subscription revenue optimization.' },
                    { label: 'E-commerce', desc: 'Inventory-aware working capital.' },
                    { label: 'Deep Tech', desc: 'R&D tax and grant management.' },
                    { label: 'Fintech', desc: 'Native API-first banking rails.' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-4 group cursor-pointer">
                       <p className="text-xl font-bold group-hover:text-primary-600 transition-colors">{item.label}</p>
                       <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
               </div>
            </div>

            <div className="relative aspect-square">
               <div className="absolute inset-0 bg-primary-600/5 blur-[150px] rounded-full" />
               <div className="relative w-full h-full border border-lavender-200 rounded-[4rem] p-12 flex items-center justify-center overflow-hidden bg-lavender-50/50 shadow-luxury">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="w-full h-full border border-dashed border-primary-600/20 rounded-full flex items-center justify-center"
                  >
                     <div className="w-2/3 h-2/3 border border-dashed border-primary-600/40 rounded-full flex items-center justify-center">
                        <div className="w-12 h-12 bg-slate-950 rounded-xl flex items-center justify-center shadow-luxury">
                           <span className="text-white font-black">M</span>
                        </div>
                     </div>
                  </motion.div>
                  {/* Floating labels around the circle */}
                  <div className="absolute top-1/4 left-1/4 text-[10px] font-bold uppercase tracking-widest bg-white px-4 py-2 rounded-full border border-lavender-200 shadow-sm">Compliance</div>
                  <div className="absolute bottom-1/4 right-1/4 text-[10px] font-bold uppercase tracking-widest bg-white px-4 py-2 rounded-full border border-lavender-200 shadow-sm">Intelligence</div>
                  <div className="absolute top-1/2 right-10 text-[10px] font-bold uppercase tracking-widest bg-white px-4 py-2 rounded-full border border-lavender-200 shadow-sm">Growth</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-section bg-white text-center">
        <div className="container-premium">
           <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-display">Ready to scale?</h2>
              <div className="flex flex-wrap justify-center gap-6">
                 <button className="btn-primary">Open an Account</button>
                 <button className="btn-secondary">Talk to an Advisor</button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsPage;
