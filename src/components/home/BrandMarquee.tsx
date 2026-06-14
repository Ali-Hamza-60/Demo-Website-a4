import { motion } from 'framer-motion';

const brands = [
  { name: 'Dell', logo: '🔵', desc: 'Business & Consumer' },
  { name: 'HP', logo: '🔷', desc: 'EliteBook & Pavilion' },
  { name: 'Lenovo', logo: '⬛', desc: 'ThinkPad & Legion' },
  { name: 'ASUS', logo: '🔴', desc: 'ROG & ZenBook' },
  { name: 'Apple', logo: '⚪', desc: 'MacBook Pro & Air' },
  { name: 'Samsung', logo: '🔹', desc: 'SSD & Storage' },
  { name: 'Kingston', logo: '🟡', desc: 'RAM & Memory' },
  { name: 'WD', logo: '🟢', desc: 'SSD & HDD' },
];

// Duplicate for seamless loop
const doubled = [...brands, ...brands];

export default function BrandMarquee() {
  return (
    <section className="py-16 border-y border-[#1e2a38] bg-[#05080c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-500 text-sm uppercase tracking-widest mb-2"
        >
          Authorised Dealer for
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white font-bold text-2xl"
        >
          World's Leading <span className="text-gradient-cyan">Tech Brands</span>
        </motion.h2>
      </div>

      <div className="marquee-wrapper relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#05080c] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#05080c] to-transparent pointer-events-none" />

        <div className="marquee-track">
          {doubled.map((brand, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-3 mx-6 px-6 py-3.5 rounded-2xl border border-[#1e2a38] bg-[#0d1117] hover:border-[#00f5ff33] hover:bg-[#0d1117] transition-all duration-300 cursor-default shrink-0"
            >
              <span className="text-2xl">{brand.logo}</span>
              <div>
                <div className="text-white font-semibold text-sm">{brand.name}</div>
                <div className="text-slate-500 text-[11px]">{brand.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
