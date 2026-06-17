import React from 'react';
import { motion } from 'framer-motion';

const articles = [
  {
    category: 'Founding',
    title: 'How to structure your first venture round.',
    author: 'Karri Saarinen',
    date: 'Jan 12, 2026',
    image: 'bg-primary-50'
  },
  {
    category: 'Operations',
    title: 'Mastering the art of capital efficiency.',
    author: 'Paul Copplestone',
    date: 'Feb 04, 2026',
    image: 'bg-neutral-100'
  },
  {
    category: 'Intelligence',
    title: 'Why AI is the next frontier for CFOs.',
    author: 'Sarah Drasner',
    date: 'Mar 15, 2026',
    image: 'bg-slate-900'
  },
  {
    category: 'Treasury',
    title: 'The mechanics of modern yield management.',
    author: 'Guillermo Rauch',
    date: 'Apr 22, 2026',
    image: 'bg-green-50'
  }
];

export const ResourcesPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-48 pb-32">
      <div className="container-premium">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24 pb-12 border-b border-neutral-300">
          <div className="max-w-3xl space-y-8">
            <h1 className="text-display-lg leading-[0.9]">The <span className="text-slate-400">Journal.</span></h1>
            <p className="text-body-lg text-slate-600">Insights, stories, and tactical advice from the founders and operators building the future.</p>
          </div>
          <div className="flex gap-4">
             {['All', 'Founding', 'Operations', 'Intelligence'].map(cat => (
               <button key={cat} className="px-6 py-2 rounded-full border border-neutral-300 text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-colors">{cat}</button>
             ))}
          </div>
        </div>

        {/* FEATURED ARTICLE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 group cursor-pointer">
           <div className="lg:col-span-8 aspect-video rounded-[3rem] bg-slate-950 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60" />
              <div className="absolute bottom-12 left-12 right-12 text-white space-y-4">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-primary-400">Featured</span>
                 <h2 className="text-4xl font-bold max-w-2xl group-hover:text-primary-400 transition-colors">The Operating System for Finance: A New Paradigm for High-Growth Startups.</h2>
              </div>
           </div>
           <div className="lg:col-span-4 flex flex-col justify-center space-y-8">
              <p className="text-slate-500 text-sm font-medium">LATEST FROM THE JOURNAL</p>
              <h3 className="text-2xl font-bold leading-tight">Why banking as we know it is being replaced by software-first infrastructure.</h3>
              <p className="text-slate-600 leading-relaxed">Traditional financial institutions were built on ledger systems from the 70s. We're rebuilding that core in code.</p>
              <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-3">Read Article →</button>
           </div>
        </div>

        {/* ARTICLE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {articles.map((art, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className={`aspect-[4/5] rounded-[2rem] ${art.image} mb-8 transition-transform duration-500 group-hover:scale-[1.02] overflow-hidden relative shadow-sm`}>
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{art.category}</span>
                <h3 className="text-xl font-bold leading-tight group-hover:text-primary-600 transition-colors">{art.title}</h3>
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                   <span>{art.author}</span>
                   <span>{art.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
