import React from 'react';

export const Footer: React.FC = () => {
  const footerSections = [
    {
      title: 'Platform',
      links: ['Visibility', 'Control', 'Intelligence', 'Treasury', 'API'],
    },
    {
      title: 'Company',
      links: ['Our Story', 'Careers', 'Press', 'Journal', 'Contact'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Compliance', 'Security'],
    },
  ];

  return (
    <footer className="bg-lavender-50 text-slate-600 py-[12rem] border-t border-lavender-100 overflow-hidden relative">
      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32 pb-32 border-b border-lavender-200">
          
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-luxury">
                  <span className="text-white font-black text-xl">F</span>
                </div>
                <span className="font-display font-bold text-3xl text-slate-950 tracking-tighter">fyno.dev</span>
              </div>
              
              <p className="text-2xl max-w-sm font-medium text-slate-950 leading-[1.3]">
                The Operating System for Finance.
              </p>
              
              <p className="text-body-sm max-w-sm font-medium opacity-60 leading-relaxed">
                fyno.dev is a financial technology company, not a bank. Banking services provided by Choice Financial Group and Evolve Bank & Trust®; Members FDIC.
              </p>
            </div>
            
            <div className="flex gap-10">
              {['Twitter', 'LinkedIn', 'Instagram'].map(s => (
                <a key={s} href="#" className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-950 hover:text-primary-600 transition-all">{s}</a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-10">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-950 opacity-40">{section.title}</h4>
                <ul className="space-y-6">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm font-bold text-slate-600 hover:text-primary-600 transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
             <span>© 2026 fyno.dev Technologies</span>
             <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-950/20" />
             <span className="hidden md:block text-slate-950">San Francisco, CA</span>
          </div>
          
          <div className="flex items-center gap-6 px-6 py-3 rounded-full border border-lavender-200 bg-white shadow-sm">
             <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-950">System Status: Optimal</span>
          </div>
        </div>
      </div>

      {/* Atmospheric Glow Elements */}
      <div className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-primary-600/[0.01] blur-[180px] rounded-full pointer-events-none" />
    </footer>
  );
};

export default Footer;
