import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, X, Zap } from 'lucide-react';
import { brandData } from '../../data/products';

interface Props {
  onFilter: (brand: string, series: string, model: string) => void;
  onClear: () => void;
  activeBrand: string;
  activeSeries: string;
  activeModel: string;
}

const dropdownVariants = {
  hidden: { opacity: 0, y: -10, scaleY: 0.95 },
  visible: { opacity: 1, y: 0, scaleY: 1 },
  exit: { opacity: 0, y: -8, scaleY: 0.95 },
};

function Select({
  label,
  step,
  value,
  options,
  onChange,
  disabled,
  active,
}: {
  label: string;
  step: number;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  disabled: boolean;
  active: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-2">
        <span
          className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
            active ? 'bg-[#00f5ff] text-black' : 'bg-[#1e2a38] text-slate-500'
          }`}
        >
          {step}
        </span>
        <span className={`text-xs font-semibold uppercase tracking-wider ${active ? 'text-[#00f5ff]' : 'text-slate-500'}`}>
          {label}
        </span>
      </div>
      <button
        onClick={() => !disabled && setOpen(!open)}
        disabled={disabled}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all duration-200 ${
          disabled
            ? 'border-[#1e2a38] bg-[#080c10] text-slate-600 cursor-not-allowed opacity-50'
            : value
            ? 'border-[#00f5ff55] bg-[#00f5ff0a] text-white'
            : 'border-[#1e2a38] bg-[#0d1117] text-slate-400 hover:border-[#00f5ff44] hover:text-slate-200'
        }`}
      >
        <span>{value || `Select ${label}...`}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''} ${
            disabled ? 'text-slate-700' : 'text-slate-400'
          }`}
        />
      </button>

      <AnimatePresence>
        {open && !disabled && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 right-0 mt-1.5 z-30 card-glass rounded-xl border border-[#00f5ff33] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            style={{ transformOrigin: 'top' }}
          >
            <div className="max-h-48 overflow-y-auto">
              {options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-all duration-150 ${
                    value === opt
                      ? 'text-[#00f5ff] bg-[#00f5ff11]'
                      : 'text-slate-300 hover:text-white hover:bg-[#ffffff08]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SmartFinder({ onFilter, onClear, activeBrand, activeSeries, activeModel }: Props) {
  const [brand, setBrand] = useState(activeBrand);
  const [series, setSeries] = useState(activeSeries);
  const [model, setModel] = useState(activeModel);

  const brandNames = brandData.map((b) => b.name);
  const selectedBrandData = brandData.find((b) => b.name === brand);
  const seriesNames = selectedBrandData ? selectedBrandData.series.map((s) => s.name) : [];
  const selectedSeriesData = selectedBrandData?.series.find((s) => s.name === series);
  const modelNumbers = selectedSeriesData ? selectedSeriesData.models : [];

  const handleBrandChange = (b: string) => {
    setBrand(b);
    setSeries('');
    setModel('');
  };

  const handleSeriesChange = (s: string) => {
    setSeries(s);
    setModel('');
  };

  const handleModelChange = (m: string) => {
    setModel(m);
    onFilter(brand, series, m);
  };

  const handleClear = () => {
    setBrand('');
    setSeries('');
    setModel('');
    onClear();
  };

  const hasFilter = !!(brand || series || model);

  return (
    <div className="card-glass rounded-2xl border border-[#00f5ff22] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#1e2a38] flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#00f5ff22] border border-[#00f5ff44] flex items-center justify-center">
          <Zap size={16} className="text-[#00f5ff]" />
        </div>
        <div>
          <h3 className="text-white font-semibold text-sm">Smart Part Finder</h3>
          <p className="text-slate-500 text-[11px]">Filter by your exact model</p>
        </div>
        {hasFilter && (
          <button
            onClick={handleClear}
            className="ml-auto flex items-center gap-1 text-slate-400 hover:text-red-400 text-xs transition-colors"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <div className="p-5 space-y-5">
        {/* Step 1: Brand */}
        <Select
          label="Laptop Brand"
          step={1}
          value={brand}
          options={brandNames}
          onChange={handleBrandChange}
          disabled={false}
          active={true}
        />

        {/* Step 2: Series */}
        <AnimatePresence>
          {brand && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Select
                label="Laptop Series"
                step={2}
                value={series}
                options={seriesNames}
                onChange={handleSeriesChange}
                disabled={!brand}
                active={!!brand}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step 3: Model */}
        <AnimatePresence>
          {series && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Select
                label="Model Number"
                step={3}
                value={model}
                options={modelNumbers}
                onChange={handleModelChange}
                disabled={!series}
                active={!!series}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Find Parts Button */}
        <button
          onClick={() => onFilter(brand, series, model)}
          disabled={!brand}
          className="w-full btn-primary py-3 flex items-center justify-center gap-2 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Search size={15} />
          {model ? `Show Compatible Parts` : brand ? 'Search Parts' : 'Select Brand to Start'}
        </button>

        {hasFilter && (
          <div className="text-[11px] text-slate-500 text-center">
            Showing parts compatible with:
            <span className="text-[#00f5ff] ml-1">{[brand, series, model].filter(Boolean).join(' › ')}</span>
          </div>
        )}
      </div>
    </div>
  );
}
