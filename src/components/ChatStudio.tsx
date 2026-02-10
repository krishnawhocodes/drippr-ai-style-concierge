import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Send, Sparkles, Store } from 'lucide-react';
import { useApp, Message } from '@/context/AppContext';
import { FLOW_STEPS, getNextStepIndex } from '@/data/chatFlow';
import { selectOutfits } from '@/data/products';
import OutfitCard from './OutfitCard';
import PhotoUpload from './PhotoUpload';

const ANALYSIS_INSIGHTS = [
  '🎨 Dominant palette: warm neutrals with occasional dark accents',
  '👔 Style cue: structured silhouettes with relaxed layering',
  '✨ Texture preference: smooth fabrics with matte finishes',
  '📐 Fit tendency: tailored through torso, relaxed at hem',
  '🌈 Color confidence: high comfort with earth tones',
];

const PALETTE_CHIPS = ['Charcoal', 'Sand', 'Navy', 'Olive', 'Ivory'];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-1">
      <div className="w-2 h-2 rounded-full bg-primary typing-dot" />
      <div className="w-2 h-2 rounded-full bg-primary typing-dot" />
      <div className="w-2 h-2 rounded-full bg-primary typing-dot" />
    </div>
  );
}

function ShimmerLoader({ text }: { text: string }) {
  return (
    <div className="glass-panel rounded-2xl p-5 space-y-3">
      <p className="text-sm font-semibold text-foreground flex items-center gap-2"><Sparkles size={16} className="text-primary" />{text}</p>
      <div className="space-y-2">
        <div className="h-3 rounded-full shimmer w-3/4" />
        <div className="h-3 rounded-full shimmer w-1/2" />
        <div className="h-3 rounded-full shimmer w-2/3" />
      </div>
    </div>
  );
}

function BotBubble({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
      <div className="max-w-[85%] sm:max-w-[75%]">
        <div className="bubble-bot rounded-2xl rounded-tl-md px-4 py-3 text-sm text-foreground leading-relaxed">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
      <div className="max-w-[85%] sm:max-w-[75%]">
        <div className="bubble-user rounded-2xl rounded-tr-md px-4 py-3 text-sm text-primary-foreground leading-relaxed">
          {text}
        </div>
      </div>
    </motion.div>
  );
}

const INTRO_MESSAGES: Message[] = [
  { id: 'intro-1', role: 'bot', content: "Hi 👋 I'm your Drippr Style Concierge.", type: 'text' },
  { id: 'intro-2', role: 'bot', content: "To personalize your experience, I'll start with your age range.", type: 'text' },
];

