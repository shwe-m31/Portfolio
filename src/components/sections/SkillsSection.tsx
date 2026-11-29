import { useState } from 'react';
import { SKILL_CATEGORIES, SkillItem } from '../../data/skills';
import { Moon, X, Sparkles } from 'lucide-react';

interface SkillsSectionProps {
  progress: number;
  selectedSkill: SkillItem | null;
  onCloseSkill: () => void;
  onSelectSkill: (skill: SkillItem) => void;
}

export function SkillsSection({
  progress,
  selectedSkill,
  onCloseSkill,
  onSelectSkill,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Active in scroll progress 0.35 - 0.52
  const calcOpacity = () => {
    if (progress < 0.34 || progress > 0.52) return 0;
    if (progress < 0.38) return (progress - 0.34) / 0.04;
    if (progress > 0.48) return (0.52 - progress) / 0.04;
    return 1;
  };

  const opacity = calcOpacity();
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-8 md:p-12 transition-opacity duration-300"
    >
      {/* Top Header: Title & Quote with Frosted Backing for Moon Contrast */}
      <div className="max-w-4xl mx-auto text-center pointer-events-auto mt-14 sm:mt-10">
        <div className="inline-block p-4 sm:p-6 rounded-3xl bg-slate-950/75 border border-purple-500/20 backdrop-blur-md shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-xs text-purple-300 tracking-[0.25em] uppercase mb-2">
            <Moon size={12} className="text-purple-400" />
            <span>Chapter II &bull; The Constellation of Knowledge</span>
          </div>

          <blockquote className="font-serif italic text-lg sm:text-2xl md:text-3xl font-light text-white leading-relaxed cinematic-glow-purple">
            &ldquo;Every skill is a star. Every discovery, a light guiding me toward what I can create next.&rdquo;
          </blockquote>

          {/* Category Filter Pills for Quick Inspection */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-4">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-3 py-1 rounded-full text-xs font-sans tracking-wider transition-all duration-300 ${
                activeCategory === 'All'
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                  : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
              }`}
            >
              All Constellations
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-3 py-1 rounded-full text-xs font-sans tracking-wider transition-all duration-300 ${
                  activeCategory === cat.name
                    ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                    : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Category Skill Overview Tray */}
      <div className="max-w-5xl mx-auto w-full pointer-events-auto mb-6 sm:mb-4">
        <div className="glass-panel-subtle bg-slate-950/80 rounded-2xl p-4 border border-purple-500/20 max-h-48 overflow-y-auto backdrop-blur-md shadow-2xl">
          <div className="flex flex-wrap gap-2 justify-center">
            {SKILL_CATEGORIES.filter(
              (c) => activeCategory === 'All' || c.name === activeCategory
            ).flatMap((cat) =>
              cat.skills.map((skill) => (
                <button
                  key={skill.id}
                  onClick={() => onSelectSkill(skill)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/25 hover:border-purple-400 text-xs text-slate-200 transition-all duration-200"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: skill.color }}
                  />
                  <span>{skill.name}</span>
                  <span className="text-[10px] text-purple-300/70 uppercase">
                    &bull; {skill.category}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
        <p className="text-center text-[11px] text-purple-300/80 font-sans tracking-widest mt-2 uppercase">
          Interact with stars surrounding the moon &bull; Scroll to dive into the frozen lake
        </p>
      </div>

      {/* Selected Skill Detail Modal */}
      {selectedSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md pointer-events-auto">
          <div className="max-w-md w-full glass-panel-subtle bg-slate-950/90 rounded-2xl p-6 border border-purple-500/40 relative animate-blur-reveal shadow-[0_0_50px_rgba(168,85,247,0.3)]">
            <button
              onClick={onCloseSkill}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
              aria-label="Close skill inspection"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${selectedSkill.color}25`, border: `1px solid ${selectedSkill.color}` }}
              >
                <Sparkles size={24} style={{ color: selectedSkill.color }} />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-widest text-purple-300 font-sans">
                  {selectedSkill.category}
                </span>
                <h3 className="text-xl font-serif font-medium text-white">
                  {selectedSkill.name}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-4">
              Mastered through hands-on full-stack development, architectural design, academic coursework at Bannari Amman Institute of Technology, and production systems engineering.
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
              <span className="text-purple-300">Constellation Star Focus</span>
              <button
                onClick={onCloseSkill}
                className="px-3 py-1 rounded-lg bg-purple-600/80 hover:bg-purple-500 text-white font-medium transition"
              >
                Continue Journey
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
