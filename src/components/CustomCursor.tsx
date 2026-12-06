import { useEffect, useState } from 'react';

function supportsCustomCursor(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function CustomCursor() {
  const [enabled] = useState(supportsCustomCursor);
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -200;
    let targetY = -200;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const el = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        el?.closest('a, button, input, textarea, [role="button"], [data-cursor="interactive"]'),
      );
      setInteractive(isInteractive);

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          setPos({ x: targetX, y: targetY });
          rafId = 0;
        });
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(0, 255, 157, 0.055), rgba(56, 189, 248, 0.025) 40%, transparent 72%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border transition-[width,height,border-color] duration-150"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          width: interactive ? 34 : 22,
          height: interactive ? 34 : 22,
          borderColor: interactive ? 'var(--accent-primary)' : 'rgba(56, 189, 248, 0.35)',
        }}
      />
    </>
  );
}
