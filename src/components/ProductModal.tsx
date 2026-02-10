import { Product } from '@/data/products';
import { useApp } from '@/context/AppContext';
import { motion } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import Footer from './Footer';

export default function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { state, dispatch } = useApp();
  const isSaved = state.savedProducts.includes(product.id);

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative glass-panel-solid rounded-t-2xl sm:rounded-2xl p-6 w-full sm:max-w-md max-h-[85vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-secondary transition-colors"><X size={18} className="text-foreground" /></button>

        <div className="w-full h-64 rounded-xl mb-4 overflow-hidden">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <h2 className="text-lg font-bold text-foreground">{product.name}</h2>
        <p className="text-sm text-primary font-semibold">₹{product.priceINR.toLocaleString('en-IN')}</p>
        <p className="text-xs text-muted-foreground mt-1">from Drippr</p>

        <p className="text-sm text-muted-foreground mt-3">{product.shortDescription}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {product.occasionTags.map(t => <span key={t} className="chip text-[10px] py-1 px-2">{t}</span>)}
          {product.seasonTags.map(t => <span key={t} className="chip text-[10px] py-1 px-2">{t}</span>)}
        </div>

        <div className="mt-4 space-y-2">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SAVE_PRODUCT', payload: product.id })}
            className={`w-full chip justify-center gap-2 py-2.5 ${isSaved ? 'chip-active' : ''}`}
          >
            <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />{isSaved ? 'Saved' : 'Save to Lookbook'}
          </button>
          <button className="commerce-btn-disabled w-full text-center" disabled>Add to Cart</button>
          <button className="commerce-btn-disabled w-full text-center" disabled>Buy Now</button>
          <p className="text-[10px] text-muted-foreground text-center">Disabled in prototype</p>
        </div>

        <Footer inline />
      </motion.div>
    </div>
  );
}
