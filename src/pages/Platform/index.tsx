import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, Routes, Route } from 'react-router-dom';
import {
  BankingDetail,
  PaymentsDetail,
  TreasuryDetail,
  ApprovalsDetail,
  AnalyticsDetail,
  AIDetail,
  CardsDetail,
  DebtDetail,
  APIDetail,
  DemoPage,
  CaseStudiesPage,
  ContactPage,
} from './Details';

// --- PLATFORM HERO ---
const PlatformHero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const y3 = useTransform(scrollY, [0, 500], [0, -50]);
  const rotate = useTransform(scrollY, [0, 500], [0, 5]);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-32 pb-20">
      <div className="container-premium grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-neutral-300 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">The Operating System</span>
          </div>
          <h1 className="text-display-lg leading-[0.95] tracking-tight">
            One Operating System<br />
            <span className="text-slate-400">For Modern Finance.</span>
          </h1>
          <p className="text-body-lg text-slate-600 max-w-lg">
            Manage accounts, payments, approvals, treasury, forecasting, and operational intelligence from a single platform.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to="/platform/demo" className="btn-primary">Explore Platform</Link>
            <Link to="/platform/demo" className="btn-secondary">Watch Demo</Link>
          </div>
        </motion.div>

        {/* Floating Ecosystem */}
        <div className="relative h-[600px] hidden lg:block">
          <motion.div style={{ y: y1, rotate }} className="absolute top-10 left-0 w-64 p-6 glass-card rounded-3xl shadow-2xl">
            <div className="flex justify-between items-start mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold">M</div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Treasury</span>
            </div>
            <p className="text-2xl font-bold mb-1">$2.4M</p>
            <p className="text-[10px] text-green-600 font-bold">+12.4% Yield</p>
          </motion.div>

          <motion.div style={{ y: y2 }} className="absolute top-40 right-10 w-72 p-8 glass-card rounded-[2.5rem] border-primary-500/20 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
               <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs">✓</div>
               <p className="text-xs font-bold">Approval Granted</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 mb-4">
              <p className="text-[10px] text-slate-400 mb-1">Vendor Payment</p>
              <p className="text-sm font-bold">$12,400.00 to AWS</p>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-primary-500" />
            </div>
          </motion.div>

          <motion.div style={{ y: y3 }} className="absolute bottom-20 left-20 w-80 p-6 glass-card rounded-3xl shadow-2xl">
             <div className="flex items-center gap-3 mb-4">
               <span className="text-sm">✨</span>
               <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-700">AI Recommendation</p>
             </div>
             <p className="text-xs leading-relaxed text-slate-600">
               Optimize cash flow by moving <span className="text-primary-600 font-bold">$500K</span> to Treasury.
             </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- PLATFORM OVERVIEW ---
