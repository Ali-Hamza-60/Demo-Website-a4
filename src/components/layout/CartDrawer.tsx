import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

function formatPrice(p: number) {
  return `KES ${p.toLocaleString()}`;
}

export default function CartDrawer() {
  const { state, closeCart, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  useEffect(() => {
    if (state.isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [state.isOpen]);

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col bg-[#0d1117] border-l border-[#00f5ff22] shadow-[0_0_60px_rgba(0,245,255,0.08)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#1e2a38]">
              <div className="flex items-center gap-3">
                <ShoppingCart size={20} className="text-[#00f5ff]" />
                <h2 className="text-white font-semibold text-lg">
                  Your Cart
                  {totalItems > 0 && (
                    <span className="ml-2 text-sm text-[#00f5ff] font-normal">({totalItems} items)</span>
                  )}
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#ffffff0a] transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <AnimatePresence initial={false}>
                {state.items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-full gap-4 text-center"
                  >
                    <div className="w-20 h-20 rounded-2xl border border-[#1e2a38] flex items-center justify-center">
                      <ShoppingCart size={32} className="text-slate-600" />
                    </div>
                    <div>
                      <p className="text-white font-medium mb-1">Your cart is empty</p>
                      <p className="text-slate-400 text-sm">Browse our products and add items to get started.</p>
                    </div>
                    <Link
                      to="/shop"
                      onClick={closeCart}
                      className="btn-primary px-6 py-2.5 text-sm flex items-center gap-2"
                    >
                      Browse Shop <ArrowRight size={14} />
                    </Link>
                  </motion.div>
                ) : (
                  <div className="space-y-3">
                    {state.items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="flex gap-3 p-3 rounded-xl border border-[#1e2a38] bg-[#131920] hover:border-[#00f5ff22] transition-all"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium leading-snug line-clamp-2">
                            {item.product.name}
                          </p>
                          <p className="text-[#00f5ff] text-sm font-semibold mt-1">
                            {formatPrice(item.product.price)}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-6 h-6 rounded-md border border-[#1e2a38] flex items-center justify-center text-slate-400 hover:text-white hover:border-[#00f5ff44] transition-all text-xs"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="w-7 text-center text-white text-sm font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-6 h-6 rounded-md border border-[#1e2a38] flex items-center justify-center text-slate-400 hover:text-white hover:border-[#00f5ff44] transition-all text-xs"
                              >
                                <Plus size={10} />
                              </button>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-slate-500 hover:text-red-400 transition-colors p-1"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {state.items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#1e2a38] space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Subtotal</span>
                  <span className="text-white font-semibold">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Shipping</span>
                  <span className="text-green-400 text-sm font-medium">Calculated at checkout</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-[#1e2a38]">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-gradient-cyan text-xl font-bold">{formatPrice(totalPrice)}</span>
                </div>
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-sm font-semibold mt-2"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full py-2.5 text-slate-400 text-sm hover:text-white transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
