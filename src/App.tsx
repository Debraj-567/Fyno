import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  Navbar,
  Hero,
  ValueStatement,
  FounderTestimonial,
  StoryBlock,
  DashboardVisualization,
  WorkflowVisualization,
  ForecastVisualization,
  Features,
  TrustSection,
  FAQ,
  Pricing,
  CTA,
  Footer,
  LogoCloud,
  SignInPage,
} from './components';
import { PlatformPage } from './pages/Platform';
import { SolutionsPage } from './pages/Solutions';
import { PricingPage } from './pages/Pricing';
import { ResourcesPage } from './pages/Resources';
import { CommercialPage, VirtualPage, TreasuryPage } from './pages/Cards';
import './globals.css';

const HomePage = ({ onCardExpand, expandingCard }: any) => (
  <main>
    <Hero onCardExpand={onCardExpand} expandingCard={expandingCard} />
    <div className="py-20 border-b border-lavender-100">
      <LogoCloud />
    </div>
    <ValueStatement />
    <Features />
    <StoryBlock
      layout="textLeft"
      badge="Visibility"
      headline="See everything. Control everything."
      description="Teams lose visibility when money moves fast. Multiple accounts, multiple vendors, scattered insights. fyno.dev gives you one place. One source of truth."
      benefit="Operational intelligence at a glance."
      visualization={<DashboardVisualization />}
    />
    <StoryBlock
      layout="textRight"
      badge="Automation"
      headline="Automate without losing control."
      description="Automation means blind trust. Set it and forget it? Not when cash is on the line. fyno.dev automates with guardrails. AI-powered workflows that you approve, control, and monitor in real-time."
      benefit="Work smarter, not harder. Keep control."
      visualization={<WorkflowVisualization />}
    />
    <TrustSection />
    <StoryBlock
      layout="textLeft"
      badge="Intelligence"
      headline="Cash flow forecasting with AI precision."
      description="Cash flow surprises cost money. Missed opportunities. Budget overruns. Timing mismatches. fyno.dev uses AI to forecast your cash position."
      benefit="Never be caught off-guard. Forecast with confidence."
      visualization={<ForecastVisualization />}
    />
    <FounderTestimonial />
    <Pricing />
    <FAQ />
    <CTA />
  </main>
);

function App() {
  const location = useLocation();
  const [expandingCard, setExpandingCard] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Reset expanding card when route changes
    setExpandingCard(null);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white font-inter">
      <div className="relative z-[100]">
        <Navbar />
      </div>

      <AnimatePresence mode="popLayout">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage onCardExpand={setExpandingCard} expandingCard={expandingCard} />} />
          <Route path="/platform/*" element={<PlatformPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/signin" element={<SignInPage />} />
          
          {/* Card Product Routes */}
          <Route path="/cards/commercial" element={<CommercialPage />} />
          <Route path="/cards/virtual" element={<VirtualPage />} />
          <Route path="/cards/treasury" element={<TreasuryPage />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;
