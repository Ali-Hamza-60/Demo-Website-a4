import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown, Grid3X3, List } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import ProductCard from '../components/ui/ProductCard';
import SmartFinder from '../components/shop/SmartFinder';
import { products, categories } from '../data/products';
import { Product } from '../types';

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Newest', value: 'new' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Smart Finder state
  const [finderBrand, setFinderBrand] = useState(searchParams.get('brand') || '');
  const [finderSeries, setFinderSeries] = useState('');
  const [finderModel, setFinderModel] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    const brand = searchParams.get('brand');
    if (brand) setFinderBrand(brand);
  }, [searchParams]);

  const handleFinderFilter = (brand: string, series: string, model: string) => {
    setFinderBrand(brand);
    setFinderSeries(series);
    setFinderModel(model);
  };

  const handleFinderClear = () => {
    setFinderBrand('');
    setFinderSeries('');
    setFinderModel('');
    setSearchParams({});
  };

  const filtered: Product[] = useMemo(() => {
    let result = [...products];

    // Smart finder filter
    if (finderBrand) {
      result = result.filter((p) => p.brand === finderBrand);
    }
    if (finderSeries) {
      result = result.filter((p) => p.series.includes(finderSeries));
    }
    if (finderModel) {
      result = result.filter((p) => p.models.includes(finderModel));
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Price range
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'new':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [finderBrand, finderSeries, finderModel, selectedCategory, searchQuery, priceRange, sortBy]);

  const isFiltered = !!(finderBrand || finderModel || selectedCategory !== 'All' || searchQuery);

  return (
    <PageTransition>
      <div className="min-h-screen pt-20">
        {/* Page Header */}
        <div className="border-b border-[#1e2a38] bg-[#05080c]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <nav className="text-xs text-slate-500 mb-3 flex items-center gap-2">
              <span>Home</span>
              <span>/</span>
              <span className="text-[#00f5ff]">Shop</span>
              {selectedCategory !== 'All' && (
                <>
                  <span>/</span>
                  <span className="text-slate-300">{selectedCategory}</span>
                </>
              )}
            </nav>
            <h1 className="text-4xl sm:text-5xl font-black text-white font-['Space_Grotesk']">
              {finderModel
                ? `Parts for ${[finderBrand, finderSeries, finderModel].filter(Boolean).join(' ')}`
                : selectedCategory !== 'All'
                ? selectedCategory
                : 'All Products'}
            </h1>
            <p className="text-slate-400 mt-2 text-sm">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
              {finderBrand ? ` — Compatible with ${[finderBrand, finderSeries, finderModel].filter(Boolean).join(' ')}` : ''}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Mobile toolbar */}
          <div className="flex items-center gap-3 mb-6 lg:hidden">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="btn-outline flex items-center gap-2 px-4 py-2.5 text-sm"
            >
              <SlidersHorizontal size={15} />
              Filters
              {isFiltered && (
                <span className="w-4 h-4 bg-[#00f5ff] text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                  !
                </span>
              )}
            </button>
            <div className="flex-1 relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#1e2a38] bg-[#0d1117] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f5ff55] transition-all"
              />
            </div>
          </div>

          <div className="flex gap-8">
            {/* Sidebar */}
            <AnimatePresence>
              {(sidebarOpen || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
                <motion.aside
                  key="sidebar"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`w-72 shrink-0 space-y-5 ${
                    sidebarOpen ? 'block fixed inset-0 z-40 overflow-y-auto bg-[#080c10] p-4 pt-16' : 'hidden lg:block'
                  }`}
                >
                  {sidebarOpen && (
                    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-4 flex items-center justify-between border-b border-[#1e2a38] bg-[#080c10]">
                      <span className="text-white font-semibold">Filters</span>
                      <button onClick={() => setSidebarOpen(false)}>
                        <X size={18} className="text-slate-400" />
                      </button>
                    </div>
                  )}

                  {/* Smart Finder */}
                  <SmartFinder
                    onFilter={handleFinderFilter}
                    onClear={handleFinderClear}
                    activeBrand={finderBrand}
                    activeSeries={finderSeries}
                    activeModel={finderModel}
                  />

                  {/* Search */}
                  <div className="card-glass rounded-2xl p-5 border border-[#1e2a38]">
                    <h3 className="text-white font-semibold text-sm mb-3">Search</h3>
                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products..."
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#1e2a38] bg-[#080c10] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f5ff55] transition-all"
                      />
                      {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                          <X size={13} className="text-slate-400 hover:text-white" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="card-glass rounded-2xl p-5 border border-[#1e2a38]">
                    <h3 className="text-white font-semibold text-sm mb-3">Category</h3>
                    <div className="space-y-1">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-150 ${
                            selectedCategory === cat
                              ? 'text-[#00f5ff] bg-[#00f5ff11] border border-[#00f5ff33]'
                              : 'text-slate-400 hover:text-white hover:bg-[#ffffff06]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="card-glass rounded-2xl p-5 border border-[#1e2a38]">
                    <h3 className="text-white font-semibold text-sm mb-3">Price Range</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'All Prices', range: [0, 2000000] as [number, number] },
                        { label: 'Under KES 10,000', range: [0, 10000] as [number, number] },
                        { label: 'KES 10k – 50k', range: [10000, 50000] as [number, number] },
                        { label: 'KES 50k – 200k', range: [50000, 200000] as [number, number] },
                        { label: 'Above KES 200k', range: [200000, 2000000] as [number, number] },
                      ].map(({ label, range }) => (
                        <button
                          key={label}
                          onClick={() => setPriceRange(range)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-150 ${
                            priceRange[0] === range[0] && priceRange[1] === range[1]
                              ? 'text-[#00f5ff] bg-[#00f5ff11] border border-[#00f5ff33]'
                              : 'text-slate-400 hover:text-white hover:bg-[#ffffff06]'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <p className="text-slate-400 text-sm hidden sm:block">
                  Showing <span className="text-white font-medium">{filtered.length}</span> results
                </p>
                <div className="flex items-center gap-3 ml-auto">
                  {/* Sort */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none pl-3 pr-8 py-2 rounded-xl border border-[#1e2a38] bg-[#0d1117] text-white text-sm focus:outline-none focus:border-[#00f5ff55] cursor-pointer"
                    >
                      {sortOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  {/* View Toggle */}
                  <div className="flex rounded-xl border border-[#1e2a38] overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2.5 transition-all ${viewMode === 'grid' ? 'bg-[#00f5ff22] text-[#00f5ff]' : 'text-slate-400 hover:text-white'}`}
                    >
                      <Grid3X3 size={15} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2.5 transition-all ${viewMode === 'list' ? 'bg-[#00f5ff22] text-[#00f5ff]' : 'text-slate-400 hover:text-white'}`}
                    >
                      <List size={15} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              <AnimatePresence mode="wait">
                {filtered.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-24"
                  >
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-white font-semibold text-xl mb-2">No products found</h3>
                    <p className="text-slate-400 text-sm mb-6">
                      Try adjusting your filters or search query
                    </p>
                    <button
                      onClick={() => {
                        handleFinderClear();
                        setSelectedCategory('All');
                        setSearchQuery('');
                        setPriceRange([0, 2000000]);
                      }}
                      className="btn-primary px-6 py-2.5 text-sm"
                    >
                      Clear All Filters
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                        : 'space-y-4'
                    }
                  >
                    {filtered.map((product, i) => (
                      <ProductCard key={product.id} product={product} index={i} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
