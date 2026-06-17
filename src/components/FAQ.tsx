import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'How is fyno.dev different from a bank?',
    answer: 'fyno.dev is a financial technology company, not a bank. Banking services are provided by Choice Financial Group and Evolve Bank & Trust®; Members FDIC. We provide the software, infrastructure, and experience that makes banking actually useful for founders.',
  },
  {
    question: 'Is my money safe with fyno.dev?',
    answer: 'Yes. Your deposits are FDIC-insured through our partner banks up to $250,000 per depositor. Through our sweep networks, we can provide up to $5M in FDIC insurance for your business.',
  },
  {
    question: 'How much does fyno.dev cost?',
    answer: 'fyno.dev is free to open, has no monthly fees, and no minimum balance requirements. We make money through interchange fees when you use your fyno.dev cards and through interest on deposits.',
  },
  {
    question: 'Can I use fyno.dev for my international business?',
    answer: 'fyno.dev is currently available for companies incorporated in the U.S. with a federal EIN. We support founders from all over the world, as long as their company is U.S.-based.',
  },
];

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-section bg-white">
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5">
            <h2 className="text-h2 mb-8">Questions you might have.</h2>
            <p className="text-body-lg text-slate-600 mb-12">
              Everything you need to know about the platform, security, and how we help your business grow.
            </p>
            <button className="btn-secondary">Visit Help Center</button>
          </div>
          
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="border-b border-lavender-200 last:border-0"
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="w-full py-8 flex justify-between items-center text-left group"
                >
                  <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-primary-600 transition-colors">
                    {faq.question}
                  </span>
                  <span className={`text-2xl transition-transform duration-500 ${activeIndex === index ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-slate-600 leading-relaxed max-w-2xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
