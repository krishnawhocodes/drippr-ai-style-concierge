import { useApp } from '@/context/AppContext';
import { X, Trash2, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { OUTFITS, getProductById, getOutfitPrice } from '@/data/products';
import { toast } from 'sonner';
import Footer from './Footer';

export default function LookbookDrawer() {
  const { state, dispatch } = useApp();

  if (!state.showLookbook) return null;

  const savedOutfitData = OUTFITS.filter(o => state.savedOutfits.includes(o.id));
  const savedProductData = state.savedProducts.map(id => getProductById(id)).filter(Boolean);

  return (
    <div className="fixed inset-0 z-[90]" onClick={() => dispatch({ type: 'SET_LOOKBOOK', payload: false })}>
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm" />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="absolute right-0 top-0 bottom-0 w-full max-w-sm glass-panel-solid border-l border-border overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 space-y-5" style={{ paddingTop: 'max(1.25rem, env(safe-area-inset-top))' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Your Lookbook</h2>
            <button onClick={() => dispatch({ type: 'SET_LOOKBOOK', payload: false })} className="p-2 rounded-lg hover:bg-secondary transition-colors"><X size={18} className="text-foreground" /></button>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">Saved Outfits ({savedOutfitData.length})</h3>
            {savedOutfitData.length === 0 && <p className="text-xs text-muted-foreground">No saved outfits yet.</p>}
            {savedOutfitData.map(outfit => (
              <div key={outfit.id} className="rounded-xl p-3 mb-3 space-y-2 bg-secondary/30">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">{outfit.title}</span>
                  <span className="text-xs text-primary font-semibold">₹{getOutfitPrice(outfit).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const prods = [outfit.topId, outfit.bottomId, outfit.shoesId, outfit.accessoryId, outfit.outerwearId].filter(Boolean) as string[];
                      prods.forEach(id => dispatch({ type: 'ADD_TO_BAG', payload: id }));
                      toast.success(`"${outfit.title}" added to bag!`);
                    }}
                    className="chip text-xs gap-1"
                  >
                    <ShoppingCart size={12} />Add to Bag
                  </button>
                  <button onClick={() => dispatch({ type: 'REMOVE_SAVED_OUTFIT', payload: outfit.id })} className="chip text-xs gap-1 text-destructive"><Trash2 size={12} />Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">Saved Products ({savedProductData.length})</h3>
            {savedProductData.length === 0 && <p className="text-xs text-muted-foreground">No saved products yet.</p>}
            {savedProductData.map(product => product && (
              <div key={product.id} className="rounded-xl p-3 mb-3 flex items-center gap-3 bg-secondary/30">
                <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">₹{product.priceINR.toLocaleString('en-IN')} • from Drippr</p>
                </div>
                <button onClick={() => dispatch({ type: 'REMOVE_SAVED_PRODUCT', payload: product.id })} className="p-1.5 rounded-lg hover:bg-secondary transition-colors"><Trash2 size={14} className="text-destructive" /></button>
              </div>
            ))}
          </div>

          <Footer inline />
        </div>
      </motion.div>
    </div>
  );
}
