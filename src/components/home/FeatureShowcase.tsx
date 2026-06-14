import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, HardDrive, Battery, Monitor, Keyboard, Wind } from 'lucide-react';

const components = [
  {
    icon: Cpu,
    title: 'Processors & Motherboards',
    desc: 'OEM-tested system boards with Intel & AMD CPUs. POST-verified, ready to install.',
    color: '#00f5ff',
    delay: 0,
    x: -60,
  },
  {
    icon: HardDrive,
    title: 'NVMe & SATA Storage',
    desc: 'Samsung, WD & Kingston SSDs with 5-year warranty. Up to 7000 MB/s read speed.',
    color: '#7c3aed',
    delay: 0.1,
    x: -40,
  },
  {
    icon: Battery,
    title: 'Genuine OEM Batteries',
    desc: 'Factory-grade cells, pre-calibrated, with overcharge protection. 500+ cycle life.',
    color: '#22c55e',
    delay: 0.2,
    x: 0,
  },
  {
    icon: Monitor,
    title: 'IPS & OLED Screens',
    desc: 'Vivid IPS and 4K OLED replacement panels for crisp, accurate colour reproduction.',
    color: '#f59e0b',
    delay: 0.3,
    x: 40,
  },
  {
    icon: Keyboard,
    title: 'Backlit Keyboards',
    desc: 'US & Arabic/English dual-legend backlit keyboards. 2mm key travel, spill-resistant.',
    color: '#ec4899',
    delay: 0.4,
    x: 60,
  },
  {
    icon: Wind,
    title: 'Cooling Fans & Heatsinks',
    desc: 'Dual-heatpipe assemblies for silent, efficient thermal management under full load.',
    color: '#06b6d4',
    delay: 0.5,
    x: 80,
  },
];

export default function FeatureShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#00f5ff] opacity-[0.02] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#00f5ff] text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Hardware Ecosystem
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4 font-['Space_Grotesk']"
          >
            Every Component,
            <br />
            <span className="text-gradient-cyan">Precision-Sourced.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            We carry the full spectrum of laptop internals — from CPU to fan blade. 
            Every part is 100% genuine OEM-sourced and compatibility-tested.
          </motion.p>
        </div>

        {/* Central visual */}
        <div className="relative flex justify-center mb-16">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-64 h-64 flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full border border-[#00f5ff22] animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute inset-4 rounded-full border border-[#00f5ff33] animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
            <div className="absolute inset-8 rounded-full border border-[#00f5ff44]" />
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#00f5ff22] to-[#0066cc22] border border-[#00f5ff33] flex items-center justify-center glow-cyan">
              <img src="/images/product-parts.jpg" alt="Parts" className="w-full h-full object-cover rounded-2xl opacity-70" />
            </div>
            {/* Orbiting dots */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-[#00f5ff] glow-cyan"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `rotate(${deg}deg) translateX(120px) translate(-50%, -50%)`,
                  opacity: 0.6 + (i % 3) * 0.2,
                  width: 6 + (i % 2) * 4,
                  height: 6 + (i % 2) * 4,
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* Component Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {components.map(({ icon: Icon, title, desc, color, delay, x }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x, y: 20 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + delay, ease: [0.22, 1, 0.36, 1] }}
              className="group card-glass card-glass-hover rounded-2xl p-6 flex gap-4"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}18`, border: `1px solid ${color}44` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1.5">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
