import { useState, useRef, useEffect } from 'react';
import { SKILL_CATEGORIES, SkillItem, SkillCategoryGroup } from '../../data/skills';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SkillCard } from '../ui/SkillCard';
import { SkillLogo } from '../ui/SkillLogos';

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
  const [activePanelIndex, setActivePanelIndex] = useState<number>(0);
  const panelsScrollRef = useRef<HTMLDivElement>(null);

  // Active in scroll progress 0.35 - 0.52
  const calcOpacity = () => {
    if (progress < 0.34 || progress > 0.52) return 0;
    if (progress < 0.38) return (progress - 0.34) / 0.04;
    if (progress > 0.48) return (0.52 - progress) / 0.04;
    return 1;
  };

  const opacity = calcOpacity();

  const filteredCategories: SkillCategoryGroup[] =
    activeCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.name === activeCategory);

  // Reset panel scroll position when category selection changes
  useEffect(() => {
    setActivePanelIndex(0);
    if (panelsScrollRef.current) {
      panelsScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  // Track active panel index during horizontal scroll
  const handlePanelsScroll = () => {
    if (!panelsScrollRef.current) return;
    const { scrollLeft, clientWidth } = panelsScrollRef.current;
    if (clientWidth === 0) return;
    // Estimate current index based on scroll offset
    const panelWidth = panelsScrollRef.current.firstElementChild?.clientWidth || (clientWidth * 0.85);
    const index = Math.round(scrollLeft / (panelWidth + 16));
    const clamped = Math.max(0, Math.min(index, filteredCategories.length - 1));
    setActivePanelIndex(clamped);
  };

  // Scroll to previous / next category panel
  const handleScrollToPanel = (direction: -1 | 1) => {
    if (!panelsScrollRef.current) return;
    const targetIndex = Math.max(
      0,
      Math.min(activePanelIndex + direction, filteredCategories.length - 1)
    );
    const children = panelsScrollRef.current.children;
    if (children[targetIndex]) {
      (children[targetIndex] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActivePanelIndex(targetIndex);
    }
  };

  // Jump to specific category panel on dot click
  const handleJumpToPanel = (index: number) => {
    if (!panelsScrollRef.current) return;
    const children = panelsScrollRef.current.children;
    if (children[index]) {
      (children[index] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActivePanelIndex(index);
    }
  };

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-3 sm:p-5 md:p-6 lg:p-8 transition-opacity duration-300"
    >
      {/* ==============================================================
          TOP HEADER: Category Filter Pills (Preserved)
         ============================================================== */}
      <div className="max-w-4xl mx-auto text-center pointer-events-auto mt-14 sm:mt-10">
        <div className="inline-block p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-slate-950/80 border border-purple-500/20 backdrop-blur-md shadow-2xl">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`px-3 py-1 rounded-full text-xs font-sans tracking-wider transition-all duration-300 cursor-pointer ${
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
                type="button"
                onClick={() => setActiveCategory(cat.name)}
                className={`px-3 py-1 rounded-full text-xs font-sans tracking-wider transition-all duration-300 cursor-pointer ${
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

      {/* ==============================================================
          SKILLS SUBSECTIONS: Shifted slightly upward, zero vertical scroll,
          horizontal card scrolling inside each panel
         ============================================================== */}
      <div className="max-w-6xl mx-auto w-full pointer-events-auto mb-10 sm:mb-14 md:mb-16 lg:mb-20">
        {/* Horizontal Category Panels Track */}
        <div
          ref={panelsScrollRef}
          onScroll={handlePanelsScroll}
          className={`flex overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x gap-3 sm:gap-3.5 md:gap-4 pb-1 pt-0.5 px-1 scrollbar-none w-full ${
            filteredCategories.length === 1 ? 'justify-center' : ''
          }`}
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {filteredCategories.map((category) => (
            <div
              key={category.name}
              className={`flex-shrink-0 snap-center rounded-2xl bg-slate-950/85 border border-purple-500/25 backdrop-blur-md p-3 sm:p-3.5 shadow-2xl flex flex-col justify-between ${
                filteredCategories.length === 1
                  ? 'max-w-xl md:max-w-2xl w-full'
                  : 'w-[84vw] xs:w-[80vw] sm:w-[46vw] md:w-[31.5vw] lg:w-[31vw] max-w-[385px]'
              }`}
            >
              <div>
                {/* Subsection Header with Horizontal Line & scroll hint if multiple cards */}
                <div className="flex items-center gap-2 mb-2 pb-1 border-b border-purple-500/15">
                  <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-purple-200/90 font-sans truncate">
                    {category.name}
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-purple-500/35 via-purple-500/15 to-transparent" />
                  {category.skills.length > 3 && (
                    <span className="text-[9px] text-purple-300/50 uppercase tracking-widest font-mono hidden xs:inline shrink-0">
                      ← Scroll →
                    </span>
                  )}
                </div>

                {/* Horizontal Scrolling Skill Cards Track (No vertical scrolling, reduced gaps) */}
                <div className="relative">
                  <div
                    className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x py-1 px-0.5 scrollbar-none"
                    style={{
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                      WebkitOverflowScrolling: 'touch',
                    }}
                  >
                    {category.skills.map((skill) => (
                      <div key={skill.id} className="snap-start shrink-0">
                        <SkillCard
                          skill={skill}
                          onSelect={onSelectSkill}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Subtle right-edge fade mask for cards that overflow horizontally */}
                  {category.skills.length > 3 && (
                    <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-slate-950/70 to-transparent" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Category Navigation Chevrons & Indicators (when viewing All Constellations) */}
        {filteredCategories.length > 1 && (
          <div className="flex items-center justify-between px-3 mt-2 text-[10px] text-purple-300/80 font-sans tracking-widest max-w-xs sm:max-w-sm mx-auto">
            <button
              type="button"
              onClick={() => handleScrollToPanel(-1)}
              disabled={activePanelIndex === 0}
              aria-label="Previous skill category"
              className="p-1 sm:p-1.5 rounded-full bg-purple-950/60 border border-purple-500/25 text-purple-300 disabled:opacity-25 disabled:cursor-not-allowed hover:bg-purple-900/60 hover:text-white transition cursor-pointer"
            >
              <ChevronLeft size={13} />
            </button>

            <div className="flex items-center gap-1.5">
              {filteredCategories.map((cat, idx) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleJumpToPanel(idx)}
                  aria-label={`Jump to ${cat.name}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    idx === activePanelIndex
                      ? 'w-5 h-1.5 bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.6)]'
                      : 'w-1.5 h-1.5 bg-purple-400/35 hover:bg-purple-400/70'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleScrollToPanel(1)}
              disabled={activePanelIndex === filteredCategories.length - 1}
              aria-label="Next skill category"
              className="p-1 sm:p-1.5 rounded-full bg-purple-950/60 border border-purple-500/25 text-purple-300 disabled:opacity-25 disabled:cursor-not-allowed hover:bg-purple-900/60 hover:text-white transition cursor-pointer"
            >
              <ChevronRight size={13} />
            </button>
          </div>
        )}

        {/* Bottom Interactive Hint */}
        <p className="text-center text-[10px] sm:text-[11px] text-purple-300/80 font-sans tracking-widest mt-2 uppercase">
          Interact with stars surrounding the moon &bull; Scroll to dive into the frozen lake
        </p>
      </div>

      {/* ==============================================================
          SELECTED SKILL DETAIL MODAL (Preserved behavior & styling)
         ============================================================== */}
      {selectedSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md pointer-events-auto">
          <div className="max-w-md w-full glass-panel-subtle bg-slate-950/90 rounded-2xl p-6 border border-purple-500/40 relative animate-blur-reveal shadow-[0_0_50px_rgba(168,85,247,0.3)]">
            <button
              onClick={onCloseSkill}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Close skill inspection"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `${selectedSkill.color}25`,
                  border: `1px solid ${selectedSkill.color}`,
                  boxShadow: `0 0 15px ${selectedSkill.color}30`,
                }}
              >
                <SkillLogo
                  skillId={selectedSkill.id}
                  className="w-7 h-7 object-contain"
                />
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
                className="px-3 py-1 rounded-lg bg-purple-600/80 hover:bg-purple-500 text-white font-medium transition cursor-pointer"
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
