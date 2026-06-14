import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, Award } from 'lucide-react';

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: 3 + Math.random() * 6,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: 5 + Math.random() * 6,
  delay: Math.random() * 4,
  tx1: (Math.random() - 0.5) * 80,
  ty1: -(20 + Math.random() * 60),
  tx2: (Math.random() - 0.5) * 60,
  ty2: -(40 + Math.random() * 80),
  tx3: (Math.random() - 0.5) * 100,
  ty3: -(20 + Math.random() * 40),
  opacity: 0.3 + Math.random() * 0.7,
  color: Math.random() > 0.5 ? '#00f5ff' : '#0066cc',
}));

const stats = [
  { icon: Shield, label: 'Warranty', value: '100% Genuine' },
  { icon: Zap, label: 'Delivery', value: 'Same-Day CBD' },
  { icon: Award, label: 'Products', value: '500+ SKUs' },
];

export default function HeroSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      grid.style.backgroundPosition = `${x * 0.3}px ${y * 0.3}px`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#080c10]">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080c10] via-[#080c10]/80 to-[#080c10]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c10] via-transparent to-[#080c10]/20" />
      </div>

      {/* Animated Grid */}
      <div
        ref={gridRef}
        className="absolute inset-0 z-0 opacity-10 transition-all duration-300 ease-out"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,245,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: `${p.top}%`,
              background: `radial-gradient(circle, ${p.color} 0%, transparent 70%)`,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              '--duration': `${p.duration}s`,
              '--delay': `${p.delay}s`,
              '--tx1': `${p.tx1}px`,
              '--ty1': `${p.ty1}px`,
              '--tx2': `${p.tx2}px`,
              '--ty2': `${p.ty2}px`,
              '--tx3': `${p.tx3}px`,
              '--ty3': `${p.ty3}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00f5ff33] bg-[#00f5ff0a] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" />
              <span className="text-[#00f5ff] text-xs font-medium tracking-wider uppercase">
                Premium Tech — Nairobi, Kenya
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-6 font-['Space_Grotesk']"
            >
              <span className="text-white">The Future</span>
              <br />
              <span className="text-gradient-cyan">of Laptop</span>
              <br />
              <span className="text-white">Tech.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-slate-400 text-lg leading-relaxed max-w-lg mb-8"
            >
              Genuine OEM batteries, keyboards, SSDs, RAM & complete laptops from Dell, HP, Lenovo, ASUS & Apple. 
              100% compatible. Expert verified.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <Link
                to="/shop"
                className="btn-primary px-6 py-3.5 text-sm font-semibold flex items-center gap-2 rounded-xl"
              >
                Shop All Products <ArrowRight size={16} />
              </Link>
              <Link
                to="/shop"
                className="btn-outline px-6 py-3.5 text-sm font-semibold flex items-center gap-2 rounded-xl"
              >
                Smart Part Finder
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex gap-6"
            >
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#00f5ff11] border border-[#00f5ff33] flex items-center justify-center">
                    <Icon size={14} className="text-[#00f5ff]" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm leading-none">{value}</div>
                    <div className="text-slate-500 text-[11px] mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Laptop Float */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Glow Ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 rounded-full bg-[#00f5ff] opacity-5 blur-3xl" />
              <div className="absolute w-60 h-60 rounded-full bg-[#0066cc] opacity-10 blur-2xl" />
            </div>

            {/* Floating Laptop */}
            <div className="relative floating-anim">
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  filter: 'drop-shadow(0 0 40px rgba(0,245,255,0.3)) drop-shadow(0 40px 60px rgba(0,0,0,0.8))',
                }}
              >
                <img
                  src="/images/hero-laptop.png"
                  alt="Premium Laptop"
                  className="w-full max-w-lg object-contain"
                />
              </div>

              {/* Floating chips */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 card-glass rounded-xl px-3 py-2 border-glow"
              >
                <div className="text-[10px] text-slate-400 mb-0.5">Performance</div>
                <div className="text-[#00f5ff] font-bold text-sm">RTX 4090 Ti</div>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 -left-4 card-glass rounded-xl px-3 py-2 border-glow"
              >
                <div className="text-[10px] text-slate-400 mb-0.5">Battery Life</div>
                <div className="text-green-400 font-bold text-sm">20+ Hours</div>
              </motion.div>

              <motion.div
                animate={{ y: [-4, 8, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/2 -left-8 card-glass rounded-xl px-3 py-2 border-glow"
              >
                <div className="text-[10px] text-slate-400 mb-0.5">Storage</div>
                <div className="text-purple-400 font-bold text-sm">2TB NVMe</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#00f5ff] to-transparent" />
      </motion.div>
    </section>
  );
}
