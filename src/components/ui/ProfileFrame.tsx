import { useState } from 'react';
import { Sparkles, RotateCw, Camera } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProfileFrameProps {
  imageSrc?: string;
  isReducedMotion?: boolean;
}

export function ProfileFrame({
  imageSrc = '/assets/images/profile.jpg',
  isReducedMotion: propReducedMotion,
}: ProfileFrameProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Hook fallback if not passed directly from parent
  const { isReducedMotion: hookReducedMotion } = useReducedMotion();
  const effectiveReducedMotion = propReducedMotion ?? hookReducedMotion;

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <div className="relative group w-full max-w-[280px] xs:max-w-[300px] sm:max-w-[340px] md:max-w-[360px] aspect-square mx-auto select-none">
      {/* Outer ambient auroral glow aura */}
      <div
        className="absolute -inset-2.5 rounded-2xl bg-gradient-to-tr from-pink-500/25 via-purple-500/20 to-transparent blur-xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none"
        aria-hidden="true"
      />

      {/* Interactive 3D Card Shell */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? "Back face: Shwetha M's personal photograph. Click or press Enter to flip to developer details."
            : "Front face: Shwetha M developer profile. Click or press Enter to flip to personal photograph."
        }
        className="relative w-full h-full block rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-transform duration-300 group-hover:scale-[1.015]"
        style={{ perspective: '1200px' }}
      >
        {/* Flippable 3D Card Core */}
        <div
          className={`relative w-full h-full rounded-2xl ${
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
              FRONT FACE: Developer Profile Details
             ============================================================== */}
          <div
            className={`absolute inset-0 w-full h-full rounded-2xl overflow-hidden p-[1px] bg-gradient-to-b from-pink-300/40 via-purple-400/25 to-pink-500/35 backdrop-blur-md shadow-2xl ${
              effectiveReducedMotion && isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: effectiveReducedMotion ? 'none' : 'rotateY(0deg) translateZ(1px)',
            }}
          >
            <div className="relative w-full h-full rounded-[15px] overflow-hidden bg-gradient-to-b from-slate-950/90 via-purple-950/45 to-slate-950/95 flex flex-col items-center justify-between p-5 sm:p-6 text-center">
              
              {/* Ethereal constellation emblem */}
              <div className="relative w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 mt-1 rounded-full flex items-center justify-center p-0.5 sm:p-1 bg-gradient-to-tr from-pink-500/40 via-purple-400/30 to-violet-600/40 border border-pink-300/30 shadow-[0_0_25px_rgba(244,114,182,0.3)]">
                <div className="w-full h-full rounded-full bg-slate-950/90 flex items-center justify-center">
                  <span className="font-serif text-xl xs:text-2xl sm:text-3xl font-light tracking-wider bg-gradient-to-b from-pink-200 via-purple-200 to-violet-300 bg-clip-text text-transparent">
                    SM
                  </span>
                </div>
                <div className="absolute -top-1 -right-1 text-pink-300 animate-pulse">
                  <Sparkles size={16} />
                </div>
              </div>

              {/* Developer identity details */}
              <div className="flex flex-col items-center justify-center my-auto py-1">
                <h3 className="font-serif text-xl xs:text-2xl sm:text-3xl font-light text-pink-100 tracking-wide mb-1 sm:mb-1.5 cinematic-glow-pink">
                  Shwetha M
                </h3>
                <p className="text-[10px] xs:text-xs sm:text-xs uppercase tracking-widest text-pink-300/85 font-sans mb-2.5 sm:mb-3">
                  Full-Stack &amp; Systems Developer
                </p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:py-1.5 rounded-full bg-pink-500/10 border border-pink-500/25 text-[10px] xs:text-[11px] sm:text-xs text-pink-200/90 font-mono tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-ping" />
                  <span>Bannari Amman Institute of Technology</span>
                </div>
              </div>

              {/* Bottom footer: reflection line & intuitive flip prompt */}
              <div className="w-full flex flex-col items-center gap-2">
                <div className="w-4/5 h-[1px] bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />
                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-pink-300/60 group-hover:text-pink-200 transition-colors duration-300">
                  <RotateCw size={11} className="text-pink-400/80 transition-transform duration-500 group-hover:rotate-180" />
                  <span>Click to view photo</span>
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
              BACK FACE: Full-Cover Profile Photograph (Edge-to-Edge)
             ============================================================== */}
          <div
            className={`absolute inset-0 w-full h-full rounded-2xl overflow-hidden p-[1px] bg-gradient-to-b from-pink-300/40 via-purple-400/25 to-pink-500/35 backdrop-blur-md shadow-2xl ${
              effectiveReducedMotion && !isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: effectiveReducedMotion ? 'none' : 'rotateY(180deg) translateZ(1px)',
            }}
          >
            <div className="relative w-full h-full rounded-[15px] overflow-hidden bg-slate-950">
              {!imageError ? (
                <img
                  src={imageSrc}
                  alt="Shwetha M - Personal Photograph"
                  className="w-full h-full object-cover object-center rounded-[15px] block select-none pointer-events-none"
                  onError={() => setImageError(true)}
                  loading="eager"
                />
              ) : (
                /* Fallback if photograph asset cannot be resolved */
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-slate-950/90 via-purple-950/45 to-slate-950/95">
                  <Camera size={36} className="text-pink-400/80 mb-3" />
                  <p className="text-sm font-serif text-pink-100 mb-1">Photograph Placeholder</p>
                  <p className="text-[11px] font-mono text-pink-300/70">Place profile.jpg in public/assets/images/</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
