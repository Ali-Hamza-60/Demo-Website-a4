import { useRef, useState, MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star, Zap } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';

interface Props {
  product: Product;
  index?: number;
}

function formatPrice(p: number) {
  return `KES ${p.toLocaleString()}`;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -8;
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 8;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleAddToCart = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(product, rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovered(true)}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, mass: 0.5 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        className="relative group cursor-pointer"
      >
        <Link to={`/product/${product.id}`} className="block">
          <div className="card-glass card-glass-hover rounded-2xl overflow-hidden border border-[#1e2a38]">
            {/* Image Container */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0d1117] to-[#131920] h-48">
              <motion.img
                src={product.image}
                alt={product.name}
                animate={{ scale: isHovered ? 1.08 : 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover"
              />

              {/* Overlay on hover */}
              <motion.div
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center pb-4 gap-2"
              >
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="btn-primary flex items-center gap-1.5 px-3 py-2 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart size={12} />
                  Add to Cart
                </button>
                <Link
                  to={`/product/${product.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="btn-outline flex items-center gap-1.5 px-3 py-2 text-xs font-semibold"
                >
                  <Eye size={12} />
                  View
                </Link>
              </motion.div>

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {product.badge && (
                  <span className="bg-gradient-to-r from-[#00f5ff] to-[#0066cc] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {product.badge}
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    NEW
                  </span>
                )}
                {discount > 0 && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    -{discount}%
                  </span>
                )}
              </div>

              {/* Stock */}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white text-sm font-semibold bg-black/80 px-4 py-2 rounded-lg border border-[#ffffff22]">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-[#00f5ff] text-[10px] font-semibold uppercase tracking-wider border border-[#00f5ff33] rounded-full px-2 py-0.5">
                  {product.brand}
                </span>
                <span className="text-slate-500 text-[10px] uppercase tracking-wider">
                  {product.category}
                </span>
              </div>

              <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2 mb-2 group-hover:text-[#00f5ff] transition-colors duration-200">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={10}
                      className={i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}
                    />
                  ))}
                </div>
                <span className="text-slate-400 text-[11px]">{product.rating} ({product.reviewCount})</span>
              </div>

              {/* Price */}
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-[#00f5ff] font-bold text-base">{formatPrice(product.price)}</div>
                  {product.originalPrice && (
                    <div className="text-slate-500 text-xs line-through">{formatPrice(product.originalPrice)}</div>
                  )}
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-8 h-8 rounded-lg bg-[#00f5ff22] border border-[#00f5ff44] flex items-center justify-center text-[#00f5ff] hover:bg-[#00f5ff33] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Zap size={14} />
                </motion.button>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
