import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/layout/CartDrawer';
import FlyingCartParticle from './components/ui/FlyingCartParticle';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen pt-24 flex flex-col items-center justify-center gap-6 text-center px-4">
      <div className="text-8xl font-black text-gradient-cyan font-['Space_Grotesk']">404</div>
      <h2 className="text-white text-3xl font-bold">Page Not Found</h2>
      <p className="text-slate-400 max-w-md">
        The page you're looking for doesn't exist. Head back to the shop to find what you need.
      </p>
      <div className="flex gap-3">
        <a href="/" className="btn-primary px-6 py-3 text-sm rounded-xl">
          Go Home
        </a>
        <a href="/shop" className="btn-outline px-6 py-3 text-sm rounded-xl">
          Browse Shop
        </a>
      </div>
    </div>
  );
}

function AppContent() {
  return (
    <div className="noise-overlay min-h-screen flex flex-col bg-[#080c10]">
      <Navbar />
      <main className="flex-1">
        <AnimatedRoutes />
      </main>
      <Footer />
      <CartDrawer />
      <FlyingCartParticle />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}
