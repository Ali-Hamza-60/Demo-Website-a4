import { Link } from 'react-router-dom';
import { Cpu, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#05080c] border-t border-[#1e2a38] mt-24">
      {/* Top Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00f5ff] to-[#0066cc] flex items-center justify-center glow-cyan">
                <Cpu size={16} className="text-black" />
              </div>
              <span className="text-white font-bold text-lg font-['Space_Grotesk']">
                TTS<span className="text-gradient-cyan"> Computers</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Premium laptop sales and genuine spare parts in Kenya. Dell, HP, Lenovo, ASUS, Apple — all brands, all models, all parts.
            </p>
            <div className="flex gap-3">
              {['f', 'tw', 'in', 'yt'].map((s, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-[#1e2a38] flex items-center justify-center text-slate-400 hover:text-[#00f5ff] hover:border-[#00f5ff44] transition-all duration-200 text-xs font-bold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop All Products', to: '/shop' },
                { label: 'Laptops', to: '/shop?category=Laptop' },
                { label: 'Batteries', to: '/shop?category=Battery' },
                { label: 'SSDs & Storage', to: '/shop?category=SSD' },
                { label: 'RAM Upgrades', to: '/shop?category=RAM' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 text-sm hover:text-[#00f5ff] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Top Brands</h4>
            <ul className="space-y-2.5">
              {['Dell', 'HP', 'Lenovo', 'ASUS ROG', 'Apple MacBook', 'Samsung'].map((brand) => (
                <li key={brand}>
                  <Link
                    to={`/shop?brand=${brand}`}
                    className="text-slate-400 text-sm hover:text-[#00f5ff] transition-colors duration-200"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin size={15} className="text-[#00f5ff] mt-0.5 shrink-0" />
                <span>Nairobi CBD, Tom Mboya Street, Kenya</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone size={15} className="text-[#00f5ff] shrink-0" />
                <a href="tel:+254700000000" className="hover:text-[#00f5ff] transition-colors">+254 700 000 000</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail size={15} className="text-[#00f5ff] shrink-0" />
                <a href="mailto:info@ttscomputers.co.ke" className="hover:text-[#00f5ff] transition-colors">info@ttscomputers.co.ke</a>
              </li>
            </ul>
            <div className="mt-5 p-3 rounded-xl border border-[#00f5ff22] bg-[#00f5ff08]">
              <p className="text-[11px] text-slate-400">
                <span className="text-[#00f5ff] font-semibold">WhatsApp Orders:</span> Click the WhatsApp button on any product to order instantly!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1e2a38]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} TTS Computers. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms of Service', 'Returns'].map((item) => (
              <a key={item} href="#" className="text-slate-500 text-xs hover:text-slate-300 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
