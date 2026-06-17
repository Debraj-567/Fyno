import { motion } from 'framer-motion';
import React from 'react';

export const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Startup',
      price: '$0',
      description: 'The essential foundation for high-growth startups.',
      useCase: 'Best for seed stage teams.',
      features: [
        'Checking & Savings accounts',
        'Unlimited virtual cards',
        'Domestic & International wires',
        'API access for developers',
      ],
      cta: 'Open Account',
      highlighted: false,
    },
    {
      name: 'Growth',
      price: '$250',
      description: 'Advanced intelligence for scaling global operations.',
      useCase: 'Best for Series A+ companies.',
      features: [
        'Advanced approval workflows',
        'AI-powered expense insights',
        'Priority support & migration',
        'Bulk payment capabilities',
        'Treasury management',
      ],
      cta: 'Get Started',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Bespoke infrastructure for late-stage institutions.',
      useCase: 'Best for public companies.',
      features: [
        'Dedicated account manager',
        'Custom white-glove setup',
        'Enterprise-grade security',
        'Unlimited volume & scale',
        'SLA-backed reliability',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-section bg-white overflow-hidden border-b border-lavender-100">
      <div className="container-premium">
        <div className="text-center max-w-4xl mx-auto mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-lavender-200 shadow-sm mx-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Simple & Transparent</span>
            </div>
            <h2 className="text-display leading-[0.95]">
              Built for <span className="text-slate-400 italic">every stage</span><br /> of your journey.
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative flex flex-col p-12 rounded-[3.5rem] border transition-all duration-700 ${
                plan.highlighted 
                ? 'bg-white text-slate-950 border-primary-600/30 shadow-luxury scale-[1.02] z-10' 
                : 'bg-lavender-50 border-lavender-200 hover:border-lavender-300 shadow-sm'
              }`}
            >
              <div className="flex-1 space-y-12">
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-8 ${plan.highlighted ? 'text-primary-600' : 'text-slate-400'}`}>
                    {plan.useCase}
                  </p>
                  <h3 className="text-4xl font-bold tracking-tight mb-4">{plan.name}</h3>
                  <div className="flex items-baseline gap-2 mb-8">
                     <span className="text-5xl font-bold tracking-tighter">{plan.price}</span>
                     {plan.price !== 'Custom' && <span className="text-sm opacity-40">/mo</span>}
                  </div>
                  <p className={`text-sm leading-relaxed text-slate-500`}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-4 border-t border-lavender-200/50 pt-6 first:border-0 first:pt-0">
                      <svg className={`w-4 h-4 text-primary-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-xs font-bold tracking-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-20">
                <button className={`w-full py-6 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-500 ${
                  plan.highlighted 
                  ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-xl hover:-translate-y-1' 
                  : 'bg-white text-slate-950 border border-lavender-200 hover:bg-lavender-50 shadow-lg hover:-translate-y-1'
                }`}>
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
