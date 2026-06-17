import React, { useState } from 'react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: 'fyno.dev',
    price: '$0',
    description: 'The standard for startups. Everything you need to get off the ground.',
    features: ['Checking & Savings', 'Corporate Cards', 'Global Payments', 'API Access'],
    cta: 'Open Account',
    popular: false
  },
  {
    name: 'fyno.dev Plus',
    price: '$250',
    description: 'For growing teams that need more control and higher yield.',
    features: ['Priority Support', 'Custom Approvals', 'Advanced Treasury', 'Enhanced Yield'],
    cta: 'Upgrade to Plus',
    popular: true
  }
];

export const PricingPage: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="bg-white min-h-screen pt-48 pb-32">
      <div className="container-premium">
        <div className="text-center space-y-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h1 className="text-display-lg leading-[0.9]">Simple, transparent <span className="text-slate-400">pricing.</span></h1>
            <p className="text-body-lg text-slate-600 max-w-2xl mx-auto">
              No monthly fees. No minimum balances. No hidden costs. We only win when you scale.
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-4">
             <span className={`text-sm font-bold ${!isAnnual ? 'text-slate-950' : 'text-slate-400'}`}>Monthly</span>
             <button 
               onClick={() => setIsAnnual(!isAnnual)}
               className="w-14 h-8 bg-slate-200 rounded-full relative p-1 transition-colors"
             >
               <motion.div 
                 animate={{ x: isAnnual ? 24 : 0 }}
                 className="w-6 h-6 bg-slate-950 rounded-full shadow-sm"
               />
             </button>
             <span className={`text-sm font-bold ${isAnnual ? 'text-slate-950' : 'text-slate-400'}`}>Annually</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-32">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-16 rounded-[3rem] border ${plan.popular ? 'bg-lavender-50 border-primary-600/30 shadow-luxury' : 'bg-white border-lavender-100'} relative overflow-hidden group`}
            >
              {plan.popular && (
                <div className="absolute top-8 right-8 px-4 py-1 bg-primary-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                  Recommended
                </div>
              )}
              
              <div className="space-y-12 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-950">{plan.name}</h3>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-6xl font-bold tracking-tight text-slate-950">{plan.price}</span>
                    <span className="text-sm opacity-60 text-slate-600">/mo</span>
                  </div>
                  <p className={`text-lg leading-relaxed mb-12 ${plan.popular ? 'text-slate-600' : 'text-slate-500'}`}>
                    {plan.description}
                  </p>
                  <ul className="space-y-6">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-4 font-medium text-slate-700">
                        <svg className={`w-5 h-5 text-primary-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className={`w-full py-6 rounded-2xl font-bold transition-all duration-500 ${plan.popular ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-luxury' : 'bg-white text-slate-950 border border-lavender-200 hover:bg-lavender-50 shadow-sm'}`}>
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FEE TABLE (Editorial Style) */}
        <div className="max-w-4xl mx-auto py-24 border-t border-neutral-300">
           <h2 className="text-3xl font-bold mb-16">The $0 Platform.</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { label: 'Monthly Fee', value: '$0' },
                { label: 'Minimum Balance', value: '$0' },
                { label: 'Account Opening', value: '$0' },
                { label: 'Overdraft Fees', value: '$0' },
                { label: 'Domestic Wires', value: '$0' },
                { label: 'International Wires', value: '$0' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-6 border-b border-neutral-200">
                   <span className="text-lg font-medium text-slate-600">{item.label}</span>
                   <span className="text-xl font-bold text-slate-950">{item.value}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
