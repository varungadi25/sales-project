import { useEffect, useRef, useState } from 'react';

export default function CursorAura() {
  const dotRef  = useRef(null);
  const auraRef = useRef(null);
  const posRef  = useRef({ x: -100, y: -100 });
  const auraPos = useRef({ x: -100, y: -100 });
  const rafRef  = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only on desktop, skip touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      // Aura follows with spring lag
      auraPos.current.x = lerp(auraPos.current.x, posRef.current.x, 0.12);
      auraPos.current.y = lerp(auraPos.current.y, posRef.current.y, 0.12);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px) translate(-50%, -50%)`;
      }
      if (auraRef.current) {
        auraRef.current.style.transform = `translate(${auraPos.current.x}px, ${auraPos.current.y}px) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    // Magnetic attraction to cards/buttons
    const onEnterMagnetic = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (posRef.current.x - cx) * 0.12;
      const dy = (posRef.current.y - cy) * 0.12;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      el.style.transition = 'transform 0.3s cubic-bezier(0.23,1,0.32,1)';
      if (auraRef.current) {
        auraRef.current.style.width  = '64px';
        auraRef.current.style.height = '64px';
        auraRef.current.style.opacity = '0.7';
      }
    };

    const onMoveMagnetic = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) * 0.18;
      const dy = (e.clientY - cy) * 0.18;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const onLeaveMagnetic = (e) => {
      const el = e.currentTarget;
      el.style.transform = 'translate(0, 0)';
      if (auraRef.current) {
        auraRef.current.style.width  = '32px';
        auraRef.current.style.height = '32px';
        auraRef.current.style.opacity = '0.5';
      }
    };

    // Hover expand on interactive elements
    const onEnterInteractive = () => {
      if (dotRef.current)  { dotRef.current.style.opacity = '0'; }
      if (auraRef.current) {
        auraRef.current.style.width  = '48px';
        auraRef.current.style.height = '48px';
        auraRef.current.style.opacity = '0.6';
        auraRef.current.style.borderColor = 'rgba(26,86,219,0.5)';
      }
    };
    const onLeaveInteractive = () => {
      if (dotRef.current)  { dotRef.current.style.opacity = '1'; }
      if (auraRef.current) {
        auraRef.current.style.width  = '32px';
        auraRef.current.style.height = '32px';
        auraRef.current.style.opacity = '0.5';
        auraRef.current.style.borderColor = 'rgba(26,86,219,0.4)';
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    // Attach magnetic to cards
    const magneticEls = document.querySelectorAll('.btn-primary, .plan-card, .feat-card, .testi-card');
    magneticEls.forEach(el => {
      el.addEventListener('mouseenter', onEnterMagnetic);
      el.addEventListener('mousemove',  onMoveMagnetic);
      el.addEventListener('mouseleave', onLeaveMagnetic);
    });

    // Attach hover expand to links/buttons
    const interactiveEls = document.querySelectorAll('a, button, [role="button"]');
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', onEnterInteractive);
      el.addEventListener('mouseleave', onLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
      magneticEls.forEach(el => {
        el.removeEventListener('mouseenter', onEnterMagnetic);
        el.removeEventListener('mousemove',  onMoveMagnetic);
        el.removeEventListener('mouseleave', onLeaveMagnetic);
      });
      interactiveEls.forEach(el => {
        el.removeEventListener('mouseenter', onEnterInteractive);
        el.removeEventListener('mouseleave', onLeaveInteractive);
      });
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={auraRef} className="cursor-aura" />
      <style>{`
        @media (hover: none) {
          .cursor-dot, .cursor-aura { display: none !important; }
        }
        *, *::before, *::after { cursor: none !important; }
        .cursor-dot {
          position: fixed; top: 0; left: 0;
          width: 6px; height: 6px;
          background: var(--blue-500);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          will-change: transform;
          transition: opacity 0.2s;
        }
        .cursor-aura {
          position: fixed; top: 0; left: 0;
          width: 32px; height: 32px;
          border: 1.5px solid rgba(26,86,219,0.4);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99998;
          will-change: transform;
          transition: width 0.25s cubic-bezier(0.23,1,0.32,1),
                      height 0.25s cubic-bezier(0.23,1,0.32,1),
                      opacity 0.25s ease,
                      border-color 0.25s ease;
          opacity: 0.5;
        }
      `}</style>
    </>
  );
}
