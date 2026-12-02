import { useState, useEffect, useRef } from 'react';
import { Sparkles, GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/education';
import { useBoundaryScrollHandoff } from '../../hooks/useBoundaryScrollHandoff';

interface SunriseSectionProps {
  progress: number;
}

export function SunriseSection({ progress }: SunriseSectionProps) {
  const [isScrollable, setIsScrollable] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Active in scroll progress 0.865 - 0.935 (The Golden Dawn / Narrative Climax)
  const calcOpacity = () => {
    if (progress < 0.865 || progress > 0.935) return 0;
    if (progress < 0.885) return (progress - 0.865) / 0.02;
    if (progress > 0.915) return (0.935 - progress) / 0.02;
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
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center pt-[4.5rem] sm:pt-20 pb-3 px-3 sm:px-5 md:px-6 transition-opacity duration-300"
    >
      {/* Main Narrative & Education Card with Internal Vertical Scrolling */}
      <div className="my-auto max-w-4xl w-full max-h-[calc(100dvh-7.75rem)] sm:max-h-[82vh] pointer-events-auto flex flex-col">
        <div className="glass-panel-subtle bg-slate-950/85 rounded-3xl border border-amber-500/30 text-center shadow-[0_0_50px_rgba(245,158,11,0.15)] backdrop-blur-md flex flex-col max-h-full overflow-hidden">
          
          {/* Header Bar */}
          <div className="p-4 sm:p-6 pb-2.5 sm:pb-3.5 border-b border-amber-500/15 shrink-0 space-y-1 sm:space-y-1.5">
            <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] sm:tracking-[0.28em] text-amber-300/85">
              <Sparkles size={13} className="text-amber-400 shrink-0" />
              <span>The Journey Reflections</span>
            </div>
            <h3 className="font-serif text-[clamp(1.35rem,3.2vw,2.5rem)] text-white font-light tracking-wide uppercase leading-tight">
              WHERE THE STORY BEGINS
            </h3>
          </div>

          {/* Internally Scrollable Education & Reflections Content Area */}
          <div
            ref={scrollContainerRef}
            className={`${
              isScrollable ? 'overflow-y-auto' : 'overflow-y-hidden'
            } p-4 sm:p-6 md:p-7 space-y-4 sm:space-y-5 pr-2`}
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(245,158,11,0.35) rgba(15,23,42,0.6)',
              WebkitOverflowScrolling: 'touch',
              touchAction: 'pan-y',
            }}
          >
            {/* Education Details from Resume */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 text-left">
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/25 backdrop-blur-sm flex flex-col justify-between space-y-3 hover:border-amber-400/50 transition-all duration-300 shadow-md"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-300 border border-amber-500/30">
                        <GraduationCap size={16} />
                      </div>
                      <span className="text-xs sm:text-[13px] font-mono text-amber-300/85 flex items-center gap-1">
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-serif text-lg sm:text-xl text-white font-medium leading-snug">
                        {edu.institution}
                      </h4>
                      <p className="text-[13px] sm:text-sm text-amber-200/90 font-sans mt-0.5">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-amber-500/15 flex items-center justify-between">
                    <span className="text-[11px] sm:text-xs uppercase font-sans text-slate-400 tracking-wider">
                      {edu.scoreLabel}
                    </span>
                    <div className="inline-flex items-baseline gap-1 px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30">
                      <span className="text-sm sm:text-base font-serif font-bold text-amber-200">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            
          </div>
        </div>
      </div>

      {/* Bottom Cinematic Transition Cue */}
      <div className="text-center pointer-events-auto pb-1.5 pt-2 shrink-0">
        
      </div>
    </div>
  );
}
