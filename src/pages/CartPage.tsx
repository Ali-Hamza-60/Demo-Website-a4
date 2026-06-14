import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Check,
  Package,
  Shield,
  ChevronRight,
} from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import { useCart } from '../context/CartContext';

function formatPrice(p: number) {
  return `KES ${p.toLocaleString()}`;
}

type Step = 1 | 2 | 3;

interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
}

export default function CartPage() {
  const { state, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<CheckoutForm>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<CheckoutForm>>({});
  // const navigate = useNavigate(); // reserved for future use

  const validate = (): boolean => {
    const newErrors: Partial<CheckoutForm> = {};
    if (!form.name.trim()) newErrors.name = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!form.address.trim()) newErrors.address = 'Delivery address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      setStep(3);
      clearCart();
    }
  };

  if (step === 3) {
    return (
      <PageTransition>
        <div className="min-h-screen pt-24 flex items-center justify-center px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="text-center max-w-md"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
              className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mx-auto mb-6 pulse-green"
            >
              <Check size={40} className="text-green-400" />
            </motion.div>
            <h2 className="text-3xl font-black text-white mb-3 font-['Space_Grotesk']">Order Confirmed!</h2>
            <p className="text-slate-400 mb-2">
              Thank you, <span className="text-white font-semibold">{form.name}</span>!
            </p>
            <p className="text-slate-400 text-sm mb-8">
              Your order has been received. Our team will contact you at{' '}
              <span className="text-[#00f5ff]">{form.phone}</span> within 30 minutes to confirm delivery details.
            </p>
            <div className="p-5 rounded-xl border border-[#1e2a38] bg-[#0d1117] text-left mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Delivery to</span>
                <span className="text-white">{form.address}, {form.city}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Confirmation email</span>
                <span className="text-white">{form.email}</span>
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <Link to="/" className="btn-outline px-5 py-2.5 text-sm">
                Back to Home
              </Link>
              <Link to="/shop" className="btn-primary px-5 py-2.5 text-sm flex items-center gap-2">
                Continue Shopping <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-20">
        {/* Header */}
        <div className="border-b border-[#1e2a38] bg-[#05080c]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <nav className="text-xs text-slate-500 mb-3 flex items-center gap-2">
              <Link to="/">Home</Link>
              <span>/</span>
              <span className="text-[#00f5ff]">Cart & Checkout</span>
            </nav>
            <h1 className="text-4xl font-black text-white font-['Space_Grotesk']">
              {step === 1 ? 'Your Cart' : 'Checkout'}
            </h1>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Steps */}
          <div className="flex items-center gap-3 mb-10">
            {[
              { num: 1, label: 'Cart Review' },
              { num: 2, label: 'Your Details' },
              { num: 3, label: 'Confirmed' },
            ].map(({ num, label }, i, arr) => (
              <div key={num} className="flex items-center gap-3">
                <div className={`flex items-center gap-2 ${step >= num ? 'text-[#00f5ff]' : 'text-slate-500'}`}>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                      step > num
                        ? 'bg-[#00f5ff] border-[#00f5ff] text-black'
                        : step === num
                        ? 'border-[#00f5ff] text-[#00f5ff]'
                        : 'border-[#1e2a38] text-slate-600'
                    }`}
                  >
                    {step > num ? <Check size={13} /> : num}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">{label}</span>
                </div>
                {i < arr.length - 1 && (
                  <ChevronRight size={16} className={step > num ? 'text-[#00f5ff]' : 'text-slate-700'} />
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Panel */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {/* ─── STEP 1: Cart ─────────────────────────────── */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {state.items.length === 0 ? (
                      <div className="text-center py-20 card-glass rounded-2xl border border-[#1e2a38]">
                        <ShoppingCart size={48} className="text-slate-600 mx-auto mb-4" />
                        <h3 className="text-white font-semibold text-xl mb-2">Your cart is empty</h3>
                        <p className="text-slate-400 text-sm mb-6">
                          Looks like you haven't added anything yet.
                        </p>
                        <Link to="/shop" className="btn-primary px-6 py-3 text-sm inline-flex items-center gap-2">
                          Browse Products <ArrowRight size={14} />
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <AnimatePresence initial={false}>
                          {state.items.map((item) => (
                            <motion.div
                              key={item.product.id}
                              layout
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
                              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                              className="flex gap-4 p-4 card-glass rounded-2xl border border-[#1e2a38] hover:border-[#00f5ff22] transition-all"
                            >
                              <Link to={`/product/${item.product.id}`} className="shrink-0">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                  className="w-20 h-20 rounded-xl object-cover"
                                />
                              </Link>
                              <div className="flex-1 min-w-0">
                                <Link
                                  to={`/product/${item.product.id}`}
                                  className="text-white font-semibold text-sm hover:text-[#00f5ff] transition-colors line-clamp-2"
                                >
                                  {item.product.name}
                                </Link>
                                <div className="text-slate-500 text-xs mt-1">
                                  {item.product.brand} · {item.product.category}
                                </div>
                                <div className="flex items-center justify-between mt-3">
                                  <div className="flex items-center gap-2 border border-[#1e2a38] rounded-xl overflow-hidden">
                                    <button
                                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                      className="px-2.5 py-1.5 text-slate-400 hover:text-white hover:bg-[#ffffff08] transition-all"
                                    >
                                      <Minus size={12} />
                                    </button>
                                    <span className="w-7 text-center text-white text-sm font-medium">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                      className="px-2.5 py-1.5 text-slate-400 hover:text-white hover:bg-[#ffffff08] transition-all"
                                    >
                                      <Plus size={12} />
                                    </button>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-[#00f5ff] font-bold text-sm">
                                      {formatPrice(item.product.price * item.quantity)}
                                    </span>
                                    <button
                                      onClick={() => removeFromCart(item.product.id)}
                                      className="text-slate-500 hover:text-red-400 transition-colors p-1"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        <div className="flex gap-3 pt-2">
                          <Link
                            to="/shop"
                            className="btn-outline flex items-center gap-2 px-4 py-2.5 text-sm"
                          >
                            <ArrowLeft size={14} /> Continue Shopping
                          </Link>
                          <button
                            onClick={clearCart}
                            className="text-slate-400 hover:text-red-400 text-sm px-4 py-2.5 transition-colors ml-auto"
                          >
                            Clear Cart
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* ─── STEP 2: Details ──────────────────────────── */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="card-glass rounded-2xl border border-[#1e2a38] p-6 space-y-5"
                  >
                    <h3 className="text-white font-semibold text-lg mb-1">Contact & Delivery Details</h3>
                    <p className="text-slate-400 text-sm">We'll use this to confirm and deliver your order.</p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Full Name', placeholder: 'John Mwangi', type: 'text' },
                        { key: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email' },
                        { key: 'phone', label: 'Phone Number', placeholder: '+254 7XX XXX XXX', type: 'tel' },
                        { key: 'city', label: 'City / Town', placeholder: 'Nairobi', type: 'text' },
                      ].map(({ key, label, placeholder, type }) => (
                        <div key={key}>
                          <label className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1.5 block">
                            {label}
                          </label>
                          <input
                            type={type}
                            placeholder={placeholder}
                            value={form[key as keyof CheckoutForm]}
                            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                            className={`w-full px-4 py-3 rounded-xl border bg-[#080c10] text-white placeholder-slate-600 text-sm focus:outline-none transition-all ${
                              errors[key as keyof CheckoutForm]
                                ? 'border-red-500 focus:border-red-400'
                                : 'border-[#1e2a38] focus:border-[#00f5ff55]'
                            }`}
                          />
                          {errors[key as keyof CheckoutForm] && (
                            <p className="text-red-400 text-xs mt-1">{errors[key as keyof CheckoutForm]}</p>
                          )}
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1.5 block">
                        Delivery Address
                      </label>
                      <input
                        type="text"
                        placeholder="Street, Estate, Building..."
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border bg-[#080c10] text-white placeholder-slate-600 text-sm focus:outline-none transition-all ${
                          errors.address ? 'border-red-500' : 'border-[#1e2a38] focus:border-[#00f5ff55]'
                        }`}
                      />
                      {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                    </div>

                    <div>
                      <label className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1.5 block">
                        Order Notes (Optional)
                      </label>
                      <textarea
                        placeholder="Any special instructions?"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-[#1e2a38] bg-[#080c10] text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#00f5ff55] transition-all resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => setStep(1)}
                        className="btn-outline flex items-center gap-2 px-4 py-3 text-sm"
                      >
                        <ArrowLeft size={14} /> Back
                      </button>
                      <button
                        onClick={handleSubmit}
                        className="btn-primary flex-1 py-3 text-sm flex items-center justify-center gap-2 font-semibold"
                      >
                        <Package size={16} />
                        Confirm Order — {formatPrice(totalPrice)}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-glass rounded-2xl border border-[#1e2a38] p-5 sticky top-24"
              >
                <h3 className="text-white font-semibold mb-4">Order Summary</h3>

                {state.items.length === 0 && step === 1 ? (
                  <p className="text-slate-500 text-sm text-center py-6">No items in cart</p>
                ) : (
                  <>
                    <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                      {state.items.map((item) => (
                        <div key={item.product.id} className="flex gap-2.5 text-sm">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-xs line-clamp-1">{item.product.name}</p>
                            <p className="text-slate-500 text-[11px]">× {item.quantity}</p>
                          </div>
                          <span className="text-[#00f5ff] text-xs font-semibold whitespace-nowrap">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-[#1e2a38] pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Items ({totalItems})</span>
                        <span className="text-white">{formatPrice(totalPrice)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Delivery</span>
                        <span className="text-green-400">Calculated at checkout</span>
                      </div>
                      <div className="flex justify-between font-bold pt-2 border-t border-[#1e2a38]">
                        <span className="text-white">Total</span>
                        <span className="text-gradient-cyan text-lg">{formatPrice(totalPrice)}</span>
                      </div>
                    </div>

                    {step === 1 && state.items.length > 0 && (
                      <button
                        onClick={() => setStep(2)}
                        className="btn-primary w-full mt-4 py-3 text-sm flex items-center justify-center gap-2 font-semibold"
                      >
                        Proceed to Checkout <ArrowRight size={14} />
                      </button>
                    )}

                    <div className="mt-4 p-3 rounded-xl border border-[#00f5ff22] bg-[#00f5ff06] flex items-start gap-2">
                      <Shield size={14} className="text-[#00f5ff] shrink-0 mt-0.5" />
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Your payment is 100% secure. We accept M-Pesa, cash on delivery, or bank transfer.
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
