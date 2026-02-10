import { useApp, ThemeType, BgIntensity } from '@/context/AppContext';
import { ShoppingBag, Shield, RotateCcw, Camera, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Footer from './Footer';

const THEMES: { id: ThemeType; label: string }[] = [
  { id: 'luxury', label: 'Luxury Black' },
  { id: 'beige', label: 'Minimal Beige' },
  { id: 'neon', label: 'Neon Streetwear' },
];

const BG_OPTIONS: BgIntensity[] = ['low', 'medium', 'high'];

export default function TopBar() {
  const { state, dispatch } = useApp();
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel px-3 py-2.5 flex items-center justify-between gap-2" style={{ paddingTop: 'max(0.625rem, env(safe-area-inset-top))' }}>
        {/* Left: Branding */}
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-bold tracking-widest text-primary truncate">DRIPPR AI</span>
          <span className="text-[10px] text-muted-foreground truncate">Connected store: Drippr</span>
        </div>

        {/* Center: Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Theme dropdown */}
          <div className="relative">
            <button onClick={() => setThemeOpen(!themeOpen)} className="text-xs font-semibold text-foreground px-3 py-1.5 rounded-lg border border-border hover:bg-secondary/60 transition-colors">
              Theme: {THEMES.find(t => t.id === state.theme)?.label}
            </button>
            {themeOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setThemeOpen(false)} />
                <div className="absolute left-0 top-full mt-1.5 z-50 glass-panel-solid rounded-xl p-1.5 min-w-[160px] animate-scale-in">
                  {THEMES.map(t => (
                    <button
                      key={t.id}
                      onClick={() => { dispatch({ type: 'SET_THEME', payload: t.id }); setThemeOpen(false); }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${state.theme === t.id ? 'bg-primary/20 text-primary font-semibold' : 'text-foreground hover:bg-secondary'}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Background intensity */}
          <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <span>BG:</span>
            {BG_OPTIONS.map(opt => (
              <button
                key={opt}
                onClick={() => dispatch({ type: 'SET_BG_INTENSITY', payload: opt })}
                className={`px-2 py-1 rounded-md capitalize transition-colors ${state.bgIntensity === opt ? 'bg-primary/20 text-primary font-semibold' : 'text-foreground hover:bg-secondary'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          {/* Bag */}
          <button onClick={() => dispatch({ type: 'SET_LOOKBOOK', payload: true })} className="relative p-2 rounded-lg transition-colors hover:bg-secondary/60" aria-label="View bag">
            <ShoppingBag size={16} className="text-foreground" />
            {state.bagItems.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">{state.bagItems.length}</span>
            )}
          </button>

          <button onClick={() => dispatch({ type: 'SET_LOOKBOOK', payload: true })} className="p-2 rounded-lg transition-colors hover:bg-secondary/60" aria-label="Lookbook"><BookOpen size={16} className="text-foreground" /></button>

          <button onClick={() => setShowPrivacy(true)} className="p-2 rounded-lg transition-colors hover:bg-secondary/60" aria-label="Privacy"><Shield size={16} className="text-foreground" /></button>

          <button onClick={() => setShowReset(true)} className="p-2 rounded-lg transition-colors hover:bg-secondary/60" aria-label="Reset"><RotateCcw size={16} className="text-foreground" /></button>
        </div>
      </header>

      {/* Mobile controls row */}
      <div className="fixed top-[52px] left-0 right-0 z-50 sm:hidden glass-panel px-3 py-1.5 flex items-center justify-between gap-2" style={{ borderTop: 'none' }}>
        <div className="relative">
          <button onClick={() => setThemeOpen(!themeOpen)} className="text-[11px] font-semibold text-foreground px-2.5 py-1 rounded-lg border border-border">
            Theme: {THEMES.find(t => t.id === state.theme)?.label}
          </button>
          {themeOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setThemeOpen(false)} />
              <div className="absolute left-0 top-full mt-1 z-50 glass-panel-solid rounded-xl p-1.5 min-w-[150px] animate-scale-in">
                {THEMES.map(t => (
                  <button
                    key={t.id}
                    onClick={() => { dispatch({ type: 'SET_THEME', payload: t.id }); setThemeOpen(false); }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${state.theme === t.id ? 'bg-primary/20 text-primary font-semibold' : 'text-foreground hover:bg-secondary'}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <span>BG:</span>
          {BG_OPTIONS.map(opt => (
            <button
              key={opt}
              onClick={() => dispatch({ type: 'SET_BG_INTENSITY', payload: opt })}
              className={`px-1.5 py-0.5 rounded capitalize transition-colors ${state.bgIntensity === opt ? 'bg-primary/20 text-primary font-semibold' : 'text-foreground hover:bg-secondary'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Privacy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowPrivacy(false)}>
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          <div className="relative glass-panel-solid rounded-2xl p-6 max-w-sm w-full animate-scale-in" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-foreground mb-3">Privacy Notice</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">Prototype: photo analysis is simulated; images are not stored. No data leaves your browser.</p>
            <button onClick={() => setShowPrivacy(false)} className="mt-4 w-full commerce-btn-enabled text-center">Got it</button>
            <Footer inline />
          </div>
        </div>
      )}

      {/* Reset Modal */}
      {showReset && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowReset(false)}>
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          <div className="relative glass-panel-solid rounded-2xl p-6 max-w-sm w-full animate-scale-in" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-foreground mb-3">Reset styling session?</h2>
            <p className="text-sm text-muted-foreground mb-4">This will clear your preferences, chat history, and bag.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowReset(false)} className="flex-1 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors">Cancel</button>
              <button onClick={() => { dispatch({ type: 'RESET' }); setShowReset(false); if (location.pathname !== '/') navigate('/'); }} className="flex-1 commerce-btn-enabled text-center">Reset</button>
            </div>
            <Footer inline />
          </div>
        </div>
      )}
    </>
  );
}
