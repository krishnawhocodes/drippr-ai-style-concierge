import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

export type ThemeType = 'luxury' | 'beige' | 'neon';
export type BgIntensity = 'low' | 'medium' | 'high';

export type Message = {
  id: string;
  role: 'bot' | 'user';
  content: string;
  type: 'text' | 'options' | 'outfits' | 'snapshot' | 'photos' | 'cta' | 'typing';
};

export type AppState = {
  theme: ThemeType;
  bgIntensity: BgIntensity;
  messages: Message[];
  currentStepIndex: number;
  preferences: Record<string, string | string[]>;
  photos: string[];
  bestPhotos: string[];
  bagItems: string[];
  savedOutfits: string[];
  savedProducts: string[];
  showLookbook: boolean;
  isTyping: boolean;
  isAnalyzing: boolean;
  flowComplete: boolean;
  showPhotoUpload: boolean;
  analysisShown: boolean;
  outfitsShown: boolean;
};

type Action =
  | { type: 'SET_THEME'; payload: ThemeType }
  | { type: 'SET_BG_INTENSITY'; payload: BgIntensity }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_STEP'; payload: number }
  | { type: 'SET_PREF'; payload: { key: string; value: string | string[] } }
  | { type: 'ADD_PHOTO'; payload: string }
  | { type: 'REMOVE_PHOTO'; payload: number }
  | { type: 'SET_BEST_PHOTOS'; payload: string[] }
  | { type: 'ADD_TO_BAG'; payload: string }
  | { type: 'TOGGLE_SAVE_OUTFIT'; payload: string }
  | { type: 'TOGGLE_SAVE_PRODUCT'; payload: string }
  | { type: 'REMOVE_SAVED_OUTFIT'; payload: string }
  | { type: 'REMOVE_SAVED_PRODUCT'; payload: string }
  | { type: 'SET_LOOKBOOK'; payload: boolean }
  | { type: 'SET_TYPING'; payload: boolean }
  | { type: 'SET_ANALYZING'; payload: boolean }
  | { type: 'SET_FLOW_COMPLETE'; payload: boolean }
  | { type: 'SET_PHOTO_UPLOAD'; payload: boolean }
  | { type: 'SET_ANALYSIS_SHOWN'; payload: boolean }
  | { type: 'SET_OUTFITS_SHOWN'; payload: boolean }
  | { type: 'RESET' };

const initialState: AppState = {
  theme: (localStorage.getItem('drippr-theme') as ThemeType) || 'luxury',
  bgIntensity: (localStorage.getItem('drippr-bg') as BgIntensity) || 'medium',
  messages: [],
  currentStepIndex: 0,
  preferences: {},
  photos: [],
  bestPhotos: [],
  bagItems: [],
  savedOutfits: [],
  savedProducts: [],
  showLookbook: false,
  isTyping: false,
  isAnalyzing: false,
  flowComplete: false,
  showPhotoUpload: false,
  analysisShown: false,
  outfitsShown: false,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_THEME':
      localStorage.setItem('drippr-theme', action.payload);
      return { ...state, theme: action.payload };
    case 'SET_BG_INTENSITY':
      localStorage.setItem('drippr-bg', action.payload);
      return { ...state, bgIntensity: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_STEP':
      return { ...state, currentStepIndex: action.payload };
    case 'SET_PREF':
      return { ...state, preferences: { ...state.preferences, [action.payload.key]: action.payload.value } };
    case 'ADD_PHOTO':
      return { ...state, photos: [...state.photos, action.payload] };
    case 'REMOVE_PHOTO':
      return { ...state, photos: state.photos.filter((_, i) => i !== action.payload) };
    case 'SET_BEST_PHOTOS':
      return { ...state, bestPhotos: action.payload };
    case 'ADD_TO_BAG':
      return { ...state, bagItems: [...state.bagItems, action.payload] };
    case 'TOGGLE_SAVE_OUTFIT':
      return { ...state, savedOutfits: state.savedOutfits.includes(action.payload) ? state.savedOutfits.filter(id => id !== action.payload) : [...state.savedOutfits, action.payload] };
    case 'TOGGLE_SAVE_PRODUCT':
      return { ...state, savedProducts: state.savedProducts.includes(action.payload) ? state.savedProducts.filter(id => id !== action.payload) : [...state.savedProducts, action.payload] };
    case 'REMOVE_SAVED_OUTFIT':
      return { ...state, savedOutfits: state.savedOutfits.filter(id => id !== action.payload) };
    case 'REMOVE_SAVED_PRODUCT':
      return { ...state, savedProducts: state.savedProducts.filter(id => id !== action.payload) };
    case 'SET_LOOKBOOK':
      return { ...state, showLookbook: action.payload };
    case 'SET_TYPING':
      return { ...state, isTyping: action.payload };
    case 'SET_ANALYZING':
      return { ...state, isAnalyzing: action.payload };
    case 'SET_FLOW_COMPLETE':
      return { ...state, flowComplete: action.payload };
    case 'SET_PHOTO_UPLOAD':
      return { ...state, showPhotoUpload: action.payload };
    case 'SET_ANALYSIS_SHOWN':
      return { ...state, analysisShown: action.payload };
    case 'SET_OUTFITS_SHOWN':
      return { ...state, outfitsShown: action.payload };
    case 'RESET':
      return { ...initialState, theme: state.theme, bgIntensity: state.bgIntensity };
    default:
      return state;
  }
}

type AppContextType = { state: AppState; dispatch: React.Dispatch<Action> };
const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-luxury', 'theme-beige', 'theme-neon');
    root.classList.add(`theme-${state.theme}`);
  }, [state.theme]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
