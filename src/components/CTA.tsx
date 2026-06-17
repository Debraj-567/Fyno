import { motion } from 'framer-motion';
import React from 'react';

export const CTA: React.FC = () => {
  return (
    <section className="relative py-[15rem] bg-lavender-50 overflow-hidden">
      {/* Cinematic Atmospheric Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#4F46E510,transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-[1000px] h-[1000px] bg-primary-600/5 blur-[180px] rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-premium relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-16"
          >
            <div className="space-y-8">
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary-600">
                The Future of Finance
              </p>
              
              <h2 className="text-display leading-[0.95] text-slate-950 max-w-[12ch] mx-auto">
                Build your company on <span className="text-primary-600">intelligence.</span>
              </h2>
              
              <p className="text-body-lg text-slate-600 max-w-2xl mx-auto font-medium">
                Join 300,000+ world-class teams who have graduated from traditional banking to the software-led operating system for money.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
              <button className="btn-primary !px-12 !py-6 text-xs uppercase tracking-[0.2em]">
                Open your account
              </button>
              <button className="btn-secondary !px-12 !py-6 text-xs uppercase tracking-[0.2em]">
                Contact sales
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
