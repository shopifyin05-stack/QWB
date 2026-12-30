import { useEffect, useRef, useState } from 'react';

type HapticKind = 'tap' | 'select' | 'success' | 'error';

/**
 * Optional ultra-subtle haptic pulse for mobile browsers (mainly Android Chrome).
 * Fails silently on unsupported devices (iOS Safari, desktop) and respects reduced motion.
 */
export function triggerHaptic(kind: HapticKind = 'tap') {
  try {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof navigator.vibrate !== 'function') return;

    const pattern: Record<HapticKind, number | number[]> = {
      tap: 8,
      select: 12,
      success: [14, 38, 18],
      error: [22, 28, 22],
    };
    navigator.vibrate(pattern[kind]);
  } catch {
    // Ignore unsupported or blocked vibrate calls
  }
}

/**
 * Lightweight one-shot IntersectionObserver hook for subtle GPU-friendly scroll reveals.
 * Safe by default: if IntersectionObserver is unavailable or reduced motion is preferred,
 * content is immediately visible.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    if (!('IntersectionObserver' in window)) return true;
    return false;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);

    // Failsafe timer so tall mobile viewports never trap sections at opacity 0
    const fallback = window.setTimeout(() => {
      setVisible(true);
      observer.disconnect();
    }, 1100);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [threshold, visible]);

  return { ref, visible };
}
