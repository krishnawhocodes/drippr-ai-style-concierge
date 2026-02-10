import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Filter } from 'lucide-react';
import { PRODUCTS, Product } from '@/data/products';
import { useApp } from '@/context/AppContext';
import ProductModal from '@/components/ProductModal';
import FloatingApparel from '@/components/FloatingApparel';
import Footer from '@/components/Footer';

const FILTER_OPTIONS: Record<string, string[]> = {
  Category: ['Top', 'Bottom', 'Shoes', 'Outerwear', 'Accessory', "Let's go with all options"],
  Occasion: ['Casual', 'Party', 'Semi-formal', 'Formal', 'Streetwear', 'Office', 'Date night', 'Vacation', 'Wedding guest', 'Gym', "Let's go with all options"],
  Season: ['Summer', 'Winter', 'Monsoon', 'AC-heavy indoor', "Let's go with all options"],
  Fit: ['Slim', 'Regular', 'Oversized', "Let's go with all options"],
  Color: ['Black', 'White', 'Navy', 'Blue', 'Brown', 'Beige', 'Olive', 'Grey', "Let's go with all options"],
};

export default function Shop() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (filters.Occasion && filters.Occasion !== "Let's go with all options") {
        if (!p.occasionTags.includes(filters.Occasion)) return false;
      }
      if (filters.Season && filters.Season !== "Let's go with all options") {
        if (!p.seasonTags.includes(filters.Season)) return false;
      }
      if (filters.Category && filters.Category !== "Let's go with all options") {
        if (p.category !== filters.Category.toLowerCase()) return false;
      }
      if (filters.Fit && filters.Fit !== "Let's go with all options") {
        if (!p.fitTags.includes(filters.Fit)) return false;
      }
      if (filters.Color && filters.Color !== "Let's go with all options") {
        if (!p.colors.includes(filters.Color)) return false;
      }
      return true;
    });
  }, [filters]);

  const activeFilterCount = Object.values(filters).filter(v => v && v !== "Let's go with all options").length;

  return (
    <div className="relative min-h-[100dvh]">
      <FloatingApparel />
      <div className="fixed inset-0 z-[1] pointer-events-none" style={{ background: 'hsl(var(--overlay-bg))' }} />
      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-12" style={{ paddingTop: 'max(5.5rem, env(safe-area-inset-top))' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="p-2 rounded-lg hover:bg-secondary/60 transition-colors"><ArrowLeft size={20} className="text-foreground" /></button>
            <div>
              <h1 className="text-xl font-bold text-foreground">Drippr Inventory (Prototype)</h1>
              <p className="text-xs text-muted-foreground">{filtered.length} products</p>
            </div>
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className="chip gap-1.5">
            <Filter size={14} />Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
          </button>
        </div>

        {showFilters && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="glass-panel rounded-2xl p-4 mb-6 space-y-3 overflow-hidden">
            {Object.entries(FILTER_OPTIONS).map(([group, options]) => (
              <div key={group}>
                <p className="text-xs font-semibold text-muted-foreground mb-1.5">{group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {options.map(opt => (
                    <button
                      key={opt}
                      onClick={() => setFilters(prev => ({ ...prev, [group]: prev[group] === opt ? '' : opt }))}
                      className={`chip text-[11px] py-1 px-2.5 ${filters[group] === opt ? 'chip-active' : ''}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {activeFilterCount > 0 && (
              <button onClick={() => setFilters({})} className="text-xs text-primary hover:underline">Clear all filters</button>
            )}
          </motion.div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 pb-4">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="glass-panel rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="w-full aspect-[4/5] overflow-hidden">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-3 space-y-1.5">
                <p className="text-sm font-semibold text-foreground truncate">{product.name}</p>
                <p className="text-xs text-primary font-semibold">₹{product.priceINR.toLocaleString('en-IN')}</p>
                <p className="text-[10px] text-muted-foreground">from Drippr</p>
                <div className="flex gap-1.5 pt-1">
                  <button
                    onClick={e => { e.stopPropagation(); dispatch({ type: 'TOGGLE_SAVE_PRODUCT', payload: product.id }); }}
                    className={`chip text-[10px] py-1 px-2 gap-1 ${state.savedProducts.includes(product.id) ? 'chip-active' : ''}`}
                  >
                    <Heart size={10} fill={state.savedProducts.includes(product.id) ? 'currentColor' : 'none'} />Save
                  </button>
                </div>
                <div className="flex gap-1.5 pt-1">
                  <button className="commerce-btn-disabled flex-1 text-center text-[10px] py-1.5" disabled>Add to Cart</button>
                  <button className="commerce-btn-disabled flex-1 text-center text-[10px] py-1.5" disabled>Buy Now</button>
                </div>
                <p className="text-[9px] text-muted-foreground text-center">Disabled in prototype</p>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products match your filters.</p>
            <button onClick={() => setFilters({})} className="mt-2 text-primary text-sm hover:underline">Clear filters</button>
          </div>
        )}
      </div>

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
      <Footer />
    </div>
  );
}
