import { ProfileFrame } from '../ui/ProfileFrame';
import { Sparkles, Terminal, Compass } from 'lucide-react';

interface AboutSectionProps {
  progress: number;
}

export function AboutSection({ progress }: AboutSectionProps) {
  // Active in range 0.15 - 0.33
  const calcOpacity = () => {
    if (progress < 0.15 || progress > 0.33) return 0;
    if (progress < 0.19) return (progress - 0.15) / 0.04;
    if (progress > 0.29) return (0.33 - progress) / 0.04;
    return 1;
  };

  const opacity = calcOpacity();
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center p-4 sm:p-8 md:p-12 transition-opacity duration-300"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pointer-events-auto">
        
        {/* LEFT COLUMN: Narrative & Bio */}
        <div className="lg:col-span-7 flex flex-col space-y-4 sm:space-y-6 text-left">
          
          {/* Chapter badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-950/80 border border-pink-500/30 text-xs text-pink-300 tracking-[0.25em] uppercase w-fit backdrop-blur-md shadow-lg">
            <Sparkles size={12} className="text-pink-400" />
            <span>Chapter I &bull; The Dreamer</span>
          </div>

          {/* Cinematic Quote */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-pink-500/20 backdrop-blur-md shadow-xl">
            <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl font-light text-pink-100/95 leading-relaxed cinematic-glow-pink border-l-2 border-pink-400/60 pl-4">
              &ldquo;Somewhere between the stars I admired and the dreams I dared to chase, I discovered the path I was meant to create.&rdquo;
            </blockquote>
          </div>

          {/* Bio text cards */}
          <div className="space-y-3.5 text-xs sm:text-sm text-slate-200 leading-relaxed font-sans glass-panel-subtle bg-slate-950/80 p-5 rounded-2xl border border-pink-500/20 shadow-xl backdrop-blur-md">
            <p>
              I am an IT undergraduate at <span className="text-pink-300 font-medium">Bannari Amman Institute of Technology</span> (CGPA: 8.29), passionate about engineering meaningful web applications and transforming ambitious ideas into functional digital realities.
            </p>
            <p>
              My journey revolves around <span className="text-purple-300 font-medium">Java, full-stack web development, software engineering, and algorithmic problem-solving</span>. I thrive on deconstructing complex distributed architectures, creating reliable backend services with Spring Boot, and continuously mastering new horizons.
            </p>
            <p className="text-pink-200/90 italic font-serif text-base sm:text-lg">
              &ldquo;I believe every idea has the potential to become something extraordinary when curiosity, creativity, and perseverance come together.&rdquo;
            </p>
          </div>

          {/* Quick Pillars */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/80 border border-purple-500/20 text-xs text-slate-200 backdrop-blur-md">
              <Terminal size={16} className="text-pink-400 shrink-0" />
              <span>Full-Stack & Systems Dev</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/80 border border-pink-500/20 text-xs text-slate-200 backdrop-blur-md">
              <Compass size={16} className="text-purple-400 shrink-0" />
              <span>Continuous Exploration</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Cinematic Profile Frame */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <ProfileFrame />
        </div>

      </div>
    </div>
  );
}
