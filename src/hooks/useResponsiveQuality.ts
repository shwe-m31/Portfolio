import { useState, useEffect } from 'react';

export interface QualitySettings {
  isMobile: boolean;
  isTablet: boolean;
  dpr: number;
  snowParticleCount: number;
  starCount: number;
  shaderRibbons: number;
  enablePostProcessing: boolean;
}

export function useResponsiveQuality(): QualitySettings {
  const [quality, setQuality] = useState<QualitySettings>(() => {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    return {
      isMobile,
      isTablet,
      dpr: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1,
      snowParticleCount: isMobile ? 800 : isTablet ? 1500 : 2500,
      starCount: isMobile ? 1200 : isTablet ? 2500 : 4500,
      shaderRibbons: isMobile ? 3 : 5,
      enablePostProcessing: !isMobile,
    };
  });

  useEffect(() => {
    const updateQuality = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      setQuality({
        isMobile,
        isTablet,
        dpr: Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2),
        snowParticleCount: isMobile ? 800 : isTablet ? 1500 : 2500,
        starCount: isMobile ? 1200 : isTablet ? 2500 : 4500,
        shaderRibbons: isMobile ? 3 : 5,
        enablePostProcessing: !isMobile,
      });
    };

    window.addEventListener('resize', updateQuality);
    return () => window.removeEventListener('resize', updateQuality);
  }, []);

  return quality;
}
