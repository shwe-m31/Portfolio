import { Sparkles, GraduationCap, Calendar, ArrowDown } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/education';

interface SunriseSectionProps {
  progress: number;
}

export function SunriseSection({ progress }: SunriseSectionProps) {
  // Active in scroll progress 0.865 - 0.935 (The Golden Dawn / Narrative Climax)
  const calcOpacity = () => {
    if (progress < 0.865 || progress > 0.935) return 0;
    if (progress < 0.885) return (progress - 0.865) / 0.02;
    if (progress > 0.915) return (0.935 - progress) / 0.02;
    return 1;
  };

  const opacity = calcOpacity();
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center p-3 sm:p-5 md:p-6 transition-opacity duration-300"
    >
      {/* Main Narrative & Education Card with Internal Vertical Scrolling */}
      <div className="my-auto max-w-4xl w-full max-h-[82vh] sm:max-h-[86vh] pointer-events-auto flex flex-col">
        <div className="glass-panel-subtle bg-slate-950/85 rounded-3xl border border-amber-500/30 text-center shadow-[0_0_50px_rgba(245,158,11,0.15)] backdrop-blur-md flex flex-col max-h-full overflow-hidden">
          
          {/* Header Bar */}
          <div className="p-4 sm:p-6 pb-2.5 sm:pb-3.5 border-b border-amber-500/15 shrink-0 space-y-1 sm:space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.3em] text-amber-300/80">
              <Sparkles size={12} className="text-amber-400" />
              <span>The Journey Reflections</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white font-light tracking-wide uppercase">
              WHERE THE STORY BEGINS
            </h3>
          </div>

          {/* Internally Scrollable Education & Reflections Content Area */}
          <div
            className="overflow-y-auto p-4 sm:p-6 md:p-7 space-y-4 sm:space-y-5 scroll-smooth overscroll-contain pr-2"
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
                      <span className="text-[11px] sm:text-xs font-mono text-amber-300/80 flex items-center gap-1">
                        <Calendar size={11} />
                        {edu.period}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-serif text-base sm:text-lg text-white font-medium leading-snug">
                        {edu.institution}
                      </h4>
                      <p className="text-xs text-amber-200/90 font-sans mt-0.5">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-amber-500/15 flex items-center justify-between">
                    <span className="text-[10px] uppercase font-sans text-slate-400 tracking-wider">
                      {edu.scoreLabel}
                    </span>
                    <div className="inline-flex items-baseline gap-1 px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30">
                      <span className="text-xs sm:text-sm font-serif font-bold text-amber-200">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1 text-xs font-mono uppercase tracking-[0.25em] text-amber-300/70">
              Driven by Passion &bull; Powered by Dreams
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cinematic Transition Cue */}
      <div className="text-center pointer-events-auto pb-2 shrink-0">
        <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs text-amber-200/80 font-mono tracking-widest uppercase">
          <span>Scroll onward into the deep cosmos &bull; Chapter VI awaits</span>
          <ArrowDown size={12} className="animate-bounce text-amber-400" />
        </div>
      </div>
    </div>
  );
}
