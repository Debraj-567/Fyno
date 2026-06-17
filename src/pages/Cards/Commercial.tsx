import React from 'react';
import { motion } from 'framer-motion';

export const CommercialPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 overflow-hidden">
      <div className="container-premium">
        {/* SHARED ELEMENT: The Card */}
        <div className="flex justify-center mb-32">
          <motion.div
            layoutId="card-commercial"
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[800px] max-w-full aspect-[1.586/1] rounded-[3rem] bg-gradient-to-br from-slate-900 to-black shadow-[0_60px_120px_-20px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden group"
          >
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)]" />
            <div className="p-14 h-full flex flex-col justify-between relative z-10">
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4">
                    <span className="text-slate-950 font-black text-2xl">F</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em]">Commercial</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-neutral-700 uppercase tracking-widest mb-2">Infinite</p>
                  <div className="flex gap-2 justify-end">
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md" />
                    <div className="w-8 h-8 rounded-full bg-white/5 backdrop-blur-md" />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-end">
                <div className="space-y-6">
                  <p className="text-3xl font-medium text-white tracking-[0.25em]">•••• •••• •••• 1024</p>
                  <div className="flex gap-12">
                    <div>
                      <p className="text-[10px] uppercase text-slate-500 tracking-tighter mb-2">Cardholder</p>
                      <p className="text-sm font-bold text-white uppercase tracking-widest">Jameson Sterling</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500 tracking-tighter mb-2">Expires</p>
                      <p className="text-sm font-bold text-white tracking-widest">12/28</p>
                    </div>
                  </div>
                </div>
                <div className="w-16 h-10 rounded-lg bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border border-yellow-500/30 flex items-center justify-center">
                  <div className="w-8 h-5 rounded-sm bg-yellow-500/40" />
                </div>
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
            Corporate spending reimagined.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            The world's most advanced commercial card, built specifically for the needs of scaling startups and global enterprises.
          </p>
        </motion.div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          {[
            { title: 'Unlimited virtual cards', desc: 'Issue cards for every vendor, employee, and recurring expense instantly.' },
            { title: 'Spend controls', desc: 'Set granular limits by day, month, or merchant category with real-time enforcement.' },
            { title: 'Team permissions', desc: 'Multi-layered approval workflows that scale with your organizational structure.' },
            { title: 'Approval workflows', desc: 'Streamline requests with automated routing based on amount and department.' },
            { title: 'Expense automation', desc: 'Real-time receipt matching and automated accounting sync with GL codes.' },
            { title: 'Merchant intelligence', desc: 'Automatic subscription detection and vendor-level insights.' },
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

        {/* INTERACTIVE SECTION: Spending Graph */}
        <div className="mt-32 p-12 rounded-[3rem] bg-slate-950 text-white overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <span className="px-4 py-2 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-widest border border-white/10">Analytics Dashboard</span>
              <h2 className="text-5xl font-bold leading-tight">Merchant Intelligence & Analytics</h2>
              <p className="text-slate-400 leading-relaxed">
                Gain deep visibility into where every dollar goes. Our AI categorizes transactions and identifies saving opportunities across your entire vendor stack.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'AWS Cloud Services', value: '$12,450.00', color: 'bg-primary-500' },
                  { label: 'OpenAI API', value: '$8,200.40', color: 'bg-green-500' },
                  { label: 'GitHub Enterprise', value: '$2,100.00', color: 'bg-purple-500' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${item.color}`} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <span className="text-sm font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Animated Graph Placeholder */}
            <div className="h-[400px] flex items-end gap-4">
              {[60, 40, 80, 50, 90, 70, 100, 65, 85, 55, 75, 95].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05, duration: 1 }}
                  className="flex-1 bg-gradient-to-t from-primary-600/40 to-primary-400 rounded-t-lg"
                />
              ))}
            </div>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600/10 blur-[150px] rounded-full" />
        </div>
      </div>
    </div>
  );
};
