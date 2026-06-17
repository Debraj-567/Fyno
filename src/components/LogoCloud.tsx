import { motion } from 'framer-motion';
import React from 'react';

export const LogoCloud: React.FC = () => {
  const logos = [
    'Linear', 'Vercel', 'Stripe', 'Notion', 'Figma', 'Supabase', 'Airtable', 'GitHub',
    'Linear', 'Vercel', 'Stripe', 'Notion', 'Figma', 'Supabase', 'Airtable', 'GitHub'
  ];

  return (
    <section className="py-24 bg-lavender-50 overflow-hidden border-y border-lavender-100">
      <div className="container-premium">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mb-4">
              Integrated with the best
            </p>
          </motion.div>

          {/* Infinite Moving Ribbon */}
          <div className="relative w-full flex overflow-hidden">
            <motion.div 
              className="flex gap-20 items-center whitespace-nowrap"
              animate={{ x: [0, -1000] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              {logos.map((logo, index) => (
                <div
                  key={index}
                  className="text-2xl font-black text-slate-950/20 hover:text-slate-950 transition-all duration-700 cursor-default tracking-tighter"
                >
                  {logo}
                </div>
              ))}
            </motion.div>
            
            {/* Edge Fades */}
            <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-lavender-50 to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-lavender-50 to-transparent z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
