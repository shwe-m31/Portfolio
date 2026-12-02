import { useState, useEffect, useRef } from 'react';
import { ProfileFrame } from '../ui/ProfileFrame';
import { useBoundaryScrollHandoff } from '../../hooks/useBoundaryScrollHandoff';

interface AboutSectionProps {
  progress: number;
  isReducedMotion?: boolean;
}

export function AboutSection({ progress, isReducedMotion }: AboutSectionProps) {
  const [isScrollable, setIsScrollable] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Active in range 0.15 - 0.33
  const calcOpacity = () => {
    if (progress < 0.15 || progress > 0.33) return 0;
    if (progress < 0.19) return (progress - 0.15) / 0.04;
    if (progress > 0.29) return (0.33 - progress) / 0.04;
    return 1;
  };

  const opacity = calcOpacity();
  const isVisible = opacity > 0.01;

  useEffect(() => {
    if (!isVisible) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    const checkOverflow = () => {
      setIsScrollable(el.scrollHeight > el.clientHeight + 2);
    };

    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);
    if (el.firstElementChild) {
      observer.observe(el.firstElementChild);
    }
    window.addEventListener('resize', checkOverflow);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [isVisible]);

  useBoundaryScrollHandoff(scrollContainerRef, isVisible && isScrollable);

  if (!isVisible) return null;

  return (
    <div
      ref={scrollContainerRef}
      style={{ opacity }}
      className={`fixed inset-0 pointer-events-none z-10 flex items-center justify-center p-4 pt-20 sm:pt-20 md:p-8 transition-opacity duration-300 ${
        isScrollable ? 'overflow-y-auto' : 'overflow-y-hidden'
      }`}
    >
      <div className="max-w-2xl lg:max-w-3xl w-full mx-auto pointer-events-auto my-auto flex justify-center items-center">
        <ProfileFrame isReducedMotion={isReducedMotion} />
      </div>
    </div>
  );
}
