import { useMemo } from 'react';

interface UnderwaterOverlayProps {
  progress: number;
}

export function UnderwaterOverlay({ progress }: UnderwaterOverlayProps) {
  // Active around progress 0.52 to 0.58
  const intensity = useMemo(() => {
    if (progress < 0.51 || progress > 0.59) return 0;
    // Peak at 0.55
    if (progress < 0.55) {
      return (progress - 0.51) / 0.04;
    } else {
      return (0.59 - progress) / 0.04;
    }
  }, [progress]);

  if (intensity <= 0.02) return null;

  return (
    <div
      style={{ opacity: intensity }}
      className="fixed inset-0 pointer-events-none z-30 flex flex-col items-center justify-center transition-opacity duration-200 overflow-hidden"
    >
      {/* Deep teal / emerald underwater wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-teal-950/70 via-emerald-950/80 to-cyan-950/85 backdrop-blur-[2px]" />

      {/* Caustic light ripple effect */}
      <div className="absolute inset-0 opacity-40 underwater-pulse bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-400/30 via-emerald-500/10 to-transparent" />

      {/* Floating air bubbles */}
      <div className="absolute inset-0 flex justify-around pointer-events-none">
        <span className="w-3 h-3 rounded-full bg-white/40 blur-[1px] animate-bounce translate-y-12" />
        <span className="w-5 h-5 rounded-full bg-cyan-200/30 blur-[1px] animate-pulse -translate-y-6" />
        <span className="w-2 h-2 rounded-full bg-emerald-200/50 blur-[0.5px] translate-y-24" />
        <span className="w-4 h-4 rounded-full bg-white/35 blur-[1px] -translate-y-14" />
        <span className="w-3 h-3 rounded-full bg-teal-100/40 blur-[1px] translate-y-8" />
      </div>

      <div className="relative text-center z-10 select-none px-4">
        <span className="text-xs sm:text-sm md:text-base uppercase tracking-[0.32em] sm:tracking-[0.4em] text-teal-200 font-sans font-light">
          THE STORY DOESN'T END HERE
        </span>
        <h4 className="font-serif italic text-[clamp(1.35rem,3vw,1.85rem)] text-white font-light mt-1.5">
          The next chapter awaits &bull; endless stories left to write
        </h4>
      </div>
    </div>
  );
}
