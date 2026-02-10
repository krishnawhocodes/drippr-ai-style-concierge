import ChatStudio from '@/components/ChatStudio';
import FloatingApparel from '@/components/FloatingApparel';

export default function Index() {
  return (
    <div className="relative min-h-[100dvh]">
      <FloatingApparel />
      {/* Subtle readability overlay */}
      <div className="fixed inset-0 z-[1] pointer-events-none" style={{ background: 'hsl(var(--overlay-bg))' }} />
      {/* Chat panel — transparent, centered, no inner scroll */}
      <div className="relative z-10 max-w-2xl mx-auto w-full px-4">
        <ChatStudio />
      </div>
    </div>
  );
}
