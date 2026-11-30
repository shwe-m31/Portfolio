import { Sun, Sparkles, Compass, Rocket, ArrowDown } from 'lucide-react';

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
      className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-8 md:p-12 transition-opacity duration-300"
    >
      {/* Top Header: Title & Quote */}
      <div className="max-w-4xl mx-auto text-center pointer-events-auto mt-14 sm:mt-8">
        <div className="inline-block p-4 sm:p-5 rounded-3xl bg-slate-950/80 border border-amber-500/25 backdrop-blur-md shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs text-amber-300 tracking-[0.25em] uppercase mb-2">
            <Sun size={13} className="text-amber-400 animate-spin-slow" />
            <span>Chapter V &bull; The Next Chapter Begins</span>
          </div>

          
        </div>
      </div>

      {/* Main Narrative Climax Card */}
      <div className="my-auto max-w-4xl mx-auto w-full pointer-events-auto">
        <div className="glass-panel-subtle bg-slate-950/85 rounded-3xl p-6 sm:p-10 border border-amber-500/30 text-center space-y-6 shadow-[0_0_50px_rgba(245,158,11,0.15)] backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-amber-300/80">
              <Sparkles size={12} className="text-amber-400" />
              <span>The Journey Reflections</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-light tracking-wide">
              THE STORY CONTINUES
            </h3>
            
          </div>

          {/* Core Journey Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2 text-left">
            <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/20 backdrop-blur-sm space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-300 border border-amber-500/30">
                <Compass size={16} />
              </div>
              <h4 className="font-serif text-base text-amber-100 font-medium">
                Endless Curiosity
              </h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Driven by an insatiable eagerness to explore emerging technologies, deepen algorithmic mastery, and embrace complex challenges.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/20 backdrop-blur-sm space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-300 border border-amber-500/30">
                <Sparkles size={16} />
              </div>
              <h4 className="font-serif text-base text-amber-100 font-medium">
                Crafted with Purpose
              </h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Engineering elegant, full-stack systems with architectural rigor, clean design principles, and tangible real-world value.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/20 backdrop-blur-sm space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-300 border border-amber-500/30">
                <Rocket size={16} />
              </div>
              <h4 className="font-serif text-base text-amber-100 font-medium">
                Unbounded Horizons
              </h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Ready to collaborate with visionary mentors and engineering teams to transform innovative concepts into impactful products.
              </p>
            </div>
          </div>

            
        </div>
      </div>

      {/* Bottom Cinematic Transition Cue */}
      <div className="text-center pointer-events-auto pb-4">
        <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs text-amber-200/80 font-mono tracking-widest uppercase">
          <span>Scroll onward into the deep cosmos &bull; Chapter VI awaits</span>
          <ArrowDown size={13} className="animate-bounce text-amber-400" />
        </div>
      </div>
    </div>
  );
}
