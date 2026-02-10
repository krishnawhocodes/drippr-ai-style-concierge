import { useApp } from '@/context/AppContext';
import { Upload, X } from 'lucide-react';
import { useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from './Footer';

export default function PhotoUpload({ onDone }: { onDone: () => void }) {
  const { state, dispatch } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const remaining = 3 - state.photos.length;
    Array.from(files).slice(0, remaining).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) dispatch({ type: 'ADD_PHOTO', payload: e.target.result as string });
      };
      reader.readAsDataURL(file);
    });
  }, [state.photos.length, dispatch]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const canProceed = state.photos.length >= 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="glass-panel rounded-2xl p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">Upload Your Style Photos</h3>
        <span className="text-xs text-muted-foreground">{state.photos.length}/3</span>
      </div>

      <div
        onDragOver={e => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/40 transition-colors"
      >
        <Upload size={28} className="text-muted-foreground" />
        <p className="text-sm text-muted-foreground text-center">
          <span className="hidden sm:inline">Drag & drop or click to upload</span>
          <span className="sm:hidden">Tap to select photos</span>
        </p>
        <p className="text-xs text-muted-foreground">2–3 photos for best results</p>
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={e => handleFiles(e.target.files)} />

      <AnimatePresence>
        {state.photos.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 overflow-x-auto pb-1">
            {state.photos.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden"
              >
                <img src={src} alt={`Upload ${i + 1}`} className="w-full h-full object-cover" />
                <button
                  onClick={(e) => { e.stopPropagation(); dispatch({ type: 'REMOVE_PHOTO', payload: i }); }}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-background/80 flex items-center justify-center"
                >
                  <X size={12} className="text-foreground" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {state.photos.length > 0 && state.photos.length < 2 && (
        <p className="text-xs text-destructive">Please upload at least 2 photos for analysis.</p>
      )}

      <button
        onClick={onDone}
        disabled={!canProceed}
        className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${canProceed ? 'commerce-btn-enabled' : 'commerce-btn-disabled'}`}
      >
        {canProceed ? `Analyze ${state.photos.length} Photos` : 'Upload at least 2 photos'}
      </button>
      <Footer inline />
    </motion.div>
  );
}
