import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const socialOptions = [
  {
    label: 'Continue with Google',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.2 3-7.3Z" />
        <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" />
        <path fill="#FBBC05" d="M6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6Z" />
        <path fill="#EA4335" d="M12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z" />
      </svg>
    ),
  },
  {
    label: 'Continue with GitHub',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.8 2.1 3.4 1.5.1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    label: 'Continue with Microsoft',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#F25022" d="M3 3h8.5v8.5H3z" />
        <path fill="#7FBA00" d="M12.5 3H21v8.5h-8.5z" />
        <path fill="#00A4EF" d="M3 12.5h8.5V21H3z" />
        <path fill="#FFB900" d="M12.5 12.5H21V21h-8.5z" />
      </svg>
    ),
  },
];

const stats = [
  { value: '$120B', label: 'Processed' },
  { value: '99.99%', label: 'Reliability' },
  { value: '180+', label: 'Countries' },
];

const CountText: React.FC<{ value: string }> = ({ value }) => {
  const numeric = Number(value.replace(/[^0-9.]/g, ''));
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const total = 70;
    const tick = () => {
      frame += 1;
      const progress = Math.min(frame / total, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(numeric * eased);
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    const id = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(id);
  }, [numeric]);

  if (value.includes('$')) return <>${Math.round(count)}B</>;
  if (value.includes('%')) return <>{count.toFixed(2)}%</>;
  return <>{Math.round(count)}+</>;
};

export const SignInPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[55fr_45fr]">
        <section className="relative overflow-hidden bg-lavender-50 px-6 py-12 sm:px-12 lg:px-20">
          <div className="absolute left-16 top-20 h-72 w-72 rounded-full bg-lavender-200/40 blur-3xl" />
          <div className="absolute bottom-12 right-16 h-96 w-96 rounded-full bg-primary-500/10 blur-3xl" />

          <motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10 flex min-h-full flex-col justify-between">
            <motion.div variants={fadeUp}>
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-sm font-black text-white">
                  F
                </span>
                <span className="font-display text-2xl font-bold text-slate-950">fyno.dev</span>
              </Link>
            </motion.div>

            <div className="my-16 max-w-3xl">
              <motion.div variants={fadeUp} className="mb-8 inline-flex rounded-full border border-lavender-200 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-slate-600 shadow-luxury backdrop-blur-xl">
                Trusted by 100,000+ businesses
              </motion.div>

              <motion.h1 variants={fadeUp} className="max-w-3xl font-display text-[clamp(3.5rem,7vw,6.75rem)] font-black leading-[0.96] tracking-[-0.05em] text-slate-950">
                Financial Intelligence, Built For Modern Teams
              </motion.h1>

              <motion.p variants={fadeUp} className="mt-8 max-w-2xl text-xl leading-relaxed text-slate-600">
                Manage accounts, automate operations, and gain real-time visibility into your business.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-12 max-w-xl rounded-[2rem] border border-lavender-100 bg-white/70 p-6 shadow-luxury backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 font-bold text-white">
                    KS
                  </div>
                  <div>
                    <p className="font-bold text-slate-950">Karri Saarinen</p>
                    <p className="text-sm font-medium text-slate-500">Founder, Linear</p>
                  </div>
                </div>
                <p className="mt-5 text-lg leading-relaxed text-slate-700">
                  "The finance stack finally feels as polished as the software our team uses every day."
                </p>
              </motion.div>
            </div>

            <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-lavender-100 bg-white/50 p-5 shadow-luxury backdrop-blur-xl">
                  <p className="font-display text-3xl font-black text-slate-950">
                    <CountText value={stat.value} />
                  </p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section className="relative flex items-center justify-center overflow-hidden bg-white px-6 py-16 sm:px-10">
          <div className="absolute inset-0 opacity-80">
            <motion.div
              initial={{ opacity: 0, y: 28, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ duration: 0.9, ease: easeOut }}
              className="absolute right-4 top-24 hidden w-64 rounded-[2rem] border border-lavender-100 bg-white/70 p-5 shadow-luxury backdrop-blur-xl md:block"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">AI Insight</p>
              <p className="mt-3 text-sm font-semibold text-slate-900">Runway increased by 4.2 months</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 28, rotate: 5 }}
              animate={{ opacity: 1, y: 0, rotate: 5 }}
              transition={{ duration: 0.9, delay: 0.15, ease: easeOut }}
              className="absolute bottom-24 left-8 hidden w-72 rounded-[2rem] border border-lavender-100 bg-white/70 p-5 shadow-luxury backdrop-blur-xl md:block"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Transaction cleared</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-slate-950">$42,500.00</span>
                <span className="rounded-full bg-lavender-100 px-3 py-1 text-xs font-bold text-primary-600">Complete</span>
              </div>
            </motion.div>
          </div>

          <motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10 w-full max-w-md">
            <motion.div variants={fadeUp} className="rounded-[2rem] border border-lavender-100 bg-white/85 p-8 shadow-luxury backdrop-blur-2xl sm:p-10">
              <div className="mb-8 text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-sm font-black text-white">
                  F
                </div>
                <h2 className="font-display text-4xl font-black tracking-[-0.04em] text-slate-950">Welcome Back</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  Sign in to access your financial operating system.
                </p>
              </div>

              <div className="space-y-3">
                {socialOptions.map((option) => (
                  <motion.button
                    key={option.label}
                    variants={fadeUp}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    className="flex h-13 min-h-[52px] w-full items-center justify-center gap-3 rounded-xl border border-lavender-200 bg-white px-5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:shadow-luxury"
                  >
                    {option.icon}
                    {option.label}
                  </motion.button>
                ))}
              </div>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-lavender-200" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">or continue with email</span>
                <div className="h-px flex-1 bg-lavender-200" />
              </div>

              <form className="space-y-5">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Email</span>
                  <input
                    type="email"
                    placeholder="founder@company.com"
                    className="h-14 w-full rounded-xl border border-lavender-200 bg-white px-4 text-sm font-medium text-slate-950 outline-none transition-all placeholder:text-slate-400 focus:border-primary-600"
                  />
                </label>

                <label className="block">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Password</span>
                    <a href="#forgot" className="text-xs font-bold text-slate-950 hover:opacity-60">Forgot Password?</a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="h-14 w-full rounded-xl border border-lavender-200 bg-white px-4 pr-20 text-sm font-medium text-slate-950 outline-none transition-all placeholder:text-slate-400 focus:border-primary-600"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-950"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </label>

                <label className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <input type="checkbox" className="h-4 w-4 rounded border-lavender-300 accent-primary-600" />
                  Remember me on this device
                </label>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  className="h-14 w-full rounded-xl bg-primary-600 text-sm font-bold text-white shadow-luxury transition-all hover:shadow-luxury-hover"
                >
                  Sign In
                </motion.button>
              </form>

              <p className="mt-7 text-center text-sm text-slate-500">
                Don't have an account?{' '}
                <a href="#create" className="font-bold text-slate-950 hover:opacity-60">
                  Create Account
                </a>
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-lavender-100 pt-6">
                {['Secure Authentication', '256-bit Encryption', 'SOC 2 Compliant'].map((item) => (
                  <div key={item} className="text-center">
                    <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-lavender-100 text-xs font-black text-primary-600">
                      ✓
                    </div>
                    <p className="text-[10px] font-bold leading-snug text-slate-500">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </main>
  );
};

export default SignInPage;
