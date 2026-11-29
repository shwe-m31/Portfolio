import { useState, useEffect } from 'react';

export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [userOverride, setUserOverride] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const isReducedMotion = userOverride !== null ? userOverride : prefersReducedMotion;

  const toggleReducedMotion = () => {
    setUserOverride(prev => (prev === null ? !prefersReducedMotion : !prev));
  };

  return { isReducedMotion, toggleReducedMotion };
}
