import { useEffect, useState } from 'react';

export type ModalPhase = 'closed' | 'entering' | 'open' | 'closing';

const CLOSE_DURATION_MS = 150; // matches --duration-quick

/**
 * Manages mount lifecycle for asymmetric modal transitions:
 * - Opens over --duration-fast (250ms) from translateY(8px) scale(0.96)
 * - Closes over --duration-quick (150ms) dropping distance so dismissal feels immediate
 */
export function useModalTransition(isOpen: boolean) {
  const [phase, setPhase] = useState<ModalPhase>(isOpen ? 'open' : 'closed');

  useEffect(() => {
    if (isOpen) {
      setPhase('entering');
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setPhase('open');
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    } else {
      setPhase((current) => (current === 'closed' ? 'closed' : 'closing'));
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timeout = window.setTimeout(
        () => setPhase('closed'),
        prefersReduced ? 0 : CLOSE_DURATION_MS
      );
      return () => window.clearTimeout(timeout);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isOpen]);

  return {
    mounted: phase !== 'closed',
    phase,
    backdropState: phase === 'open' ? 'open' : 'closed',
    modalState:
      phase === 'entering' ? 'entering' : phase === 'open' ? 'open' : 'closed',
  };
}
