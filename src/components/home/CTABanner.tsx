import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Zap, ArrowRight, Search } from 'lucide-react';

export default function CTABanner() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#00f5ff33]"
        >
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="/images/cta-banner-bg.jpg"
              alt=""
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080c10] via-[#080c10]/90 to-[#080c10]/60" />
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(ellipse at 70% 50%, rgba(0,245,255,0.08) 0%, transparent 60%)',
            }} />
          </div>

          {/* Animated border glow */}
          <div className="absolute inset-0 rounded-3xl border border-[#00f5ff22] pointer-events-none">
            <div
              className="absolute inset-0 rounded-3xl opacity-50"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(0,245,255,0.1) 50%, transparent 100%)',
                animation: 'shimmer 3s ease-in-out infinite',
              }}
            />
          </div>

          <div className="relative z-10 px-8 py-16 lg:px-16 grid lg:grid-cols-2 gap-8 items-center">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#00f5ff22] border border-[#00f5ff44] flex items-center justify-center">
                  <Zap size={16} className="text-[#00f5ff]" />
                </div>
                <span className="text-[#00f5ff] text-sm font-semibold uppercase tracking-wider">
                  Smart Part Finder
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4 font-['Space_Grotesk']">
                Find the <span className="text-gradient-cyan">Exact Part</span>
                <br />for Your Laptop.
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
                Select your brand, series, and model number — our Smart Finder instantly filters 
                500+ parts to show only what's 100% compatible with your exact unit.
              </p>
            </div>

            {/* Right */}
            <div className="flex flex-col gap-4">
              {/* Mock finder preview */}
              <div className="card-glass rounded-2xl p-5 border-glow">
                <p className="text-slate-500 text-xs uppercase tracking-wider mb-4">Try it now →</p>
                <div className="space-y-3">
                  {[
                    { label: '1. Brand', placeholder: 'Select Brand (Dell, HP, Lenovo...)', active: true },
                    { label: '2. Series', placeholder: 'Select Series (Latitude, Pavilion...)', active: false },
                    { label: '3. Model', placeholder: 'Select Model Number', active: false },
                  ].map(({ label, placeholder, active }) => (
                    <div key={label} className={`rounded-xl border px-4 py-3 transition-all ${
                      active
                        ? 'border-[#00f5ff55] bg-[#00f5ff08]'
                        : 'border-[#1e2a38] bg-[#080c10] opacity-50'
                    }`}>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{label}</div>
                      <div className="text-slate-400 text-sm">{placeholder}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  to="/shop"
                  className="btn-primary flex-1 py-3.5 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl"
                >
                  <Search size={16} />
                  Launch Smart Finder
                </Link>
                <Link
                  to="/shop"
                  className="btn-outline px-5 py-3.5 flex items-center gap-2 text-sm font-semibold rounded-xl"
                >
                  Browse All <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