const PlatformOverview: React.FC = () => {
  const capabilities = [
    { title: 'Banking', path: '/platform/banking', icon: '🏦', desc: 'Full-stack business banking.' },
    { title: 'Payments', path: '/platform/payments', icon: '💸', desc: 'Global payment infrastructure.' },
    { title: 'Treasury', path: '/platform/treasury', icon: '📈', desc: 'Automated yield management.' },
    { title: 'Approvals', path: '/platform/approvals', icon: '🛡️', desc: 'Granular control workflows.' },
    { title: 'Analytics', path: '/platform/analytics', icon: '📊', desc: 'Real-time financial data.' },
    { title: 'AI Intelligence', path: '/platform/ai', icon: '✨', desc: 'Predictive financial engine.' },
  ];

  return (
    <section className="py-section bg-white">
      <div className="container-premium">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <Link 
              key={i} 
              to={cap.path}
              className="group p-10 rounded-[2.5rem] border border-neutral-200 bg-white/30 hover:bg-white hover:shadow-luxury hover:-translate-y-1 transition-all duration-500"
            >
              <div className="text-4xl mb-8 group-hover:scale-110 transition-transform duration-500 origin-left">{cap.icon}</div>
              <h3 className="text-h3 mb-4">{cap.title}</h3>
              <p className="text-slate-500 text-sm">{cap.desc}</p>
              <div className="mt-12 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-950 transition-colors">
                Explore {cap.title} →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- VISIBILITY SECTION ---
const VisibilitySection: React.FC = () => {
  return (
    <section className="py-section bg-white relative overflow-hidden">
      <div className="container-premium relative z-10">
        <div className="max-w-3xl mb-24">
          <h2 className="text-display mb-8">See Everything.<br />Control Everything.</h2>
          <p className="text-body-lg text-slate-600">A unified view of your entire financial stack. No silos. No delays.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: 'Accounts', value: '12 Active' },
                { label: 'Vendors', value: '84 Tracked' },
                { label: 'Transactions', value: '2.4K /mo' },
                { label: 'Payments', value: '$12.4M' },
                { label: 'Cash Position', value: '$45.2M' },
                { label: 'Runway', value: '24 Months' },
              ].map((item, i) => (
                <Link 
                  key={i} 
                  to="/platform/analytics"
                  className="p-8 glass-card rounded-3xl hover:bg-white transition-colors group"
                >
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{item.label}</p>
                  <p className="text-2xl font-bold text-slate-950 group-hover:text-primary-600 transition-colors">{item.value}</p>
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 flex items-center">
             <div className="p-10 bg-primary-600 text-white rounded-[3rem] w-full shadow-luxury">
                <p className="text-sm font-medium mb-8 opacity-60">Real-time pulse</p>
                <div className="space-y-6">
                   {[80, 40, 60, 90].map((h, i) => (
                     <div key={i} className="space-y-2">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                           <span>Layer {i+1}</span>
                           <span>{h}%</span>
                        </div>
                        <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             whileInView={{ width: `${h}%` }}
                             className="h-full bg-white" 
                           />
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- AUTOMATION SECTION ---
const AutomationSection: React.FC = () => {
  const nodes = [
    { label: 'Detection', desc: 'AI identifies payment patterns.' },
    { label: 'Categorization', desc: 'Automatic GL coding & mapping.' },
    { label: 'Approval', desc: 'Multi-stage hierarchy workflows.' },
    { label: 'Execution', desc: 'Secure fund disbursement.' },
    { label: 'Reporting', desc: 'Real-time reconciliation.' },
  ];

  return (
    <section className="py-section bg-white overflow-hidden">
      <div className="container-premium text-center mb-24">
        <h2 className="text-display mb-8">Automate Without<br />Losing Control.</h2>
      </div>

      <div className="container-premium">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative">
          {nodes.map((node, i) => (
            <React.Fragment key={i}>
              <Link 
                to="/platform/approvals"
                className="w-full lg:w-48 p-8 border border-lavender-100 rounded-[2rem] bg-white/20 hover:bg-white hover:shadow-luxury transition-all text-center group"
              >
                <p className="text-sm font-bold mb-3">{node.label}</p>
                <p className="text-[10px] text-slate-500 leading-relaxed">{node.desc}</p>
              </Link>
              {i < nodes.length - 1 && (
                <div className="hidden lg:block w-px h-8 lg:w-12 lg:h-px bg-lavender-200" />
              )}
            </React.Fragment>
          ))}
          {/* Decorative line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-neutral-100 -z-10 hidden lg:block" />
        </div>
      </div>
    </section>
  );
};

// --- INTELLIGENCE SECTION ---
const IntelligenceSection: React.FC = () => {
  return (
    <section className="py-section bg-lavender-50 text-slate-950 overflow-hidden">
      <div className="container-premium grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-display leading-tight mb-8">Predict What<br />Happens Next.</h2>
          <p className="text-body-lg text-slate-600 mb-12">Turn historical data into a predictive engine for your business growth.</p>
          
          <div className="space-y-4">
            {[
              { label: 'Cash Flow Forecast', value: '+14% Expected', color: 'text-green-600' },
              { label: 'Risk Indicator', value: 'Low Volatility', color: 'text-primary-600' },
              { label: 'Optimization', value: '$42K Potential', color: 'text-primary-600' },
            ].map((insight, i) => (
              <Link 
                key={i} 
                to="/platform/ai"
                className="flex items-center justify-between p-6 bg-white border border-lavender-200 rounded-2xl hover:shadow-luxury transition-colors group"
              >
                <span className="text-sm font-medium">{insight.label}</span>
                <span className={`text-xs font-bold ${insight.color}`}>{insight.value}</span>
              </Link>
            ))}
          </div>
        </div>
        
        <div className="relative aspect-square">
           <div className="absolute inset-0 bg-primary-600/5 blur-[100px] rounded-full" />
           <div className="relative h-full w-full border border-lavender-200 rounded-[4rem] p-12 flex flex-col justify-end bg-white shadow-luxury">
              <div className="flex items-end gap-2 h-64">
                {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    className="flex-1 bg-primary-600/20 rounded-t-lg border-t border-primary-600/40"
                  />
                ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

// --- ARCHITECTURE SECTION ---
const ArchitectureSection: React.FC = () => {
  const nodes = [
    { label: 'Banking', path: '/platform/banking' },
    { label: 'Treasury', path: '/platform/treasury' },
    { label: 'Analytics', path: '/platform/analytics' },
    { label: 'AI', path: '/platform/ai' },
    { label: 'Payments', path: '/platform/payments' },
    { label: 'Operations', path: '/platform/approvals' },
  ];

  return (
    <section className="py-section bg-white overflow-hidden">
      <div className="container-premium text-center mb-24">
        <h2 className="text-h2">Platform Architecture</h2>
      </div>
      <div className="container-premium flex flex-wrap justify-center gap-6">
        {nodes.map((node, i) => (
          <Link
            key={i}
            to={node.path}
            className="px-10 py-6 glass-card rounded-2xl hover:scale-105 transition-all group relative overflow-hidden"
          >
            <span className="relative z-10 font-bold tracking-tight">{node.label}</span>
            <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        ))}
      </div>
    </section>
  );
};

// --- FEATURE ECOSYSTEM (Bento Grid) ---
const FeatureEcosystem: React.FC = () => {
  return (
    <section className="py-section bg-white">
      <div className="container-premium">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
          <Link to="/platform/banking" className="md:col-span-2 md:row-span-2 p-12 bg-white rounded-[3rem] overflow-hidden relative group">
             <div className="relative z-10">
               <h3 className="text-3xl font-bold mb-4">Core Banking</h3>
               <p className="text-slate-500 max-w-xs">Built on pure software for founders who move fast.</p>
             </div>
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-lavender-100/30 translate-x-10 translate-y-10 rounded-full group-hover:scale-110 transition-transform duration-700" />
          </Link>
          <Link to="/platform/payments" className="md:col-span-2 p-10 bg-primary-600 text-white rounded-[2.5rem] flex flex-col justify-between group">
             <h3 className="text-xl font-bold">Global Rails</h3>
             <p className="text-lavender-100 text-sm">Move money to 180+ countries instantly.</p>
          </Link>
          <Link to="/platform/treasury" className="p-8 border border-neutral-200 rounded-[2rem] flex flex-col justify-between hover:shadow-luxury transition-all">
             <h3 className="font-bold">Yield</h3>
             <span className="text-4xl">📈</span>
          </Link>
          <Link to="/platform/ai" className="p-8 border border-neutral-200 rounded-[2rem] flex flex-col justify-between hover:shadow-luxury transition-all bg-primary-50">
             <h3 className="font-bold">Forecast</h3>
             <span className="text-4xl">✨</span>
          </Link>
          <Link to="/platform/analytics" className="md:col-span-2 p-12 bg-neutral-100 rounded-[3rem] flex items-center justify-between group overflow-hidden">
             <div>
               <h3 className="text-2xl font-bold mb-2">Deep Insights</h3>
               <p className="text-sm text-slate-500">Every byte of data at your disposal.</p>
             </div>
             <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform duration-500">📊</div>
          </Link>
        </div>
      </div>
    </section>
  );
};

// --- CUSTOMER STORIES ---
const CustomerStories: React.FC = () => {
  const stories = [
    { name: 'Linear', founder: 'Karri Saarinen', quote: 'The best financial UX in the market.' },
    { name: 'Vercel', founder: 'Guillermo Rauch', quote: 'Reliable, scalable, and beautifully designed.' },
    { name: 'Supabase', founder: 'Paul Copplestone', quote: 'It understands how modern companies work.' },
  ];

  return (
    <section className="py-section bg-white overflow-hidden">
      <div className="container-premium mb-20">
         <h2 className="text-h2">The platform of choice for world-class teams.</h2>
      </div>
      <div className="container-premium grid grid-cols-1 lg:grid-cols-3 gap-12">
        {stories.map((story, i) => (
          <Link 
            key={i} 
            to="/platform/case-studies"
            className="p-12 glass-card rounded-[3rem] space-y-8 hover:-translate-y-2 transition-transform duration-500"
          >
            <div className="h-8 flex items-center">
              <span className="text-2xl font-black tracking-tighter">{story.name}</span>
            </div>
            <p className="text-xl font-medium leading-relaxed italic text-slate-800">"{story.quote}"</p>
            <div>
              <p className="text-sm font-bold">{story.founder}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Founder, {story.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

// --- METRICS ---
const MetricsSection: React.FC = () => {
  const metrics = [
    { label: 'Processed', value: '$120B+' },
    { label: 'Businesses', value: '300K+' },
    { label: 'Reliability', value: '99.99%' },
    { label: 'Countries', value: '180+' },
  ];

  return (
    <section className="py-section bg-white border-y border-neutral-200">
      <div className="container-premium">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {metrics.map((m, i) => (
            <Link key={i} to="/platform/analytics" className="group">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">{m.label}</p>
              <p className="text-5xl font-bold tracking-tight text-slate-950 group-hover:text-primary-600 transition-colors">{m.value}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- PLATFORM CTA ---
const PlatformCTA: React.FC = () => {
  return (
    <section className="py-section bg-white">
      <div className="container-premium text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-12"
        >
          <h2 className="text-display leading-tight">Build With Complete<br />Financial Intelligence.</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/platform/demo" className="btn-primary">Start Free</Link>
            <Link to="/platform/demo" className="btn-secondary">Book Demo</Link>
            <Link to="/platform/contact" className="px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] border border-transparent hover:border-neutral-300 rounded-xl transition-all">Contact Sales</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const PlatformMain = () => (
  <>
    <PlatformHero />
    <PlatformOverview />
    <VisibilitySection />
    <AutomationSection />
    <IntelligenceSection />
    <ArchitectureSection />
    <FeatureEcosystem />
    <CustomerStories />
    <MetricsSection />
    <PlatformCTA />
  </>
);

export const PlatformPage: React.FC = () => {
  return (
    <div className="bg-white">
      <Routes>
        <Route index element={<PlatformMain />} />
        <Route path="banking" element={<BankingDetail />} />
        <Route path="cards" element={<CardsDetail />} />
        <Route path="treasury" element={<TreasuryDetail />} />
        <Route path="bill-pay" element={<PaymentsDetail />} />
        <Route path="payments" element={<PaymentsDetail />} />
        <Route path="debt" element={<DebtDetail />} />
        <Route path="api" element={<APIDetail />} />
        <Route path="approvals" element={<ApprovalsDetail />} />
        <Route path="analytics" element={<AnalyticsDetail />} />
        <Route path="ai" element={<AIDetail />} />
        <Route path="demo" element={<DemoPage />} />
        <Route path="case-studies" element={<CaseStudiesPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<PlatformMain />} />
      </Routes>
    </div>
  );
};

export default PlatformPage;
