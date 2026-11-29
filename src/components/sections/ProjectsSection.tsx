import { useState, useEffect } from 'react';
import { PROJECTS } from '../../data/projects';
import { ProjectDisplay } from '../ui/ProjectDisplay';
import { Compass, Sparkles } from 'lucide-react';

interface ProjectsSectionProps {
  progress: number;
}

export function ProjectsSection({ progress }: ProjectsSectionProps) {
  // Active in scroll progress 0.58 - 0.75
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

  useEffect(() => {
    if (opacity > 0) {
      setCurrentIndex(getActiveProjectIndex());
    }
  }, [progress, opacity]);

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-8 md:p-12 transition-opacity duration-300"
    >
      {/* Top Header: Title & Quote */}
      <div className="max-w-4xl mx-auto text-center pointer-events-auto mt-12 sm:mt-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 tracking-[0.25em] uppercase mb-2">
          <Sparkles size={12} className="text-emerald-400" />
          <span>Chapter III &bull; Worlds I Have Built</span>
        </div>

        <blockquote className="font-serif italic text-lg sm:text-2xl md:text-3xl font-light text-emerald-100/95 leading-relaxed cinematic-glow-emerald">
          &ldquo;Dreams become meaningful when imagination finds its way into reality.&rdquo;
        </blockquote>

        {/* Project Selector Tabs */}
        <div className="flex items-center justify-center gap-2 mt-3">
          {PROJECTS.map((proj, pIdx) => (
            <button
              key={proj.id}
              onClick={() => setCurrentIndex(pIdx)}
              className={`px-3 py-1 rounded-full text-xs font-sans tracking-wider transition-all duration-300 ${
                currentIndex === pIdx
                  ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                  : 'bg-black/40 text-slate-300 hover:text-white border border-white/10'
              }`}
            >
              0{pIdx + 1} &bull; {proj.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Center: Active Project Card */}
      <div className="my-auto pointer-events-auto w-full">
        <ProjectDisplay
          project={PROJECTS[currentIndex]}
          index={currentIndex}
        />
      </div>

      {/* Bottom Hint */}
      <div className="text-center pb-4 pointer-events-none">
        <span className="text-[11px] text-emerald-300/70 font-sans tracking-widest uppercase">
          Drone emerging through green auroral curtains &bull; Scroll to rotate 180&deg; toward Crimson Dawn
        </span>
      </div>
    </div>
  );
}
