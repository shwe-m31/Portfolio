import { useState, useRef } from 'react';
import { Sparkles, RotateCw, Camera, ChevronDown, ChevronUp } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProfileFrameProps {
  imageSrc?: string;
  isReducedMotion?: boolean;
}

export function ProfileFrame({
  imageSrc = '/assets/images/image.png',
  isReducedMotion: propReducedMotion,
}: ProfileFrameProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Hook fallback if not passed directly from parent
  const { isReducedMotion: hookReducedMotion } = useReducedMotion();
  const effectiveReducedMotion = propReducedMotion ?? hookReducedMotion;

  // Gesture tracking refs
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);
  const isHorizontalGesture = useRef<boolean | null>(null);
  const recentSwipeRef = useRef<boolean>(false);

  // Pointer drag tracking for desktop
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  // --------------------------------------------------------------------------
  // TOUCH GESTURE HANDLERS (Mobile swipe without hijacking vertical scroll)
  // --------------------------------------------------------------------------
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    isHorizontalGesture.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = currentX - touchStartX.current;
    const deltaY = currentY - touchStartY.current;

    // Detect direction as soon as a small displacement occurs
    if (isHorizontalGesture.current === null) {
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);
      if (absX > 10 || absY > 10) {
        if (absX > absY * 1.3) {
          // Intentional horizontal movement
          isHorizontalGesture.current = true;
        } else {
          // Primarily vertical movement: user is scrolling the page!
          isHorizontalGesture.current = false;
        }
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - touchStartX.current;
    const timeElapsed = Date.now() - touchStartTime.current;

    const SWIPE_THRESHOLD = 45; // Minimum horizontal distance in px

    if (
      isHorizontalGesture.current === true &&
      Math.abs(deltaX) >= SWIPE_THRESHOLD &&
      timeElapsed < 800
    ) {
      // Trigger horizontal flip
      handleFlip();
      recentSwipeRef.current = true;
      setTimeout(() => {
        recentSwipeRef.current = false;
      }, 350);
    }

    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontalGesture.current = null;
  };

  // --------------------------------------------------------------------------
  // POINTER GESTURE HANDLERS (Desktop trackpad / mouse drag support)
  // --------------------------------------------------------------------------
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    const deltaY = e.clientY - pointerStartY.current;

    const SWIPE_THRESHOLD = 45;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      handleFlip();
      recentSwipeRef.current = true;
      setTimeout(() => {
        recentSwipeRef.current = false;
      }, 350);
    }

    pointerStartX.current = null;
    pointerStartY.current = null;
  };

  // --------------------------------------------------------------------------
  // CLICK & KEYBOARD HANDLERS
  // --------------------------------------------------------------------------
  const handleClick = (e: React.MouseEvent) => {
    // If just completed a touch/pointer swipe or clicked on child button, prevent flip
    if (recentSwipeRef.current) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    handleFlip();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target as HTMLElement;
      if (target.closest('button')) return;
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <div className="relative group w-full max-w-[92vw] sm:max-w-[480px] md:max-w-[540px] lg:max-w-[580px] xl:max-w-[600px] aspect-auto sm:aspect-square max-h-[85vh] mx-auto select-none">
      {/* Outer soft ambient auroral glow */}
      <div
        className="absolute -inset-2.5 sm:-inset-3 rounded-3xl bg-gradient-to-tr from-pink-500/25 via-purple-500/20 to-transparent blur-2xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none"
        aria-hidden="true"
      />

      {/* Interactive 3D Card Shell */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? "Back face: Shwetha M's profile photograph. Swipe horizontally, click, or press Enter to return to biography."
            : "Front face: Shwetha M's biography description. Swipe horizontally, click, or press Enter to view profile photograph."
        }
        className="relative w-full h-full aspect-auto sm:aspect-square rounded-3xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-transform duration-300"
        style={{
          perspective: '1200px',
          touchAction: 'pan-y',
        }}
      >
        {/* Flippable Card Core */}
        <div
          className={`relative w-full h-full aspect-auto sm:aspect-square rounded-3xl ${
            effectiveReducedMotion
              ? 'transition-opacity duration-300 ease-in-out'
              : 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: effectiveReducedMotion
              ? 'none'
              : isFlipped
              ? 'rotateY(180deg)'
              : 'rotateY(0deg)',
          }}
        >
          {/* ==============================================================
              FRONT FACE: Complete Biography Description
              - Square 1:1 on desktop/tablet (sm+)
              - Flexible vertical rectangle with Read More on mobile (<sm)
             ============================================================== */}
          <div
            className={`relative w-full h-full aspect-auto sm:aspect-square rounded-3xl overflow-hidden p-[1px] bg-gradient-to-b from-pink-300/40 via-purple-400/25 to-pink-500/35 backdrop-blur-md shadow-2xl ${
              effectiveReducedMotion && isFlipped
                ? 'opacity-0 pointer-events-none'
                : 'opacity-100 pointer-events-auto'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: effectiveReducedMotion ? 'none' : 'rotateY(0deg) translateZ(1px)',
            }}
          >
            <div className="relative w-full h-full rounded-[23px] overflow-hidden bg-gradient-to-b from-slate-950/92 via-purple-950/45 to-slate-950/95 p-4 xs:p-5 sm:p-7 md:p-8 lg:p-9 flex flex-col justify-between text-left gap-3 sm:gap-4">
              
              {/* Top Header Bar: Developer Monogram Emblem & Role */}
              <div className="flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center p-0.5 bg-gradient-to-tr from-pink-500/40 via-purple-400/30 to-violet-600/40 border border-pink-300/30 shadow-[0_0_15px_rgba(244,114,182,0.25)]">
                    <div className="w-full h-full rounded-full bg-slate-950/90 flex items-center justify-center">
                      <span className="font-serif text-xs sm:text-sm font-light tracking-wider bg-gradient-to-b from-pink-200 via-purple-200 to-violet-300 bg-clip-text text-transparent">
                        SM
                      </span>
                    </div>
                    <div className="absolute -top-1 -right-1 text-pink-300 animate-pulse">
                      <Sparkles size={11} />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-sm sm:text-lg font-bold text-[#3B123F] tracking-wide cinematic-glow-pink leading-tight">
                      Shwetha M
                    </span>
                    <span className="text-[9px] sm:text-[11px] uppercase tracking-widest text-[#4A1648] font-bold">
                      Full-Stack &amp; Systems Developer
                    </span>
                  </div>
                </div>

                
              </div>

              {/* Introductory Cinematic Quote */}
              <div className="p-2.5 xs:p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-950/70 border border-pink-500/20 backdrop-blur-md shadow-md shrink-0">
                <blockquote className="font-serif italic text-sm xs:text-base sm:text-xl md:text-2xl font-light text-pink-100/95 leading-snug cinematic-glow-pink border-l-2 border-pink-400/60 pl-3">
                  &ldquo;Hi, I am Shwetha Mohanraj.&rdquo;
                </blockquote>
              </div>

              {/* Biography Details */}
              <div className="space-y-2.5 sm:space-y-3 text-[11.5px] xs:text-xs sm:text-sm md:text-[14.5px] text-slate-200 leading-relaxed font-sans overflow-hidden">
                <p>
                  I am an IT undergraduate at <span className="text-pink-300 font-medium">Bannari Amman Institute of Technology</span> (CGPA: 8.29), passionate about engineering meaningful web applications and transforming ambitious ideas into functional digital realities.
                </p>

                {/* Paragraph 2 and tags: Always visible on sm+, expandable via Read More on mobile */}
                <div className={`${isExpanded ? 'block' : 'hidden sm:block'} space-y-2 sm:space-y-2.5 transition-all duration-300`}>
                  <p>
                    My journey revolves around <span className="text-purple-300 font-medium">Java, full-stack web development, software engineering, and algorithmic problem-solving</span>. I thrive on deconstructing complex distributed architectures, creating reliable backend services with Spring Boot, and continuously mastering new horizons.
                  </p>

                  {/* Core Focus Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                    <span className="px-2.5 py-0.5 sm:py-1 rounded-lg bg-pink-950/40 border border-pink-500/20 text-[9px] sm:text-xs text-pink-200 font-mono">
                      Java &bull; Spring Boot
                    </span>
                    <span className="px-2.5 py-0.5 sm:py-1 rounded-lg bg-purple-950/40 border border-purple-500/20 text-[9px] sm:text-xs text-purple-200 font-mono">
                      Full-Stack &bull; React
                    </span>
                    <span className="px-2.5 py-0.5 sm:py-1 rounded-lg bg-indigo-950/40 border border-indigo-500/20 text-[9px] sm:text-xs text-indigo-200 font-mono">
                      Data Structures &bull; SQL
                    </span>
                  </div>
                </div>

                {/* Mobile Read More / Read Less Toggle */}
                <div className="sm:hidden pt-0.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsExpanded((prev) => !prev);
                    }}
                    aria-expanded={isExpanded}
                    aria-label={isExpanded ? "Show less biography" : "Read full biography"}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 hover:bg-pink-500/25 border border-pink-500/30 text-[11px] font-sans font-medium text-pink-200 tracking-wide transition cursor-pointer"
                  >
                    <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
                    {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </button>
                </div>
              </div>

              {/* Bottom Footer: Reflection Line & Flip Hint */}
              <div className="w-full flex flex-col gap-2 shrink-0 pt-1">
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />
                <div className="flex items-center justify-between text-[10px] sm:text-xs uppercase tracking-widest text-pink-300/70 font-mono">
                  <span className="truncate max-w-[160px] xs:max-w-none">
                    Bannari Amman Institute of Technology
                  </span>
                  <div className="inline-flex items-center gap-1.5 text-pink-300/90 group-hover:text-pink-100 transition-colors">
                    <RotateCw
                      size={12}
                      className="text-pink-400/90 transition-transform duration-500 group-hover:rotate-180"
                    />
                    <span className="hidden xs:inline">Tap to view photo</span>
                    <span className="xs:hidden">Tap for photo</span>
                  </div>
                </div>
              </div>

              {/* Delicate corner star accents */}
              <div className="absolute top-2.5 left-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
              <div className="absolute top-2.5 right-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
              <div className="absolute bottom-2.5 left-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
              <div className="absolute bottom-2.5 right-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
            </div>
          </div>

          {/* ==============================================================
              BACK FACE: Full-Cover Personal Photograph
             ============================================================== */}
          <div
            className={`absolute inset-0 w-full h-full aspect-auto sm:aspect-square rounded-3xl overflow-hidden p-[1px] bg-gradient-to-b from-pink-300/40 via-purple-400/25 to-pink-500/35 backdrop-blur-md shadow-2xl ${
              effectiveReducedMotion && !isFlipped
                ? 'opacity-0 pointer-events-none'
                : 'opacity-100 pointer-events-auto'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: effectiveReducedMotion ? 'none' : 'rotateY(180deg) translateZ(1px)',
            }}
          >
            <div className="relative w-full h-full rounded-[23px] overflow-hidden bg-slate-950">
              {!imageError ? (
                <img
                  src={imageSrc}
                  alt="Shwetha M - Personal Profile Photograph"
                  className="w-full h-full object-cover object-center rounded-[23px] block select-none pointer-events-none min-h-[340px] sm:min-h-0"
                  onError={() => setImageError(true)}
                  loading="eager"
                />
              ) : (
                /* Fallback if photograph asset cannot be resolved */
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-slate-950/90 via-purple-950/45 to-slate-950/95 min-h-[340px] sm:min-h-0">
                  <Camera size={42} className="text-pink-400/80 mb-3" />
                  <p className="text-base font-serif text-pink-100 mb-1">Photograph Placeholder</p>
                  <p className="text-xs font-mono text-pink-300/70">
                    Place image.png in public/assets/images/
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
