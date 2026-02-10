import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Zap, ArrowRightLeft, Eye } from 'lucide-react';
import { Outfit, getOutfitProducts, getOutfitPrice, Product } from '@/data/products';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';
import { useState } from 'react';
import Footer from './Footer';

function ProductThumb({ product }: { product: Product }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-14 h-14 rounded-lg overflow-hidden">
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <span className="text-[10px] text-muted-foreground truncate max-w-[60px]">{product.name}</span>
    </div>
  );
}

export default function OutfitCard({ outfit, index, inShop = false }: { outfit: Outfit; index: number; inShop?: boolean }) {
  const { state, dispatch } = useApp();
  const products = getOutfitProducts(outfit);
  const price = getOutfitPrice(outfit);
  const isSaved = state.savedOutfits.includes(outfit.id);
  const [showDetail, setShowDetail] = useState(false);

  const handleAddToCart = () => {
    products.forEach(p => dispatch({ type: 'ADD_TO_BAG', payload: p.id }));
    toast.success(`"${outfit.title}" added to bag!`, { description: `${products.length} items` });
  };

  const handleBuyNow = () => {
    toast.success('Buy Now (Prototype)', { description: 'Checkout is simulated in this prototype.' });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.12, duration: 0.4 }}
        className="glass-panel rounded-2xl p-4 space-y-3"
      >
        <div className="flex items-start justify-between">
          <h3 className="text-sm font-bold text-foreground">{outfit.title}</h3>
          <span className="text-xs font-semibold text-primary">₹{price.toLocaleString('en-IN')}</span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {products.map(p => <ProductThumb key={p.id} product={p} />)}
        </div>

        <p className="text-xs text-muted-foreground italic">"{outfit.whyTemplate}"</p>

        <div className="flex flex-wrap gap-2">
          <button onClick={() => setShowDetail(true)} className="chip text-xs gap-1"><Eye size={12} />Details</button>
          <button onClick={() => toast.info('Swap item (simulated)', { description: 'Alternative items would appear here.' })} className="chip text-xs gap-1"><ArrowRightLeft size={12} />Swap</button>
          <button onClick={() => dispatch({ type: 'TOGGLE_SAVE_OUTFIT', payload: outfit.id })} className={`chip text-xs gap-1 ${isSaved ? 'chip-active' : ''}`}><Heart size={12} fill={isSaved ? 'currentColor' : 'none'} />Save</button>
        </div>

        <div className="flex gap-2 pt-1">
          {inShop ? (
            <>
              <button className="commerce-btn-disabled flex-1 text-center text-xs" disabled>Add to Cart</button>
              <button className="commerce-btn-disabled flex-1 text-center text-xs" disabled>Buy Now</button>
            </>
          ) : (
            <>
              <button onClick={handleAddToCart} className="commerce-btn-enabled flex-1 text-center text-xs flex items-center justify-center gap-1"><ShoppingCart size={14} />Add to Cart</button>
              <button onClick={handleBuyNow} className="flex-1 px-4 py-2 rounded-lg text-xs font-semibold border border-primary text-primary hover:bg-primary/10 transition-colors flex items-center justify-center gap-1"><Zap size={14} />Buy Now</button>
            </>
          )}
        </div>
        {inShop && <p className="text-[10px] text-muted-foreground text-center">Disabled in prototype</p>}
      </motion.div>

      {showDetail && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowDetail(false)}>
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative glass-panel-solid rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold text-foreground mb-1">{outfit.title}</h2>
            <p className="text-xs text-muted-foreground mb-4">from Drippr • ₹{price.toLocaleString('en-IN')}</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {products.map(p => (
                <div key={p.id} className="rounded-xl overflow-hidden bg-secondary/50">
                  <img src={p.imageUrl} alt={p.name} className="w-full h-32 object-cover" loading="lazy" />
                  <div className="p-2">
                    <p className="text-xs font-semibold text-foreground">{p.name}</p>
                    <p className="text-[10px] text-muted-foreground">₹{p.priceINR.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic mb-4">"{outfit.whyTemplate}"</p>
            <div className="flex gap-2">
              {inShop ? (
                <>
                  <button className="commerce-btn-disabled flex-1 text-center" disabled>Add to Cart</button>
                  <button className="commerce-btn-disabled flex-1 text-center" disabled>Buy Now</button>
                </>
              ) : (
                <>
                  <button onClick={handleAddToCart} className="commerce-btn-enabled flex-1 text-center">Add to Cart</button>
                  <button onClick={handleBuyNow} className="flex-1 px-4 py-2 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-colors">Buy Now</button>
                </>
              )}
            </div>
            {inShop && <p className="text-[10px] text-muted-foreground text-center mt-1">Disabled in prototype</p>}
            <button onClick={() => setShowDetail(false)} className="mt-3 w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors">Close</button>
            <Footer inline />
          </motion.div>
        </div>
      )}
    </>
  );
}
