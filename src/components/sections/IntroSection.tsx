import { ChevronDown } from 'lucide-react';

interface IntroSectionProps {
  progress: number;
}

export function IntroSection({ progress }: IntroSectionProps) {
  // Opening credits sequence with distinct cinematic moments:
  // Step 1: "A DREAM PRODUCTION" (0.000 - 0.025)
  // Step 2: "PROUDLY PRESENTS" (0.026 - 0.052)
  // Step 3: "THE CHRONICLES OF HER BECOMING" (0.053 - 0.090)
  // Step 4: "A story of dreams, ambition, curiosity & a girl destined to create her own path." (0.091 - 0.120)
  // Step 5: "POWERED BY PASSION. DRIVEN BY DREAMS." (0.121 - 0.145)

  const calcOpacity = (start: number, end: number) => {
    if (progress < start || progress > end) return 0;
    const len = end - start;
    const fadeIn = start + len * 0.25;
    const fadeOut = end - len * 0.25;

    if (progress < fadeIn) {
      return (progress - start) / (fadeIn - start);
    } else if (progress > fadeOut) {
      return (end - progress) / (end - fadeOut);
    }
    return 1;
  };

  const op1 = calcOpacity(0.000, 0.025);
  const op2 = calcOpacity(0.026, 0.052);
  const op3 = calcOpacity(0.053, 0.090);
  const op4 = calcOpacity(0.091, 0.120);
  const op5 = calcOpacity(0.121, 0.148);

  if (progress > 0.155) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center p-6 text-center select-none">
      
      {/* Moment 1: A DREAM PRODUCTION */}
      {op1 > 0.01 && (
        <div
          style={{ opacity: op1 }}
          className="absolute max-w-xl px-4 transition-all duration-300"
        >
          <span className="text-[clamp(0.875rem,2vw,1.125rem)] font-sans tracking-[0.35em] sm:tracking-[0.45em] uppercase text-blue-200/90 font-light drop-shadow-[0_0_12px_rgba(147,197,253,0.5)]">
            A Dream Production
          </span>
        </div>
      )}

      {/* Moment 2: PROUDLY PRESENTS */}
      {op2 > 0.01 && (
        <div
          style={{ opacity: op2 }}
          className="absolute max-w-xl px-4 transition-all duration-300"
        >
          <span className="text-[clamp(0.875rem,2vw,1.125rem)] font-sans tracking-[0.4em] sm:tracking-[0.55em] uppercase text-purple-200/90 font-light drop-shadow-[0_0_12px_rgba(216,180,254,0.5)]">
            Proudly Presents
          </span>
        </div>
      )}

      {/* Moment 3: THE CHRONICLES OF HER BECOMING */}
      {op3 > 0.01 && (
        <div
          style={{ opacity: op3 }}
          className="absolute max-w-4xl px-4 transition-all duration-300 flex flex-col items-center"
        >
          <h1 className="font-serif text-[clamp(2.1rem,6vw,4.75rem)] font-light tracking-[0.12em] sm:tracking-[0.16em] uppercase text-white cinematic-glow-pink leading-tight">
            Chronicles <br className="hidden sm:inline" />
            <span className="italic font-normal bg-gradient-to-r from-pink-200 via-purple-100 to-blue-200 bg-clip-text text-transparent">
              of Her Becoming
            </span>
          </h1>
          <span className="text-[clamp(0.875rem,2vw,1.125rem)] font-sans tracking-[0.4em] sm:tracking-[0.55em] uppercase text-purple-200/90 font-light drop-shadow-[0_0_12px_rgba(216,180,254,0.5)] mt-2">
            THE PORTFOLIO
          </span>
          <div className="mt-4 w-28 h-[1px] bg-gradient-to-r from-transparent via-pink-400/60 to-transparent" />
        </div>
      )}

      {/* Moment 4: Narrative Subtitle */}
      {op4 > 0.01 && (
        <div
          style={{ opacity: op4 }}
          className="absolute max-w-2xl px-6 transition-all duration-300"
        >
          <p className="font-serif italic text-[clamp(1.25rem,3vw,2.1rem)] font-light text-slate-100 leading-relaxed cinematic-subtle-glow">
            &ldquo;A story of dreams, ambition, curiosity &amp; a girl destined to create her own path.&rdquo;
          </p>
        </div>
      )}

      {/* Moment 5: Tagline & Transition */}
      {op5 > 0.01 && (
        <div
          style={{ opacity: op5 }}
          className="absolute max-w-xl px-4 transition-all duration-300 flex flex-col items-center"
        >
          <p className="text-[clamp(0.875rem,2vw,1.125rem)] font-sans tracking-[0.35em] sm:tracking-[0.45em] uppercase text-pink-300 font-medium drop-shadow-[0_0_10px_rgba(244,114,182,0.4)]">
            Powered by Passion. Driven by Dreams.
          </p>
          
        </div>
      )}

      {/* Opening scroll cue */}
      {progress < 0.025 && (
        <div className="absolute bottom-8 flex flex-col items-center gap-2 opacity-75 animate-bounce">
          <span className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-slate-300 font-sans">
            Scroll to begin journey
          </span>
          <ChevronDown size={18} className="text-pink-300" />
        </div>
      )}
    </div>
  );
}
