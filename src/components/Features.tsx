import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- VISUALIZATION SUB-COMPONENTS ---

const CheckingVisual = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <div className="relative w-full max-w-[280px]">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20, rotate: -2 }}
          whileInView={{ opacity: 1 - i * 0.2, y: i * -12, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.8 }}
          className={`absolute inset-0 h-24 glass-card rounded-2xl p-4 flex items-center justify-between border-slate-200/50`}
          style={{ zIndex: 10 - i, transform: `translateY(${i * -20}px) scale(${1 - i * 0.05})` }}
        >
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg ${i === 1 ? 'bg-slate-900' : 'bg-slate-200'} flex items-center justify-center text-[10px] text-white`}>
              {i === 1 ? 'F' : ''}
            </div>
            <div className="space-y-1">
              <div className="h-2 w-20 bg-slate-200 rounded-full" />
              <div className="h-1.5 w-12 bg-slate-100 rounded-full" />
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-slate-950">$12,400.00</div>
            <div className="text-[8px] text-slate-400 uppercase tracking-tighter">Available</div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const CardsVisual = () => (
  <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
    <motion.div
      initial={{ rotateY: 30, rotateX: 15 }}
      whileInView={{ rotateY: 0, rotateX: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="w-44 aspect-[1.586/1] bg-gradient-to-br from-slate-800 to-slate-950 rounded-xl border border-white/10 shadow-2xl p-4 flex flex-col justify-between relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
      <div className="flex justify-between items-start">
        <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center text-slate-950 font-black text-[10px]">F</div>
        <div className="w-10 h-6 bg-slate-800/50 rounded-sm border border-white/5" />
      </div>
      <div className="space-y-2">
        <div className="h-1 w-24 bg-white/20 rounded-full" />
        <div className="h-1 w-16 bg-white/10 rounded-full" />
      </div>
      <motion.div 
        animate={{ x: [-100, 200] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
        className="absolute top-0 bottom-0 w-20 bg-white/5 -skew-x-12 blur-md"
      />
    </motion.div>
  </div>
);

const TreasuryVisual = () => (
  <div className="w-full h-full flex items-center justify-center p-6">
    <div className="w-full h-32 flex items-end gap-1.5">
      {[40, 65, 55, 85, 75, 95, 80, 100].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          transition={{ delay: i * 0.05, duration: 1, ease: "easeOut" }}
          className="flex-1 bg-gradient-to-t from-slate-900/5 to-slate-900/20 rounded-t-sm border-t border-slate-900/30 group-hover:from-slate-900/10 group-hover:to-slate-900/40 transition-colors"
        />
      ))}
    </div>
  </div>
);

const BillPayVisual = () => (
  <div className="w-full h-full flex flex-col justify-center gap-3 px-6">
    {[
      { label: 'AWS INVOICE', status: 'PAID', active: true },
      { label: 'GCP CLOUD', status: 'PENDING', active: false },
      { label: 'STRIPE', status: 'PROCESSING', active: false },
    ].map((item, i) => (
      <motion.div
        key={i}
        initial={{ x: -10, opacity: 0 }}
        whileInView={{ x: 0, opacity: item.active ? 1 : 0.4 }}
        transition={{ delay: i * 0.1 }}
        className="p-3 bg-white border border-neutral-200 rounded-xl flex justify-between items-center shadow-sm"
      >
        <span className="text-[10px] font-bold tracking-tight text-slate-600">{item.label}</span>
        <span className={`text-[8px] font-black px-2 py-0.5 rounded-full border ${
          item.status === 'PAID' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-50 text-slate-500 border-slate-200'
        }`}>
          {item.status}
        </span>
      </motion.div>
    ))}
  </div>
);

const VentureDebtVisual = () => (
  <div className="w-full h-full flex items-center justify-center relative">
    <svg className="w-full h-full max-h-[120px] px-8" viewBox="0 0 200 100" fill="none">
      <motion.path
        d="M0 80 Q 40 80, 60 60 T 120 40 T 200 10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="text-slate-950"
      />
      {[0, 60, 120, 200].map((cx, i) => (
        <motion.circle
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 + i * 0.2 }}
          cx={cx} cy={cx === 0 ? 80 : cx === 60 ? 60 : cx === 120 ? 40 : 10} r="4"
          className="fill-white stroke-slate-950"
          strokeWidth="2"
        />
      ))}
    </svg>
  </div>
);

const APIVisual = () => (
  <div className="w-full h-full flex items-center justify-center p-4">
    <div className="w-full max-w-[340px] bg-[#0d0d0d] rounded-2xl border border-white/10 p-6 font-mono text-[10px] sm:text-[11px] leading-relaxed relative shadow-2xl group-hover:border-white/20 transition-colors overflow-hidden">
      <div className="flex gap-1.5 mb-6">
        <div className="w-2 h-2 rounded-full bg-slate-800" />
        <div className="w-2 h-2 rounded-full bg-slate-800" />
        <div className="w-2 h-2 rounded-full bg-slate-800" />
      </div>
      <div className="space-y-2 font-bold">
        <p className="flex gap-2">
          <span className="text-indigo-400">POST</span>
          <span className="text-slate-400">/v1/payments</span>
        </p>
        <div className="text-slate-600 mt-3">{'{'}</div>
        <p className="pl-4 flex gap-2">
          <span className="text-slate-400">"amount":</span>
          <span className="text-emerald-400">50000</span>,
        </p>
        <p className="pl-4 flex gap-2">
          <span className="text-slate-400">"currency":</span>
          <span className="text-orange-400">"USD"</span>,
        </p>
        <p className="pl-4 flex gap-2">
          <span className="text-slate-400">"to":</span>
          <span className="text-orange-400">"acct_84h2..."</span>
        </p>
        <div className="text-slate-600">{'}'}</div>
      </div>
      <motion.div 
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        className="absolute bottom-6 right-8 w-1.5 h-3.5 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
      />
    </div>
  </div>
);

// --- MAIN FEATURES COMPONENT ---

const features = [
  {
    title: 'Checking & Savings',
    description: 'FDIC-insured accounts with no monthly fees, no minimum balance, and high-yield savings.',
    size: 'large',
    bg: 'bg-white',
    path: '/platform/banking',
    visualization: <CheckingVisual />,
  },
  {
    title: 'Corporate Cards',
    description: 'Issue physical and virtual cards with granular spending controls and 1.5% cashback.',
    size: 'small',
    bg: 'bg-primary-600 text-white shadow-luxury',
    path: '/platform/cards',
    visualization: <CardsVisual />,
  },
  {
    title: 'Treasury',
    description: 'Put your idle cash to work in low-risk, liquid funds with competitive yields.',
    size: 'medium',
    bg: 'bg-lavender-100/50',
    path: '/platform/treasury',
    visualization: <TreasuryVisual />,
  },
  {
    title: 'Bill Pay',
    description: 'Automate your AP. Sync with QuickBooks, NetSuite, or Xero for seamless accounting.',
    size: 'small',
    bg: 'bg-white',
    path: '/platform/bill-pay',
    visualization: <BillPayVisual />,
  },
  {
    title: 'Venture Debt',
    description: 'Non-dilutive capital to help you scale faster without giving up equity.',
    size: 'medium',
    bg: 'bg-white',
    path: '/platform/debt',
    visualization: <VentureDebtVisual />,
  },
  {
    title: 'API Access',
    description: 'Programmatic banking for developers. Automate everything with our robust API.',
    size: 'large',
    bg: 'bg-white',
    path: '/platform/api',
    visualization: <APIVisual />,
  },
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-lavender-50 overflow-hidden">
      <div className="container-premium">
        {/* Header Section */}
        <div className="max-w-4xl mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-5xl sm:text-7xl font-light tracking-tight text-slate-950">
              The complete financial <span className="font-serif italic text-primary-600">Operating System.</span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed">
              Stop stitching together disconnected tools. fyno.dev integrates every aspect of your business finances into a single, cohesive, software-first platform.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 auto-rows-[420px]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.05,
                duration: 0.8,
                ease: [0.21, 0.45, 0.32, 0.9]
              }}
              className={`
                group relative rounded-[2.5rem] border border-neutral-200/60 flex flex-col overflow-hidden transition-all duration-700
                ${feature.size === 'large' ? 'md:col-span-6 lg:col-span-8' : ''}
                ${feature.size === 'medium' ? 'md:col-span-3 lg:col-span-4' : ''}
                ${feature.size === 'small' ? 'md:col-span-3 lg:col-span-4' : ''}
                ${feature.bg} hover:border-neutral-300 hover:shadow-luxury-hover
              `}
            >
              <Link to={feature.path} className="absolute inset-0 z-20" />
              
              <div className="p-10 flex flex-col h-full relative z-10">
                {/* Content Header */}
                <div className="space-y-3">
                  <h3 className="text-2xl font-medium tracking-tight">{feature.title}</h3>
                  <p className={`text-sm leading-relaxed max-w-[32ch] ${
                    feature.bg.includes('slate-950') ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    {feature.description}
                  </p>
                </div>
                
                {/* Visualization Area */}
                <div className="flex-1 mt-4 relative min-h-0">
                   {feature.visualization}
                </div>

                {/* Action Button */}
                <div className="mt-6">
                   <div className={`
                     group/btn flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300
                     ${feature.bg.includes('slate-950') ? 'text-white/60 hover:text-white' : 'text-slate-900/60 hover:text-slate-950'}
                   `}>
                     <span>Explore Capability</span>
                     <motion.span 
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                     >
                      →
                     </motion.span>
                   </div>
                </div>
              </div>

              {/* Glassy Background Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
