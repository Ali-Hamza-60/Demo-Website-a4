import { useState, useRef, MouseEvent } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ShoppingCart,
  Check,
  Shield,
  ChevronDown,
  ArrowLeft,
  Package,
  Truck,
  RotateCcw,
  Zap,
} from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ui/ProductCard';

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49" />
  </svg>
);

function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#1e2a38] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#ffffff04] transition-colors"
      >
        <span className="text-white font-semibold text-sm">{title}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={16} className="text-slate-400" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-[#1e2a38] pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function formatPrice(p: number) {
  return `KES ${p.toLocaleString()}`;
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [magnify, setMagnify] = useState(false);
  const [magnifyPos, setMagnifyPos] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);
  const addBtnRef = useRef<HTMLButtonElement>(null);

  if (!product) {
    return (
      <PageTransition>
        <div className="min-h-screen pt-24 flex flex-col items-center justify-center gap-4">
          <div className="text-6xl">😕</div>
          <h2 className="text-white text-2xl font-bold">Product Not Found</h2>
          <button onClick={() => navigate('/shop')} className="btn-primary px-6 py-3 text-sm">
            Back to Shop
          </button>
        </div>
      </PageTransition>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!addBtnRef.current) return;
    const rect = addBtnRef.current.getBoundingClientRect();
    for (let i = 0; i < quantity; i++) {
      addToCart(product, rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleImageHover = (e: MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMagnifyPos({ x, y });
  };

  const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(
    `Hi TTS Computers! I want to order:\n\n*${product.name}*\nPrice: ${formatPrice(product.price)}\nQty: ${quantity}\n\nProduct Link: ${window.location.href}`
  )}`;

  return (
    <PageTransition>
      <div className="min-h-screen pt-20">
        {/* Breadcrumb */}
        <div className="border-b border-[#1e2a38] bg-[#05080c]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Link to="/" className="hover:text-slate-300 transition-colors">Home</Link>
              <span>/</span>
              <Link to="/shop" className="hover:text-slate-300 transition-colors">Shop</Link>
              <span>/</span>
              <Link to={`/shop?category=${product.category}`} className="hover:text-slate-300 transition-colors">
                {product.category}
              </Link>
              <span>/</span>
              <span className="text-slate-300 truncate max-w-48">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-8 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <motion.div
                ref={imageRef}
                className="relative overflow-hidden rounded-2xl border border-[#1e2a38] bg-[#0d1117] aspect-square cursor-zoom-in"
                onMouseEnter={() => setMagnify(true)}
                onMouseLeave={() => setMagnify(false)}
                onMouseMove={handleImageHover}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: magnify ? 1.15 : 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                    style={
                      magnify
                        ? { transformOrigin: `${magnifyPos.x}% ${magnifyPos.y}%` }
                        : undefined
                    }
                  />
                </AnimatePresence>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.badge && (
                    <span className="bg-gradient-to-r from-[#00f5ff] to-[#0066cc] text-black text-xs font-bold px-3 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      -{discount}% OFF
                    </span>
                  )}
                </div>

                {magnify && (
                  <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[10px] px-2 py-1 rounded-lg backdrop-blur-sm">
                    Hover to zoom
                  </div>
                )}
              </motion.div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`shrink-0 w-20 h-20 rounded-xl border-2 overflow-hidden transition-all duration-200 ${
                        activeImage === i
                          ? 'border-[#00f5ff] shadow-[0_0_12px_rgba(0,245,255,0.4)]'
                          : 'border-[#1e2a38] hover:border-[#00f5ff66]'
                      }`}
                    >
                      <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category & Brand */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[#00f5ff] text-xs font-semibold border border-[#00f5ff33] rounded-full px-3 py-1 uppercase tracking-wider">
                  {product.brand}
                </span>
                <span className="text-slate-500 text-xs border border-[#1e2a38] rounded-full px-3 py-1 uppercase tracking-wider">
                  {product.category}
                </span>
                {product.inStock ? (
                  <span className="text-green-400 text-xs border border-green-500/30 bg-green-500/10 rounded-full px-3 py-1 flex items-center gap-1">
                    <Check size={10} /> In Stock
                  </span>
                ) : (
                  <span className="text-red-400 text-xs border border-red-500/30 bg-red-500/10 rounded-full px-3 py-1">
                    Out of Stock
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight font-['Space_Grotesk']">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}
                    />
                  ))}
                </div>
                <span className="text-white font-semibold text-sm">{product.rating}</span>
                <span className="text-slate-500 text-sm">({product.reviewCount} reviews)</span>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">{product.shortDescription}</p>

              {/* Price */}
              <div className="flex items-end gap-3 pb-4 border-b border-[#1e2a38]">
                <span className="text-4xl font-black text-gradient-cyan">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <div className="mb-1">
                    <span className="text-slate-500 line-through text-sm block">{formatPrice(product.originalPrice)}</span>
                    <span className="text-green-400 text-xs">Save {formatPrice(product.originalPrice - product.price)}</span>
                  </div>
                )}
              </div>

              {/* ✓ Compatibility Trust Badge */}
              {(product.series.length > 0 || product.compatibility.length > 0) && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-start gap-3 px-4 py-4 rounded-xl border border-green-500/40 bg-green-500/5"
                >
                  <div className="w-8 h-8 rounded-full border-2 border-green-500 flex items-center justify-center shrink-0 pulse-green">
                    <Check size={14} className="text-green-400" />
                  </div>
                  <div>
                    <p className="text-green-400 font-semibold text-sm">
                      ✓ 100% Guaranteed Compatible with Your Selected Model
                    </p>
                    <p className="text-slate-400 text-xs mt-0.5">
                      Compatible with: {product.compatibility.join(', ')}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-slate-400 text-sm">Quantity:</span>
                  <div className="flex items-center gap-2 border border-[#1e2a38] rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2.5 text-slate-400 hover:text-white hover:bg-[#ffffff08] transition-all text-lg leading-none"
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-white font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2.5 text-slate-400 hover:text-white hover:bg-[#ffffff08] transition-all text-lg leading-none"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    ref={addBtnRef}
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    whileTap={{ scale: 0.97 }}
                    className={`flex-1 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed ${
                      addedFeedback
                        ? 'bg-green-500 text-white'
                        : 'btn-primary'
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check size={16} /> Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={16} /> Add to Cart — {formatPrice(product.price * quantity)}
                      </>
                    )}
                  </motion.button>
                </div>

                {/* WhatsApp CTA */}
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 bg-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all duration-200"
                >
                  <WhatsAppIcon />
                  Order via WhatsApp — Instant Reply
                </motion.a>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#1e2a38]">
                {[
                  { icon: Shield, label: 'OEM Genuine', sub: 'Factory Parts' },
                  { icon: Truck, label: 'Fast Delivery', sub: 'CBD Same-Day' },
                  { icon: RotateCcw, label: 'Easy Returns', sub: '7-Day Policy' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="text-center p-3 rounded-xl border border-[#1e2a38] bg-[#0d1117]">
                    <Icon size={18} className="text-[#00f5ff] mx-auto mb-1.5" />
                    <div className="text-white text-[11px] font-semibold">{label}</div>
                    <div className="text-slate-500 text-[10px]">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Accordions */}
          <div className="grid lg:grid-cols-2 gap-6 mb-16">
            <div className="space-y-3">
              <AccordionItem title="Technical Specifications">
                <div className="space-y-2">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-start gap-4 py-2 border-b border-[#1e2a38] last:border-0">
                      <span className="text-slate-400 text-sm">{key}</span>
                      <span className="text-white text-sm text-right max-w-48">{value}</span>
                    </div>
                  ))}
                </div>
              </AccordionItem>

              <AccordionItem title="Compatibility Matrix">
                <div className="space-y-2">
                  {product.compatibility.map((item) => (
                    <div key={item} className="flex items-center gap-2 py-1">
                      <Check size={13} className="text-green-400 shrink-0" />
                      <span className="text-slate-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </AccordionItem>
            </div>

            <div className="space-y-3">
              <AccordionItem title="Product Description">
                <p className="text-slate-300 text-sm leading-relaxed">{product.description}</p>
              </AccordionItem>

              <AccordionItem title="Shipping & Warranty">
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="flex items-start gap-2">
                    <Truck size={14} className="text-[#00f5ff] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Nairobi CBD:</span> Same-day delivery before 3PM
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Package size={14} className="text-[#00f5ff] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Other Regions:</span> 1–3 business days (G4S courier)
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Shield size={14} className="text-[#00f5ff] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Warranty:</span> {product.specs['Warranty'] || '3 Months TTS Warranty'}
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <RotateCcw size={14} className="text-[#00f5ff] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Returns:</span> 7-day no-questions-asked return on unused items
                    </div>
                  </div>
                </div>
              </AccordionItem>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Related <span className="text-gradient-cyan">Products</span>
                </h2>
                <Link to={`/shop?brand=${product.brand}`} className="btn-outline px-4 py-2 text-xs flex items-center gap-1.5">
                  <Zap size={12} /> View More
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating WhatsApp */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.7)] transition-all duration-200"
        title="Order via WhatsApp"
      >
        <WhatsAppIcon />
      </motion.a>
    </PageTransition>
  );
}
