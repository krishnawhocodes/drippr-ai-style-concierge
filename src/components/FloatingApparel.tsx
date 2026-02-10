import { useApp } from '@/context/AppContext';

/* SVG clothing silhouettes */
const TShirt = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 8L8 16V28L16 26V56H48V26L56 28V16L44 8" />
    <path d="M20 8C20 8 24 14 32 14C40 14 44 8 44 8" />
  </svg>
);

const Hoodie = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 10L6 20V32L14 30V56H50V30L58 32V20L46 10" />
    <path d="M18 10C18 10 22 18 32 18C42 18 46 10 46 10" />
    <path d="M26 18V28C26 31 29 34 32 34C35 34 38 31 38 28V18" />
    <ellipse cx="32" cy="8" rx="8" ry="4" />
  </svg>
);

const Jacket = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L6 16V56H26V6" />
    <path d="M44 6L58 16V56H38V6" />
    <path d="M26 6H38" />
    <line x1="32" y1="6" x2="32" y2="56" />
    <path d="M6 36H16" />
    <path d="M48 36H58" />
  </svg>
);

const Sneaker = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 44C8 44 8 32 16 28C24 24 28 20 28 12" />
    <path d="M28 12C28 12 36 14 40 20C44 26 56 32 58 36" />
    <path d="M58 36C60 40 60 44 58 48H8C6 46 6 44 8 44" />
    <path d="M8 44H58" />
    <circle cx="20" cy="38" r="2" />
    <circle cx="28" cy="34" r="2" />
    <circle cx="36" cy="32" r="2" />
  </svg>
);

const Cap = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 36C12 24 20 14 32 14C44 14 52 24 52 36" />
    <path d="M8 36H56" />
    <path d="M52 36C56 38 60 40 58 44" />
    <path d="M32 14V10" />
    <ellipse cx="32" cy="10" rx="3" ry="2" />
  </svg>
);

const Bag = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="12" y="24" width="40" height="32" rx="4" />
    <path d="M22 24V16C22 10 26 6 32 6C38 6 42 10 42 16V24" />
    <line x1="12" y1="34" x2="52" y2="34" />
  </svg>
);

const Dress = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 6L20 22L12 56H52L44 22L40 6" />
    <path d="M24 6C24 6 28 10 32 10C36 10 40 6 40 6" />
    <line x1="20" y1="22" x2="44" y2="22" />
  </svg>
);

const Shorts = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H50V30L40 48H36L32 32L28 48H24L14 30V16Z" />
    <line x1="14" y1="22" x2="50" y2="22" />
  </svg>
);

type ItemDef = {
  Component: React.FC<{ size: number }>;
  x: number; y: number; size: number; duration: number; delay: number; layer: number;
};

const ITEMS: ItemDef[] = [
  // Layer 1 (back, larger, blurred)
  { Component: TShirt,  x: 5,  y: 8,  size: 72, duration: 28, delay: 0,  layer: 1 },
  { Component: Hoodie,  x: 78, y: 12, size: 68, duration: 32, delay: 2,  layer: 1 },
  { Component: Jacket,  x: 40, y: 70, size: 64, duration: 30, delay: 5,  layer: 1 },
  { Component: Sneaker, x: 85, y: 65, size: 60, duration: 26, delay: 1,  layer: 1 },
  // Layer 2 (mid)
  { Component: Cap,     x: 15, y: 45, size: 52, duration: 24, delay: 3,  layer: 2 },
  { Component: Bag,     x: 70, y: 40, size: 48, duration: 27, delay: 6,  layer: 2 },
  { Component: Dress,   x: 50, y: 15, size: 54, duration: 29, delay: 4,  layer: 2 },
  { Component: TShirt,  x: 90, y: 30, size: 44, duration: 25, delay: 7,  layer: 2 },
  { Component: Shorts,  x: 25, y: 75, size: 46, duration: 31, delay: 2,  layer: 2 },
  // Layer 3 (front, smaller, sharper)
  { Component: Sneaker, x: 10, y: 28, size: 36, duration: 22, delay: 8,  layer: 3 },
  { Component: Hoodie,  x: 60, y: 55, size: 40, duration: 26, delay: 1,  layer: 3 },
  { Component: Cap,     x: 35, y: 88, size: 32, duration: 23, delay: 9,  layer: 3 },
  { Component: Jacket,  x: 82, y: 82, size: 38, duration: 28, delay: 3,  layer: 3 },
  { Component: Bag,     x: 48, y: 42, size: 34, duration: 30, delay: 5,  layer: 3 },
];

const INTENSITY_MAP = { low: 0.08, medium: 0.18, high: 0.3 };
const BLUR_MAP = { 1: 3, 2: 1.5, 3: 0 };

export default function FloatingApparel() {
  const { state } = useApp();
  const baseOpacity = INTENSITY_MAP[state.bgIntensity];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-scene" aria-hidden="true">
      {ITEMS.map((item, i) => {
        const layerOpacity = item.layer === 1 ? baseOpacity * 0.7 : item.layer === 2 ? baseOpacity : baseOpacity * 1.3;
        const blur = BLUR_MAP[item.layer as keyof typeof BLUR_MAP];
        const anim = item.layer === 1 ? 'float-drift-slow' : i % 2 === 0 ? 'float-drift' : 'float-drift-alt';

        return (
          <div
            key={i}
            className="absolute text-foreground"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              opacity: layerOpacity,
              filter: blur > 0 ? `blur(${blur}px)` : undefined,
              animation: `${anim} ${item.duration}s ease-in-out infinite`,
              animationDelay: `${item.delay}s`,
            }}
          >
            <item.Component size={item.size} />
          </div>
        );
      })}
    </div>
  );
}