export default function ChatStudio() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [textInput, setTextInput] = useState('');
  const [multiSelected, setMultiSelected] = useState<string[]>([]);
  const [showingPhotoUpload, setShowingPhotoUpload] = useState(false);
  const [localTyping, setLocalTyping] = useState(false);
  const [localAnalyzing, setLocalAnalyzing] = useState(false);
  const [localOutfits, setLocalOutfits] = useState(false);
  const [localCta, setLocalCta] = useState(false);
  const [localSnapshot, setLocalSnapshot] = useState(false);
  const [bestPhotosShown, setBestPhotosShown] = useState(false);
  const [introShown, setIntroShown] = useState(false);

  const currentStep = FLOW_STEPS[state.currentStepIndex];
  const isMulti = currentStep?.multiSelect;

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      const el = bottomRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Only scroll if the bottom marker is below the viewport
      if (rect.top > window.innerHeight) {
        window.scrollBy({ top: rect.top - window.innerHeight + 80, behavior: 'smooth' });
      }
    }, 120);
  }, []);

  useEffect(() => {
    if (state.messages.length === 0 && !introShown) {
      setIntroShown(true);
      dispatch({ type: 'ADD_MESSAGE', payload: INTRO_MESSAGES[0] });
      setLocalTyping(true);
      setTimeout(() => {
        dispatch({ type: 'ADD_MESSAGE', payload: INTRO_MESSAGES[1] });
        setLocalTyping(false);
        setTimeout(() => {
          setLocalTyping(true);
          setTimeout(() => {
            setLocalTyping(false);
            dispatch({ type: 'ADD_MESSAGE', payload: { id: 'bot-0', role: 'bot', content: FLOW_STEPS[0].botMessage, type: 'text' } });
          }, 500);
        }, 300);
      }, 800);
    }
  }, []);

  useEffect(scrollToBottom, [state.messages, localTyping, localAnalyzing, localOutfits, localSnapshot, showingPhotoUpload, localCta]);

  useEffect(() => {
    if (state.outfitsShown && !localOutfits) {
      setLocalOutfits(true);
      setLocalCta(true);
    }
    if (state.analysisShown && !localSnapshot) {
      setLocalSnapshot(true);
    }
  }, []);

  const advanceFlow = useCallback((selection: string | string[], label: string) => {
    const step = FLOW_STEPS[state.currentStepIndex];
    if (!step) return;

    dispatch({ type: 'ADD_MESSAGE', payload: { id: `user-${Date.now()}`, role: 'user', content: label, type: 'text' } });
    dispatch({ type: 'SET_PREF', payload: { key: step.field, value: selection } });

    const prefs = { ...state.preferences, [step.field]: selection };

    if (step.id === 'photosPrompt' && selection === 'upload') {
      setShowingPhotoUpload(true);
      dispatch({ type: 'SET_PHOTO_UPLOAD', payload: true });
      return;
    }

    const nextIndex = getNextStepIndex(state.currentStepIndex, prefs);

    if (nextIndex === -1) {
      showOutfitsSequence(prefs);
      return;
    }

    setLocalTyping(true);
    setTimeout(() => {
      setLocalTyping(false);
      dispatch({ type: 'SET_STEP', payload: nextIndex });
      dispatch({ type: 'ADD_MESSAGE', payload: { id: `bot-${Date.now()}`, role: 'bot', content: FLOW_STEPS[nextIndex].botMessage, type: 'text' } });
    }, 600 + Math.random() * 400);
  }, [state.currentStepIndex, state.preferences, dispatch]);

  const showOutfitsSequence = useCallback((prefs: Record<string, string | string[]>) => {
    dispatch({ type: 'SET_FLOW_COMPLETE', payload: true });

    if (state.photos.length >= 2 && !state.analysisShown) {
      setLocalTyping(true);
      setTimeout(() => {
        setLocalTyping(false);
        setBestPhotosShown(true);
        dispatch({ type: 'SET_BEST_PHOTOS', payload: state.photos.slice(0, 3) });
        dispatch({ type: 'ADD_MESSAGE', payload: { id: `bot-best-${Date.now()}`, role: 'bot', content: 'Selected Best Shots (simulated selection)', type: 'text' } });
      }, 800);

      setTimeout(() => {
        setLocalAnalyzing(true);
        dispatch({ type: 'ADD_MESSAGE', payload: { id: `bot-analyze-${Date.now()}`, role: 'bot', content: 'Analyzing your style…', type: 'text' } });
      }, 2000);

      setTimeout(() => {
        setLocalAnalyzing(false);
        setLocalSnapshot(true);
        dispatch({ type: 'SET_ANALYSIS_SHOWN', payload: true });
      }, 4500);

      setTimeout(() => {
        setLocalOutfits(true);
        dispatch({ type: 'SET_OUTFITS_SHOWN', payload: true });
        dispatch({ type: 'ADD_MESSAGE', payload: { id: `bot-outfits-${Date.now()}`, role: 'bot', content: 'Here are your personalized outfit recommendations:', type: 'text' } });
      }, 6000);

      setTimeout(() => setLocalCta(true), 7000);
    } else {
      setLocalTyping(true);
      setTimeout(() => {
        setLocalTyping(false);
        dispatch({ type: 'ADD_MESSAGE', payload: { id: `bot-curate-${Date.now()}`, role: 'bot', content: '✨ Curating your perfect looks…', type: 'text' } });
        setLocalAnalyzing(true);
      }, 600);

      setTimeout(() => {
        setLocalAnalyzing(false);
        setLocalOutfits(true);
        dispatch({ type: 'SET_OUTFITS_SHOWN', payload: true });
        dispatch({ type: 'ADD_MESSAGE', payload: { id: `bot-outfits2-${Date.now()}`, role: 'bot', content: "Here's what I've styled for you:", type: 'text' } });
      }, 3000);

      setTimeout(() => setLocalCta(true), 4000);
    }
  }, [state.photos, state.analysisShown, dispatch]);

  const handlePhotosDone = useCallback(() => {
    setShowingPhotoUpload(false);
    dispatch({ type: 'SET_PHOTO_UPLOAD', payload: false });
    dispatch({ type: 'ADD_MESSAGE', payload: { id: `user-photos-${Date.now()}`, role: 'user', content: `Uploaded ${state.photos.length} photos`, type: 'text' } });
    showOutfitsSequence(state.preferences);
  }, [state.photos.length, state.preferences, dispatch, showOutfitsSequence]);

  const handleOptionClick = (value: string, label: string) => {
    if (isMulti) {
      if (value === 'all' || value === 'none') {
        setMultiSelected([]);
        advanceFlow(value, label);
        return;
      }
      setMultiSelected(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);
    } else {
      advanceFlow(value, label);
    }
  };

  const handleMultiSubmit = () => {
    if (multiSelected.length === 0) return;
    const labels = multiSelected.join(', ');
    advanceFlow(multiSelected, labels);
    setMultiSelected([]);
  };

  const handleSend = () => {
    if (!textInput.trim()) return;
    dispatch({ type: 'ADD_MESSAGE', payload: { id: `user-text-${Date.now()}`, role: 'user', content: textInput, type: 'text' } });
    setTextInput('');
    setLocalTyping(true);
    setTimeout(() => {
      setLocalTyping(false);
      dispatch({ type: 'ADD_MESSAGE', payload: { id: `bot-text-${Date.now()}`, role: 'bot', content: "Thanks for sharing! Let me continue with your styling journey. Use the options below to proceed.", type: 'text' } });
    }, 800);
  };

  const outfits = selectOutfits();
  const showCurrentOptions = !state.flowComplete && !localTyping && !showingPhotoUpload && currentStep && state.messages.length >= 3;

  return (
    <>
      {/* Messages — NO overflow container, flows in page */}
      <div className="space-y-3 pb-40" style={{ paddingTop: '5.5rem' }}>
        {state.messages.map(msg => (
          msg.role === 'user' ? <UserBubble key={msg.id} text={msg.content} /> : <BotBubble key={msg.id}>{msg.content}</BotBubble>
        ))}

        {bestPhotosShown && state.bestPhotos.length > 0 && (
          <BotBubble>
            <p className="text-xs font-semibold mb-2">Best for analysis (simulated selection):</p>
            <div className="flex gap-2">
              {state.bestPhotos.map((src, i) => (
                <img key={i} src={src} alt={`Best ${i + 1}`} className="w-16 h-16 rounded-lg object-cover" />
              ))}
            </div>
          </BotBubble>
        )}

        {localAnalyzing && <ShimmerLoader text="Analyzing your style…" />}

        {localSnapshot && (
          <BotBubble>
            <div className="space-y-2">
              <p className="font-bold text-sm flex items-center gap-1"><Sparkles size={14} className="text-primary" />Your Style Snapshot</p>
              {ANALYSIS_INSIGHTS.map((insight, i) => (
                <motion.p key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="text-xs text-foreground/80">{insight}</motion.p>
              ))}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {PALETTE_CHIPS.map(c => <span key={c} className="chip text-[10px] py-1 px-2">{c}</span>)}
              </div>
            </div>
          </BotBubble>
        )}

        <AnimatePresence>
          {showingPhotoUpload && <PhotoUpload onDone={handlePhotosDone} />}
        </AnimatePresence>

        {localOutfits && (
          <div className="space-y-3">
            {outfits.map((outfit, i) => <OutfitCard key={outfit.id} outfit={outfit} index={i} />)}
          </div>
        )}

        {localCta && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-2xl p-5 text-center space-y-3">
            <p className="text-sm text-foreground font-medium">Want more options? Drippr's full collection is ready — let's explore.</p>
            <button onClick={() => navigate('/shop')} className="commerce-btn-enabled px-6 py-3 text-sm inline-flex items-center gap-2">
              <Store size={16} />Explore Drippr Store
            </button>
          </motion.div>
        )}

        {localTyping && <BotBubble><TypingIndicator /></BotBubble>}

        {showCurrentOptions && (
          <div className="pt-1">
            <div className="flex flex-wrap gap-2 mb-2">
              {currentStep.options.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => handleOptionClick(opt.value, opt.label)}
                  className={`chip text-xs ${isMulti && multiSelected.includes(opt.value) ? 'chip-active' : ''}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {isMulti && multiSelected.length > 0 && (
              <button onClick={handleMultiSubmit} className="commerce-btn-enabled text-xs w-full py-2.5 rounded-xl">Continue ({multiSelected.length} selected)</button>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Sticky composer at bottom */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-2xl px-4">
        <div className="glass-panel rounded-2xl p-2 flex gap-2">
          <input
            value={textInput}
            onChange={e => setTextInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Type anything…"
            className="flex-1 bg-transparent border-none px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button onClick={handleSend} className="commerce-btn-enabled px-3 rounded-xl" aria-label="Send"><Send size={16} /></button>
        </div>
      </div>
    </>
  );
}
