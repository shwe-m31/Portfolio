import { useState, useEffect, useRef } from 'react';
import { PROJECTS } from '../../data/projects';
import { ProjectDisplay } from '../ui/ProjectDisplay';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface ProjectsSectionProps {
  progress: number;
}

export function ProjectsSection({ progress }: ProjectsSectionProps) {
  // Active in scroll progress 0.57 - 0.76
  const calcOpacity = () => {
    if (progress < 0.57 || progress > 0.76) return 0;
    if (progress < 0.60) return (progress - 0.57) / 0.03;
    if (progress > 0.73) return (0.76 - progress) / 0.03;
    return 1;
  };

  const opacity = calcOpacity();

  // Determine active project based on scroll sub-range
  const getActiveProjectIndex = () => {
    if (progress < 0.63) return 0;
    if (progress < 0.69) return 1;
    return 2;
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const lastScrollIndexRef = useRef<number>(getActiveProjectIndex());

  // Synchronize with vertical scroll progression only when the scroll range genuinely crosses threshold
  useEffect(() => {
    if (opacity > 0) {
      const scrollIdx = getActiveProjectIndex();
      if (scrollIdx !== lastScrollIndexRef.current) {
        lastScrollIndexRef.current = scrollIdx;
        setCurrentIndex(scrollIdx);
      }
    }
  }, [progress, opacity]);

  // Touch swipe gesture handling (Strictly scoped to horizontal swipes without disturbing vertical page scrolling)
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
    };
    isHorizontalSwipeRef.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const diffX = e.touches[0].clientX - touchStartRef.current.x;
    const diffY = e.touches[0].clientY - touchStartRef.current.y;

    if (isHorizontalSwipeRef.current === null) {
      // Determine gesture intent once a minimal movement occurs
      if (Math.abs(diffX) > 8 || Math.abs(diffY) > 8) {
        isHorizontalSwipeRef.current = Math.abs(diffX) > Math.abs(diffY) * 1.25;
      }
    }
    // CRITICAL: We DO NOT call preventDefault(), ensuring natural vertical scrolling continues unimpeded
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const diffX = e.changedTouches[0].clientX - touchStartRef.current.x;
    const diffY = e.changedTouches[0].clientY - touchStartRef.current.y;
    const elapsed = Date.now() - touchStartRef.current.time;

    // Check if it was a deliberate horizontal swipe:
    // Horizontal movement dominates vertical, exceeds distance threshold, and is a deliberate stroke
    if (
      isHorizontalSwipeRef.current &&
      Math.abs(diffX) > 40 &&
      Math.abs(diffX) > Math.abs(diffY) * 1.25 &&
      (elapsed < 500 || Math.abs(diffX) > 65)
    ) {
      if (diffX < 0) {
        // Swiped left -> Next project
        const nextIdx = Math.min(currentIndex + 1, PROJECTS.length - 1);
        lastScrollIndexRef.current = nextIdx;
        setCurrentIndex(nextIdx);
      } else {
        // Swiped right -> Previous project
        const prevIdx = Math.max(currentIndex - 1, 0);
        lastScrollIndexRef.current = prevIdx;
        setCurrentIndex(prevIdx);
      }
    }

    touchStartRef.current = null;
    isHorizontalSwipeRef.current = null;
  };

  // Direct tab selection
  const handleSelectProject = (pIdx: number) => {
    lastScrollIndexRef.current = pIdx;
    setCurrentIndex(pIdx);
  };

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between pt-[4.75rem] sm:pt-20 md:pt-24 pb-6 sm:pb-8 md:pb-10 px-2.5 sm:px-4 md:px-6 lg:px-8 transition-opacity duration-300 overflow-x-hidden"
    >
      {/* Top Header: Chapter Heading & Project Selector Tabs */}
      <div className="w-full max-w-4xl mx-auto text-center pointer-events-auto px-1 sm:px-2 space-y-1.5 sm:space-y-2 shrink-0">
        {/* Chapter III Heading (Matching reference hierarchy & styling) */}
        <div className="space-y-1 sm:space-y-1.5">
          <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.18em] sm:tracking-[0.28em] text-emerald-300/85 max-w-full">
            <Sparkles size={13} className="text-emerald-400 shrink-0" />
            <span>Worlds I Have Built</span>
          </div>
          <h2 className="font-serif text-[clamp(1.25rem,3.4vw,2.5rem)] text-white font-light tracking-wide uppercase leading-tight px-1 break-words">
            FROM THOUGHTS TO CREATIONS
          </h2>
        </div>

        {/* Project Selector Tabs (SMART, AUTOMATED, LEAVE) */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-0.5">
          {PROJECTS.map((proj, pIdx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => handleSelectProject(pIdx)}
              aria-label={`Switch to project ${proj.title}`}
              className={`px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-[13px] font-sans tracking-wider transition-all duration-300 cursor-pointer ${
                currentIndex === pIdx
                  ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                  : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
              }`}
            >
              0{pIdx + 1} &bull; {proj.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Center: Horizontal Project Carousel */}
      <div
        className="my-auto pointer-events-auto w-full max-w-5xl lg:max-w-6xl mx-auto relative px-0.5 sm:px-8 lg:px-10 pt-2 sm:pt-3 min-h-0"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: 'pan-y' }}
      >
        {/* Desktop/Tablet Left Navigation Chevron */}
        <button
          type="button"
          onClick={() => handleSelectProject(Math.max(currentIndex - 1, 0))}
          disabled={currentIndex === 0}
          aria-label="Previous project"
          className="hidden sm:flex absolute left-0 lg:-left-5 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-slate-950/85 hover:bg-emerald-950/90 border border-emerald-500/30 text-emerald-300 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition shadow-xl cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Carousel Viewport Container */}
        <div className="overflow-hidden w-full rounded-2xl sm:rounded-3xl">
          <div
            className="flex transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {PROJECTS.map((proj, pIdx) => (
              <div key={proj.id} className="w-full shrink-0">
                <ProjectDisplay
                  project={proj}
                  index={pIdx}
                  isActive={currentIndex === pIdx}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop/Tablet Right Navigation Chevron */}
        <button
          type="button"
          onClick={() => handleSelectProject(Math.min(currentIndex + 1, PROJECTS.length - 1))}
          disabled={currentIndex === PROJECTS.length - 1}
          aria-label="Next project"
          className="hidden sm:flex absolute right-0 lg:-right-5 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-slate-950/85 hover:bg-emerald-950/90 border border-emerald-500/30 text-emerald-300 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition shadow-xl cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

        {/* Mobile Carousel Indicators & Subtle Swipe Hint */}
        <div className="flex sm:hidden items-center justify-center gap-1.5 mt-2.5">
          {PROJECTS.map((_, pIdx) => (
            <button
              key={pIdx}
              type="button"
              onClick={() => handleSelectProject(pIdx)}
              aria-label={`Go to project ${pIdx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                currentIndex === pIdx
                  ? 'w-4 h-1.5 bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.7)]'
                  : 'w-1.5 h-1.5 bg-emerald-400/30 hover:bg-emerald-400/60'
              }`}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
