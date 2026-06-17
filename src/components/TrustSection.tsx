import React from 'react';
import { motion } from 'framer-motion';

export const TrustSection: React.FC = () => {
  return (
    <section className="py-section bg-lavender-50 text-slate-950 overflow-hidden relative">
      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-lavender-200 shadow-luxury backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Enterprise Grade Security</span>
            </div>
            
            <h2 className="text-display leading-tight text-slate-950">
              Your trust is our <span className="text-primary-600">priority.</span>
            </h2>
            
            <p className="text-body-lg text-slate-600">
              We employ rigorous security protocols and partner with established financial institutions to ensure your capital is always protected.
            </p>

            <div className="grid grid-cols-2 gap-12 pt-8">
              <div className="space-y-4">
                <p className="text-3xl font-bold text-slate-950">256-bit</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">AES Encryption</p>
              </div>
              <div className="space-y-4">
                <p className="text-3xl font-bold text-slate-950">SOC 2</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Type II Compliant</p>
              </div>
              <div className="space-y-4">
                <p className="text-3xl font-bold text-slate-950">$5M</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">FDIC Insurance</p>
              </div>
              <div className="space-y-4">
                <p className="text-3xl font-bold text-slate-950">24/7</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Fraud Monitoring</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] bg-white border border-lavender-100 shadow-luxury p-12 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.05),transparent)]" />
               <div className="relative z-10 text-center space-y-8">
                 <div className="w-24 h-24 rounded-3xl bg-lavender-50 border border-lavender-100 flex items-center justify-center mx-auto mb-8 shadow-glow-blue">
                   <svg className="w-12 h-12 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                   </svg>
                 </div>
                 <p className="text-xl font-bold text-slate-950">Multi-Layered Protection</p>
                 <p className="text-sm text-slate-600 max-w-xs mx-auto leading-relaxed">
                   From two-factor authentication to advanced anomaly detection, we keep your account safe at every layer.
                 </p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary-600/5 blur-[150px] rounded-full translate-x-1/3 translate-y-1/3" />
    </section>
  );
};

export default TrustSection;
