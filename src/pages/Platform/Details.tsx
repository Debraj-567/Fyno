import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- SHARED UI COMPONENTS ---
const Badge = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-neutral-300 shadow-sm mb-10">
    <span className="w-2 h-2 rounded-full bg-primary-500" />
    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{children}</span>
  </div>
);

// --- 1. CHECKING & SAVINGS DETAIL ---
export const BankingDetail = () => {
  return (
    <div className="bg-white min-h-screen pt-40 pb-20 overflow-hidden">
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <Badge>Banking</Badge>
            <h1 className="text-display-lg leading-[0.9] mb-8">Accounts Built<br />For Operators.</h1>
            <p className="text-xl text-slate-600 mb-12 max-w-lg leading-relaxed">
              Open FDIC-insured accounts in seconds. Manage millions with the same ease as a personal balance. No fees, no friction, just pure software.
            </p>
            <div className="space-y-6">
              {[
                "Zero monthly maintenance fees",
                "20+ checking accounts for budgeting",
                "FDIC insurance up to $5M through partner banks",
                "Instant internal transfers"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center text-[10px] text-white">✓</div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
             <div className="absolute inset-0 bg-primary-500/5 blur-[120px] rounded-full" />
             <div className="relative p-12 glass-card rounded-[3rem] border-lavender-200 shadow-luxury">
                <div className="flex justify-between items-end mb-12">
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Balance</p>
                      <p className="text-5xl font-bold tracking-tight text-slate-950">$2,402,400.00</p>
                   </div>
                   <div className="text-right">
                      <p className="text-xs font-bold text-green-600">+1.2% this week</p>
                   </div>
                </div>
                <div className="space-y-4">
                   {[
                     { label: 'Operational Checking', bal: '$1.2M', color: 'bg-primary-600' },
                     { label: 'Payroll Reserve', bal: '$400K', color: 'bg-primary-400' },
                     { label: 'Tax Savings', bal: '$802K', color: 'bg-lavender-200' },
                   ].map((acc, i) => (
                     <motion.div 
                       key={i} 
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: i * 0.1 }}
                       className="p-6 bg-white rounded-2xl flex justify-between items-center group cursor-pointer hover:bg-lavender-50 transition-colors border border-transparent hover:border-lavender-100"
                     >
                       <div className="flex items-center gap-4">
                         <div className={`w-2 h-10 rounded-full ${acc.color}`} />
                         <p className="font-bold text-slate-800">{acc.label}</p>
                       </div>
                       <p className="font-bold text-slate-950">{acc.bal}</p>
                     </motion.div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 2. CORPORATE CARDS DETAIL ---
export const CardsDetail = () => {
  return (
    <div className="bg-lavender-50 min-h-screen pt-40 pb-20 overflow-hidden">
      <div className="container-premium">
        <div className="text-center max-w-3xl mx-auto mb-32">
          <Badge>Corporate Cards</Badge>
          <h1 className="text-display leading-tight mb-8">Precision Controls.<br /><span className="text-primary-600 italic">Zero Waste.</span></h1>
          <p className="text-lg text-slate-600">Issue physical and virtual cards with granular limits, real-time receipts, and 1.5% cashback on every spend.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 p-12 bg-white border border-lavender-200 rounded-[3rem] overflow-hidden relative group shadow-luxury">
              <div className="relative z-10 flex flex-col h-full justify-between">
                 <h3 className="text-3xl font-bold mb-12 text-slate-950">Virtual Management</h3>
                 <div className="space-y-4 max-w-md">
                    {[
                      { name: 'Marketing / Meta', limit: '$50,000/mo', active: true },
                      { name: 'SaaS / AWS', limit: '$12,000/mo', active: true },
                      { name: 'Travel / Airbnb', limit: '$5,000', active: false },
                    ].map((card, i) => (
                      <div key={i} className="p-6 rounded-2xl bg-lavender-50/50 border border-lavender-100 flex justify-between items-center">
                         <div>
                            <p className="text-sm font-bold text-slate-950">{card.name}</p>
                            <p className="text-[10px] text-slate-500 uppercase tracking-widest">{card.limit}</p>
                         </div>
                         <div className={`w-10 h-6 rounded-full p-1 transition-colors ${card.active ? 'bg-green-500' : 'bg-slate-300'}`}>
                            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${card.active ? 'translate-x-4' : ''}`} />
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 blur-[100px] -translate-y-1/2 translate-x-1/2 rounded-full" 
              />
           </div>

           <div className="p-12 bg-primary-600 rounded-[3rem] text-white flex flex-col justify-between shadow-luxury">
              <div>
                <h3 className="text-3xl font-bold mb-4">1.5%</h3>
                <p className="font-medium text-lavender-100 leading-tight">Cashback on everything. No categories. No caps. Automatic reinvestment.</p>
              </div>
              <div className="text-6xl">💳</div>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- 3. TREASURY DETAIL ---
export const TreasuryDetail = () => {
  return (
    <div className="bg-lavender-50 min-h-screen pt-40 pb-20">
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5">
            <Badge>Treasury</Badge>
            <h1 className="text-display-lg leading-[0.95] mb-10">Put Idle Cash<br />To Work.</h1>
            <p className="text-xl text-slate-600 mb-12">Automatically move excess operational cash into low-risk, highly liquid funds that yield competitive returns.</p>
            
            <div className="p-10 bg-white rounded-[2.5rem] shadow-luxury border border-lavender-200">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Estimated Annual Yield</p>
               <p className="text-6xl font-bold tracking-tight text-primary-600">$142,400</p>
               <p className="text-sm text-slate-500 mt-4 italic">*Based on current market rates and $2.8M treasury balance.</p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
             <div className="p-12 glass-card bg-white border border-lavender-200 rounded-[3rem] space-y-12 shadow-luxury">
                <div className="flex justify-between items-center">
                   <h3 className="text-2xl font-bold text-slate-950">Fund Allocation</h3>
                   <div className="flex gap-2">
                      <div className="px-3 py-1 bg-primary-600 text-white text-[10px] font-bold rounded-full">Automated</div>
                   </div>
                </div>
                <div className="relative h-64 flex items-end gap-3">
                   {[40, 70, 50, 90, 60, 85, 45, 100].map((h, i) => (
                     <div key={i} className="flex-1 relative group">
                        <motion.div 
                          initial={{ height: 0 }} 
                          whileInView={{ height: `${h}%` }}
                          transition={{ delay: i * 0.05, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full bg-primary-600/10 rounded-t-xl group-hover:bg-primary-600/30 transition-colors"
                        />
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[8px] font-bold text-slate-400 uppercase tracking-tighter">M{i+1}</div>
                     </div>
                   ))}
                </div>
                <div className="pt-12 border-t border-lavender-100 grid grid-cols-2 gap-12">
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Portfolio Grade</p>
                      <p className="text-xl font-bold text-slate-950">Aaa-rated</p>
                   </div>
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Liquidity</p>
                      <p className="text-xl font-bold text-slate-950">T+1 Day</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 4. BILL PAY DETAIL ---
export const PaymentsDetail = () => {
  return (
    <div className="bg-white min-h-screen pt-40 pb-20">
      <div className="container-premium">
        <div className="max-w-4xl mx-auto text-center mb-24">
           <Badge>Bill Pay</Badge>
           <h1 className="text-display mb-8">Automate AP.<br />Eliminate Errors.</h1>
           <p className="text-xl text-slate-600">Scan invoices, automate approvals, and sync every payment to your GL in real-time. No manual data entry, ever.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
           {[
             { title: 'Smart Extraction', desc: 'AI automatically reads vendors, amounts, and dates from PDF uploads.', icon: '📄' },
             { title: 'GL Sync', desc: 'Instant mapping to QuickBooks, NetSuite, and Xero with zero lag.', icon: '🔄' },
             { title: 'Global Rails', desc: 'Pay vendors in 180+ countries via local rails or SWIFT.', icon: '🌍' },
             { title: 'Approval Chains', desc: 'Route bills to department heads based on granular rules.', icon: '🛡️' },
           ].map((feature, i) => (
             <div key={i} className="p-10 border border-lavender-200 rounded-[2.5rem] bg-lavender-50/30 hover:bg-white hover:shadow-luxury transition-all duration-500 group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform origin-left">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-slate-950">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

// --- 5. APPROVALS DETAIL ---
export const ApprovalsDetail = () => {
  const approvalSteps = [
    { label: 'Submitted', desc: 'Invoices and reimbursements enter the queue.' },
    { label: 'Reviewed', desc: 'Rules route each request to the right owner.' },
    { label: 'Approved', desc: 'Clean audit trails stay attached to every action.' },
  ];

  return (
    <div className="bg-lavender-50 min-h-screen pt-40 pb-20 overflow-hidden">
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <Badge>Approvals</Badge>
            <h1 className="text-display mb-10 text-slate-950">Control Spend<br />Without Slowdowns.</h1>
            <p className="text-xl text-slate-600 mb-12 max-w-xl leading-relaxed">
              Build approval policies that match your operating model, from department budgets to vendor thresholds and emergency exceptions.
            </p>
            <div className="space-y-4">
              {approvalSteps.map((step, i) => (
                <div key={step.label} className="p-6 bg-white border border-lavender-100 rounded-2xl flex gap-5 items-start shadow-sm hover:shadow-luxury transition-shadow">
                  <div className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold">{i + 1}</div>
                  <div>
                    <p className="font-bold text-slate-950">{step.label}</p>
                    <p className="text-sm text-slate-500 mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary-500/5 blur-[120px] rounded-full" />
            <div className="relative p-10 bg-white border border-lavender-200 rounded-[3rem] shadow-luxury">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8">Live Queue</p>
              {[
                { vendor: 'AWS', amount: '$12,400', status: 'Needs CFO' },
                { vendor: 'Figma', amount: '$2,160', status: 'Approved' },
                { vendor: 'Rippling', amount: '$8,920', status: 'Legal Review' },
              ].map((item, i) => (
                <motion.div
                  key={item.vendor}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-lavender-50/50 mb-4 flex items-center justify-between border border-lavender-100"
                >
                  <div>
                    <p className="font-bold text-slate-950">{item.vendor}</p>
                    <p className="text-xs text-slate-500">{item.status}</p>
                  </div>
                  <p className="text-lg font-bold text-primary-600">{item.amount}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 6. ANALYTICS DETAIL ---
export const AnalyticsDetail = () => {
  const metrics = [
    { label: 'Net Burn', value: '$420K' },
    { label: 'Runway', value: '24 mo' },
    { label: 'Revenue', value: '$1.8M' },
    { label: 'Margin', value: '72%' },
  ];

  return (
    <div className="bg-white min-h-screen pt-40 pb-20 overflow-hidden">
      <div className="container-premium">
        <div className="max-w-4xl mb-20">
          <Badge>Analytics</Badge>
          <h1 className="text-display mb-8 text-slate-950">Financial Clarity<br />In Real Time.</h1>
          <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
            Track cash, spend, revenue, and runway from one operational command center built for fast decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 p-10 bg-primary-600 text-white rounded-[3rem] shadow-luxury">
            <div className="flex justify-between items-end mb-12">
              <div>
                <p className="text-[10px] font-bold text-lavender-200 uppercase tracking-widest mb-2">Cash Forecast</p>
                <p className="text-4xl font-bold">$8.4M</p>
              </div>
              <p className="text-xs font-bold text-green-300">+9.8% projected</p>
            </div>
            <div className="h-72 flex items-end gap-3">
              {[45, 58, 52, 74, 66, 82, 76, 90, 88, 96].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05, duration: 0.8 }}
                  className="flex-1 bg-white/20 rounded-t-xl border-t border-white/30"
                />
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="p-8 bg-white border border-lavender-200 rounded-3xl shadow-sm hover:shadow-luxury transition-shadow">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">{metric.label}</p>
                <p className="text-3xl font-bold text-slate-950">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 7. AI INTELLIGENCE DETAIL ---
export const AIDetail = () => {
  return (
    <div className="bg-lavender-50 min-h-screen pt-40 pb-20 overflow-hidden">
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <Badge>AI Intelligence</Badge>
            <h1 className="text-display mb-10 text-slate-950">Predictive Finance<br />For Operators.</h1>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed">
              Surface anomalies, forecast cash pressure, and recommend actions before a spreadsheet catches up.
            </p>
            <div className="space-y-5">
              {[
                'Detect unusual vendor spend before close',
                'Forecast cash movement across accounts',
                'Recommend treasury and working-capital actions',
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-5 bg-white border border-lavender-100 rounded-2xl shadow-sm"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-black">{i + 1}</div>
                  <p className="text-sm font-medium text-slate-800">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary-500/10 blur-[120px] rounded-full" />
            <div className="relative p-10 rounded-[3rem] border border-lavender-200 bg-white shadow-luxury">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8">Recommendation Engine</p>
              <div className="space-y-6">
                {[
                  { label: 'Move idle cash to Treasury', confidence: '96%' },
                  { label: 'Review elevated SaaS spend', confidence: '89%' },
                  { label: 'Extend runway with payment timing', confidence: '84%' },
                ].map((item) => (
                  <div key={item.label} className="p-6 rounded-2xl bg-lavender-50/50 border border-lavender-100">
                    <div className="flex justify-between text-sm font-bold mb-4 text-slate-950">
                      <span>{item.label}</span>
                      <span className="text-primary-600">{item.confidence}</span>
                    </div>
                    <div className="h-1.5 bg-lavender-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-600 rounded-full" style={{ width: item.confidence }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 8. VENTURE DEBT DETAIL ---
export const DebtDetail = () => {
  return (
    <div className="bg-white min-h-screen pt-40 pb-20 overflow-hidden relative">
      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <Badge>Venture Debt</Badge>
            <h1 className="text-display mb-10 text-slate-950">Capital to Scale.<br />Without Dilution.</h1>
            <p className="text-xl text-slate-600 mb-12">Fuel your growth with non-dilutive capital. Designed for software companies with predictable revenue and strong venture backing.</p>
            
            <div className="grid grid-cols-2 gap-6">
               <div className="p-8 bg-lavender-50/50 rounded-3xl shadow-sm border border-lavender-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Typical Amount</p>
                  <p className="text-3xl font-bold text-slate-950">$1M – $50M</p>
               </div>
               <div className="p-8 bg-lavender-50/50 rounded-3xl shadow-sm border border-lavender-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Decision Speed</p>
                  <p className="text-3xl font-bold text-slate-950">14 Days</p>
               </div>
            </div>
          </div>

          <div className="relative aspect-square">
             <div className="absolute inset-0 bg-primary-500/10 blur-[100px] rounded-full" />
             <div className="relative h-full w-full bg-primary-600 rounded-[4rem] p-12 flex flex-col justify-center shadow-luxury">
                <motion.div 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  className="space-y-12"
                >
                   <div className="space-y-4">
                      <div className="flex justify-between text-[10px] font-bold text-white uppercase tracking-widest">
                         <span>Runway Extension</span>
                         <span>+12 Months</span>
                      </div>
                      <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                         <motion.div initial={{ width: 0 }} animate={{ width: '80%' }} transition={{ duration: 1.5 }} className="h-full bg-white" />
                      </div>
                   </div>
                   <div className="space-y-4">
                      <div className="flex justify-between text-[10px] font-bold text-white uppercase tracking-widest">
                         <span>Capital Efficiency</span>
                         <span>High</span>
                      </div>
                      <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                         <motion.div initial={{ width: 0 }} animate={{ width: '95%' }} transition={{ duration: 1.5, delay: 0.2 }} className="h-full bg-white" />
                      </div>
                   </div>
                </motion.div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 6. API ACCESS DETAIL ---
export const APIDetail = () => {
  const [activeTab, setActiveTab] = useState('java');
  
  return (
    <div className="bg-lavender-50 min-h-screen pt-40 pb-20">
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <Badge>API Access</Badge>
            <h1 className="text-display mb-10 text-slate-950">Programmatic<br /><span className="text-primary-600 italic">Banking.</span></h1>
            <p className="text-xl text-slate-600 mb-12">Build the financial products you always wanted. Automate complex treasury workflows, issue cards programmatically, and move capital with code.</p>
            
            <div className="space-y-8">
               {[
                 { title: 'RESTful Architecture', desc: 'Predictable URLs and JSON-encoded responses.' },
                 { title: 'Real-time Webhooks', desc: 'Get notified of every transaction and approval instantly.' },
                 { title: 'Robust Sandboxes', desc: 'Test every flow with mock data before going live.' },
               ].map((item, i) => (
                 <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-white border border-lavender-100 flex items-center justify-center font-mono text-primary-600 shadow-sm">{i+1}</div>
                    <div>
                       <h3 className="text-lg font-bold mb-1 text-slate-950">{item.title}</h3>
                       <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="sticky top-40">
             <div className="w-full bg-white rounded-[2rem] border border-lavender-200 shadow-luxury overflow-hidden">
                <div className="bg-lavender-50/50 px-6 py-4 flex justify-between items-center border-b border-lavender-100">
                   <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-lavender-300" />
                      <div className="w-3 h-3 rounded-full bg-lavender-300" />
                      <div className="w-3 h-3 rounded-full bg-lavender-300" />
                   </div>
                   <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      <button onClick={() => setActiveTab('java')} className={activeTab === 'java' ? 'text-primary-600' : ''}>curl</button>
                      <button onClick={() => setActiveTab('node')} className={activeTab === 'node' ? 'text-primary-600' : ''}>node</button>
                      <button onClick={() => setActiveTab('python')} className={activeTab === 'python' ? 'text-primary-600' : ''}>python</button>
                   </div>
                </div>
                <div className="p-8 font-mono text-sm leading-relaxed text-slate-800 bg-white">
                   <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                         {activeTab === 'java' && (
                           <pre className="text-primary-600">
                             {`curl https://api.mercury.com/v1/payments \\
  -H "Authorization: Bearer YOUR_KEY" \\
  -d amount=50000 \\
  -d currency=USD \\
  -d to=acct_84h2`}
                           </pre>
                         )}
                         {activeTab === 'node' && (
                           <pre className="text-emerald-600">
                             {`const mercury = require('mercury-sdk');
mercury.payments.create({
  amount: 50000,
  currency: 'USD',
  to: 'acct_84h2'
});`}
                           </pre>
                         )}
                         {activeTab === 'python' && (
                           <pre className="text-orange-600">
                             {`import mercury
mercury.payments.create(
    amount=50000,
    currency="USD",
    to="acct_84h2"
)`}
                           </pre>
                         )}
                      </motion.div>
                   </AnimatePresence>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MISC PAGES ---
export const DemoPage = () => <BankingDetail />; // Map to banking for now or create unique
export const CaseStudiesPage = () => <BankingDetail />;
export const ContactPage = () => <BankingDetail />;

