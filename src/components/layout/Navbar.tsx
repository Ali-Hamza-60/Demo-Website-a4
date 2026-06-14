import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, Cpu, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Cart', path: '/cart' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { totalItems, openCart } = useCart();
  const prevTotal = useRef(totalItems);
  const [cartBump, setCartBump] = useState(false);

  useEffect(() => {
    if (totalItems > prevTotal.current) {
      setCartBump(true);
      setTimeout(() => setCartBump(false), 400);
    }
    prevTotal.current = totalItems;
  }, [totalItems]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080c10]/95 backdrop-blur-xl border-b border-[#00f5ff22] shadow-[0_4px_30px_rgba(0,245,255,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00f5ff] to-[#0066cc] flex items-center justify-center glow-cyan">
                <Cpu size={16} className="text-black" />
              </div>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00f5ff] to-[#0066cc] opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-lg tracking-tight font-['Space_Grotesk']">
                TTS<span className="text-gradient-cyan"> Computers</span>
              </span>
              <span className="text-[10px] text-slate-500 tracking-widest uppercase">Premium Tech</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-[#00f5ff]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg bg-[#00f5ff11] border border-[#00f5ff33]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <Link to="/shop" className="hidden lg:flex btn-primary px-4 py-2 text-sm items-center gap-2">
              <ChevronDown size={14} />
              Smart Finder
            </Link>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className={`relative p-2.5 rounded-xl border border-[#00f5ff22] bg-[#0d1117] text-slate-300 hover:text-[#00f5ff] hover:border-[#00f5ff55] transition-all duration-200 ${
                cartBump ? 'scale-125' : 'scale-100'
              }`}
              style={{ transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)' }}
              aria-label="Open Cart"
            >
              <ShoppingCart size={18} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#00f5ff] text-black text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {totalItems > 9 ? '9+' : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 rounded-xl border border-[#00f5ff22] bg-[#0d1117] text-slate-300"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#00f5ff22] bg-[#080c10]/98 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    location.pathname === link.path
                      ? 'text-[#00f5ff] bg-[#00f5ff11] border border-[#00f5ff33]'
                      : 'text-slate-300 hover:text-white hover:bg-[#ffffff08]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/shop" className="btn-primary mt-2 px-4 py-3 text-sm text-center">
                Smart Part Finder
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
