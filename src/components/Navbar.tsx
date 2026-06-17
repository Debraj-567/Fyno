import { motion, AnimatePresence, useScroll } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ResourcesMegaMenu } from './ResourcesMegaMenu';
import { PlatformMegaMenu } from './PlatformMegaMenu';
import { SolutionsMegaMenu } from './SolutionsMegaMenu';

const NavItem = ({ title, activeMenu, setActiveMenu }: any) => {
  const isDropdown = ['Platform', 'Solutions', 'Resources'].includes(title);
  
  return (
    <div 
      className="relative py-6"
      onMouseEnter={() => isDropdown && setActiveMenu(title)}
      onMouseLeave={() => isDropdown && setActiveMenu(null)}
    >
      <Link
        to={isDropdown ? '#' : `/${title.toLowerCase()}`}
        className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] hover:text-slate-950 transition-colors flex items-center gap-1"
      >
        {title}
        {isDropdown && (
          <motion.span 
            animate={{ rotate: activeMenu === title ? 180 : 0 }}
            className="text-[8px]"
          >
            ▼
          </motion.span>
        )}
      </Link>

      <AnimatePresence>
        {isDropdown && activeMenu === title && (
          title === 'Platform' ? (
            <PlatformMegaMenu onClose={() => setActiveMenu(null)} />
          ) : title === 'Solutions' ? (
            <SolutionsMegaMenu onClose={() => setActiveMenu(null)} />
          ) : title === 'Resources' ? (
            <ResourcesMegaMenu onClose={() => setActiveMenu(null)} />
          ) : null
        )}
      </AnimatePresence>
    </div>
  );
};

export const Navbar: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => setIsScrolled(latest > 50));
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav
      className={`fixed top-0 w-full z-[100] transition-all duration-700 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="container-premium">
        <div className={`flex items-center justify-between px-8 py-3 rounded-2xl transition-all duration-700 ${
          isScrolled ? 'bg-white/80 backdrop-blur-xl border border-neutral-300 shadow-luxury' : 'bg-transparent border border-transparent'
        }`}>
          <div className="flex items-center space-x-12">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                <span className="text-white font-black text-xl tracking-tighter">F</span>
              </div>
              <span className="font-display font-bold text-xl text-slate-950 tracking-tight">fyno.dev</span>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              {['Platform', 'Solutions', 'Pricing', 'Resources'].map((item) => (
                <NavItem 
                  key={item} 
                  title={item} 
                  activeMenu={activeMenu} 
                  setActiveMenu={setActiveMenu} 
                />
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-8">
            <Link to="/signin" className="text-[10px] font-bold text-slate-950 uppercase tracking-[0.2em] hover:opacity-60 transition-opacity">
              Sign In
            </Link>
            <Link to="/platform" className="btn-primary !px-6 !py-3">
               Open account
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
